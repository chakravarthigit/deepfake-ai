import os
import gc
import torch
import torch.nn as nn
import timm

class SwinBackbone(nn.Module):
    def __init__(self, pretrained=False):
        super().__init__()
        self.model = timm.create_model('swin_base_patch4_window7_224',
                                        pretrained=pretrained, num_classes=0, global_pool='')
        self.out_dim = self.model.num_features
        for name, p in self.model.named_parameters():
            stage = None
            for i in range(4):
                if f'layers.{i}' in name: stage = i
            p.requires_grad = (stage is not None and stage >= 2) or 'norm' in name
    def forward(self, x):
        f = self.model.forward_features(x)
        B,H,W,C = f.shape
        return f.reshape(B, H*W, C)

class MultiHeadSelfAttention(nn.Module):
    def __init__(self, dim, num_heads=8, dropout=0.1):
        super().__init__()
        self.num_heads = num_heads
        self.head_dim  = dim // num_heads
        self.scale     = self.head_dim ** -0.5
        self.qkv  = nn.Linear(dim, dim*3, bias=False)
        self.proj = nn.Linear(dim, dim)
        self.drop = nn.Dropout(dropout)
    def forward(self, x):
        B,N,D = x.shape
        qkv = self.qkv(x).reshape(B,N,3,self.num_heads,self.head_dim).permute(2,0,3,1,4)
        q,k,v = qkv.unbind(0)
        attn = self.drop((q @ k.transpose(-2,-1)) * self.scale).softmax(dim=-1)
        return self.proj((attn @ v).transpose(1,2).reshape(B,N,D))

class ViViTBlock(nn.Module):
    def __init__(self, dim, num_heads=8, mlp_ratio=4.0, dropout=0.1):
        super().__init__()
        self.norm1 = nn.LayerNorm(dim)
        self.attn  = MultiHeadSelfAttention(dim, num_heads, dropout)
        self.norm2 = nn.LayerNorm(dim)
        h = int(dim * mlp_ratio)
        self.mlp = nn.Sequential(nn.Linear(dim,h), nn.GELU(), nn.Dropout(dropout),
                                  nn.Linear(h,dim), nn.Dropout(dropout))
    def forward(self, x):
        x = x + self.attn(self.norm1(x))
        return x + self.mlp(self.norm2(x))

class ViViTRefinement(nn.Module):
    def __init__(self, in_dim=1024, model_dim=512, num_heads=8, depth=4, dropout=0.1):
        super().__init__()
        self.proj    = nn.Linear(in_dim, model_dim)
        self.cls     = nn.Parameter(torch.zeros(1,1,model_dim))
        self.pos_emb = nn.Parameter(torch.zeros(1,50,model_dim))
        nn.init.trunc_normal_(self.cls, std=0.02)
        nn.init.trunc_normal_(self.pos_emb, std=0.02)
        self.blocks  = nn.ModuleList([ViViTBlock(model_dim, num_heads, dropout=dropout) for _ in range(depth)])
        self.norm    = nn.LayerNorm(model_dim)
        self.out_dim = model_dim
    def forward(self, x):
        B = x.shape[0]
        x = self.proj(x)
        x = torch.cat([self.cls.expand(B,-1,-1), x], dim=1) + self.pos_emb
        for blk in self.blocks: x = blk(x)
        return self.norm(x)[:,0]

class FusionHead(nn.Module):
    def __init__(self, swin_dim=1024, vivit_dim=512, num_classes=2, dropout=0.4):
        super().__init__()
        fused = swin_dim + vivit_dim
        self.head = nn.Sequential(
            nn.LayerNorm(fused), nn.Linear(fused,512), nn.GELU(), nn.Dropout(dropout),
            nn.Linear(512,128), nn.GELU(), nn.Dropout(dropout/2), nn.Linear(128,num_classes)
        )
    def forward(self, sg, vc):
        return self.head(torch.cat([sg, vc], dim=-1))

class HybridDeepfakeModel(nn.Module):
    def __init__(self, num_classes: int = 2, pretrained_backbone: bool = False):
        super().__init__()
        self.swin   = SwinBackbone(pretrained=pretrained_backbone)
        self.vivit  = ViViTRefinement(in_dim=self.swin.out_dim, model_dim=512, depth=4)
        self.fusion = FusionHead(swin_dim=self.swin.out_dim,
                                  vivit_dim=self.vivit.out_dim, num_classes=num_classes)
    def forward(self, x: torch.Tensor) -> torch.Tensor:
        p  = self.swin(x)
        sg = p.mean(dim=1)
        vc = self.vivit(p)
        return self.fusion(sg, vc)

# ── Singleton loader ───────────────────────────────────────────────────────────
_model_instance = None
DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

_WEIGHT_FILES = [
    "hybrid_swin_vivit_model.pth",
    "hybrid.pth",
]

def get_model() -> HybridDeepfakeModel:
    global _model_instance
    if _model_instance is not None:
        return _model_instance

    print("[Model] Creating HybridDeepfakeModel (Corrected Architecture)...")
    model = HybridDeepfakeModel(num_classes=2, pretrained_backbone=False)
    base = os.path.dirname(__file__)

    loaded = False
    for fname in _WEIGHT_FILES:
        weights_path = os.path.join(base, fname)
        if os.path.exists(weights_path):
            print(f"[Model] Loading weights from: {weights_path}")
            try:
                state = torch.load(weights_path, map_location=DEVICE, weights_only=False)
                
                if isinstance(state, dict):
                    for key in ("model_state_dict", "state_dict", "model", "model_state"):
                        if key in state:
                            state = state[key]
                            break
                
                state = {k.replace("module.", ""): v for k, v in state.items()}
                res = model.load_state_dict(state, strict=False)
                print(f"[Model] [OK] Weights loaded successfully. Missing keys: {len(res.missing_keys)}")
                loaded = True
                del state
                gc.collect()
            except Exception as e:
                print(f"[Model] Error loading weights: {e}")
            break

    if not loaded:
        print("[Model] Running with random weights (no .pth file found)")

    model.to(DEVICE)
    model.eval()
    _model_instance = model
    return model
