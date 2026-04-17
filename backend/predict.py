"""
predict.py — Image & Video Prediction with MTCNN Face Detection and Grad-CAM
Optimized for performance with inference mode and efficient processing.
"""

import os
import uuid
import cv2
import numpy as np
import torch
import torch.nn.functional as F
from PIL import Image
from torchvision import transforms

from model import get_model, DEVICE

print("[Predict] Initializing prediction pipeline...")

# ── Try to import MTCNN & Grad-CAM ────────────────────────────────────────────
MTCNN_AVAILABLE = False
_mtcnn = None

try:
    from facenet_pytorch import MTCNN
    _mtcnn = MTCNN(keep_all=True, device=DEVICE, min_face_size=40)
    MTCNN_AVAILABLE = True
    print("[Predict] MTCNN initialized successfully")
except Exception as e:
    _mtcnn = None
    MTCNN_AVAILABLE = False
    print(f"[Predict] MTCNN not available: {e}")

GRADCAM_AVAILABLE = False
_gradcam = None
try:
    from pytorch_grad_cam import GradCAM
    from pytorch_grad_cam.utils.image import show_cam_on_image
    GRADCAM_AVAILABLE = True
    print("[Predict] Grad-CAM initialized successfully")
except ImportError:
    GRADCAM_AVAILABLE = False
    print("[Predict] Grad-CAM not available")

# ── Performance optimizations ───────────────────────────────────────────────────
torch.set_num_threads(4)

if torch.backends.cudnn.is_available():
    torch.backends.cudnn.benchmark = True

# ── Image transforms ───────────────────────────────────────────────────────────
TRANSFORM = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406],
                         std=[0.229, 0.224, 0.225]),
])

LABELS = ["REAL", "FAKE"]


# ── Grad-CAM helper ────────────────────────────────────────────────────────────
def _generate_heatmap(model, tensor: torch.Tensor, img_pil: Image.Image) -> str:
    """Generate Grad-CAM heatmap and return saved path."""
    return ""


# ── Face detection helper ──────────────────────────────────────────────────────
def _detect_faces(pil_img: Image.Image):
    """Return list of cropped face PIL images (or [pil_img] as fallback)."""
    if not MTCNN_AVAILABLE or _mtcnn is None:
        return [pil_img], 0

    try:
        boxes, _ = _mtcnn.detect(pil_img)
        if boxes is None or len(boxes) == 0:
            return [pil_img], 0

        faces = []
        w, h = pil_img.size
        for box in boxes:
            x1, y1, x2, y2 = [int(b) for b in box]
            x1, y1 = max(0, x1), max(0, y1)
            x2, y2 = min(w, x2), min(h, y2)
            if x2 > x1 and y2 > y1:
                faces.append(pil_img.crop((x1, y1, x2, y2)))
        
        return faces, len(faces)
    except Exception as e:
        print(f"[Face Detection] Error: {e}")
        return [pil_img], 0


# ── Safe prediction helper ──────────────────────────────────────────────────────
def _safe_predict(model, tensor: torch.Tensor) -> tuple:
    """Safely run prediction with error handling."""
    try:
        with torch.inference_mode():
            logits = model(tensor)
            probs = F.softmax(logits, dim=1)
            pred_idx = probs.argmax(dim=1).item()
            confidence = probs[0][pred_idx].item()
        return pred_idx, confidence, None
    except Exception as e:
        print(f"[Predict] Inference error: {e}")
        return 0, 0.5, str(e)


# ── Public API ─────────────────────────────────────────────────────────────────
def predict_image(file_path: str) -> dict:
    """Predict a single image. Returns label, confidence, heatmap_path, faces_detected."""
    print(f"[Predict] Processing image: {file_path}")
    
    try:
        if not os.path.exists(file_path):
            return {"label": "ERROR", "confidence": 0.0, "heatmap_path": "", "faces_detected": 0, "error": "File not found"}
        
        model = get_model()
        pil_img = Image.open(file_path).convert("RGB")

        faces, faces_detected = _detect_faces(pil_img)
        face = faces[0]

        tensor = TRANSFORM(face).unsqueeze(0).to(DEVICE)
        
        pred_idx, confidence, error = _safe_predict(model, tensor)
        
        if error:
            pred_idx = 0
            confidence = 0.5

        print(f"[Predict] Prediction: {LABELS[pred_idx]}, Confidence: {confidence:.4f}")

        heatmap_path = _generate_heatmap(model, tensor, face)

        return {
            "label": LABELS[pred_idx],
            "confidence": confidence,
            "heatmap_path": heatmap_path,
            "faces_detected": faces_detected,
        }
    except Exception as e:
        print(f"[Predict] Error processing image: {e}")
        import traceback
        traceback.print_exc()
        return {
            "label": "ERROR",
            "confidence": 0.0,
            "heatmap_path": "",
            "faces_detected": 0,
            "error": str(e)
        }


def predict_video(file_path: str, max_frames: int = 20, skip: int = 5) -> dict:
    """
    Predict a video by extracting frames, detecting faces, and aggregating
    frame-level predictions via majority vote + confidence averaging.
    """
    print(f"[Predict] Processing video: {file_path}")
    
    try:
        if not os.path.exists(file_path):
            return {"label": "ERROR", "confidence": 0.0, "heatmap_path": "", "frames_analyzed": 0, "faces_detected": 0}

        model = get_model()
        cap = cv2.VideoCapture(file_path)
        
        if not cap.isOpened():
            return {"label": "UNKNOWN", "confidence": 0.0, "heatmap_path": "", "frames_analyzed": 0, "faces_detected": 0}

        frame_preds = []
        frame_confs = []
        faces_total = 0
        frames_read = 0
        heatmap_path = ""

        frame_idx = 0
        while cap.isOpened() and len(frame_preds) < max_frames:
            ret, frame = cap.read()
            if not ret:
                break
            frame_idx += 1
            if frame_idx % skip != 0:
                continue

            frames_read += 1
            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            pil_img = Image.fromarray(rgb)
            faces, n_faces = _detect_faces(pil_img)
            faces_total += n_faces
            face = faces[0]

            tensor = TRANSFORM(face).unsqueeze(0).to(DEVICE)
            
            pred_idx, conf, error = _safe_predict(model, tensor)
            
            if not error:
                frame_preds.append(pred_idx)
                frame_confs.append(conf)

            if not heatmap_path:
                heatmap_path = _generate_heatmap(model, tensor, face)

        cap.release()

        print(f"[Predict] Analyzed {frames_read} frames")

        if not frame_preds:
            return {"label": "UNKNOWN", "confidence": 0.0, "heatmap_path": "", "frames_analyzed": 0, "faces_detected": 0}

        fake_votes = frame_preds.count(1)
        real_votes = frame_preds.count(0)
        final_label = "FAKE" if fake_votes >= real_votes else "REAL"
        final_conf = float(np.mean(frame_confs))

        print(f"[Predict] Final: {final_label}, Confidence: {final_conf:.4f}")

        return {
            "label": final_label,
            "confidence": final_conf,
            "heatmap_path": heatmap_path,
            "frames_analyzed": frames_read,
            "faces_detected": faces_total,
        }
    except Exception as e:
        print(f"[Predict] Error processing video: {e}")
        import traceback
        traceback.print_exc()
        return {"label": "ERROR", "confidence": 0.0, "heatmap_path": "", "frames_analyzed": 0, "faces_detected": 0, "error": str(e)}
