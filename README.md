# Deepfake AI Detection System

A production-ready deepfake detection system for identifying manipulated images and videos using state-of-the-art AI models, explainable AI (XAI), and intelligent reasoning pipelines.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Installation & Setup](#installation--setup)
4. [Model Training (Google Colab)](#model-training-google-colab)
5. [Backend API Documentation](#backend-api-documentation)
6. [Frontend Documentation](#frontend-documentation)
7. [How It Works](#how-it-works)
8. [Project Structure](#project-structure)
9. [Troubleshooting](#troubleshooting)

---

## Project Overview

### What This System Does

This system detects whether an image or video contains a **deepfake** (AI-generated/manipulated content) or is **real** (authentic, unmanipulated content).

### Key Features

| Feature | Description |
|---------|-------------|
| **Image Detection** | Upload a single image and get instant deepfake analysis |
| **Video Detection** | Upload videos and analyze multiple frames with temporal analysis |
| **Grad-CAM Heatmaps** | Visual explanation showing which parts of the image triggered the detection |
| **RAG Knowledge Base** | Retrieval-Augmented Generation providing context-aware explanations |
| **Agentic AI Reasoning** | 4-step reasoning pipeline explaining the detection decision |
| **PDF Reports** | Export comprehensive analysis reports |

### Performance Metrics

- **Test Accuracy:** 95.04%
- **F1 Score:** 0.95
- **Model Size:** ~1.1 GB
- **Inference Time:** ~2-5 seconds per image (GPU), 10-30 seconds for videos

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER INTERFACE                           │
│                     (React Frontend)                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐    │
│  │ Landing  │→ │ Upload   │→ │ Scanning │→ │  Analysis    │    │
│  │ Page     │  │ Page     │  │ Page     │  │  Results     │    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FASTAPI BACKEND                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │
│  │ /predict/  │  │ /video-xai  │  │ /export-    │               │
│  │ image      │  │             │  │ report      │               │
│  └─────────────┘  └─────────────┘  └─────────────┘               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      AI/ML LAYER                                │
│  ┌──────────────────┐  ┌──────────────────┐                     │
│  │ Hybrid Model     │  │ MTCNN Face       │                     │
│  │ (Swin + ViViT)   │  │ Detection         │                     │
│  └──────────────────┘  └──────────────────┘                     │
│  ┌──────────────────┐  ┌──────────────────┐                     │
│  │ Grad-CAM         │  │ RAG Knowledge    │                     │
│  │ (Explainability) │  │ Base             │                     │
│  └──────────────────┘  └──────────────────┘                     │
│  ┌──────────────────┐                                             │
│  │ Agentic AI       │                                             │
│  │ Reasoning        │                                             │
│  └──────────────────┘                                             │
└─────────────────────────────────────────────────────────────────┘
```

---

## Installation & Setup

### Prerequisites

- **Python:** 3.10 or higher
- **Node.js:** 18 or higher
- **RAM:** 8GB minimum (16GB recommended)
- **GPU:** NVIDIA GPU with CUDA support (optional but recommended)
- **Disk Space:** ~3GB

### Quick Start (Windows)

1. **Double-click `start.bat`** in the project root

OR

### Manual Setup

#### Step 1: Backend Setup

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python run.py
```

The backend will start at `http://localhost:8000`

#### Step 2: Frontend Setup

```bash
# Open a new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will open at `http://localhost:3000`

### Model File Location

The trained model file (`hybrid_swin_vivit_model.pth`) should be placed in the `backend/` folder. If missing, download from:
- Google Drive (if shared by the model trainer)
- Or retrain using the Colab notebook below

---

## Model Training (Google Colab)

### Training Configuration

| Parameter | Value |
|-----------|-------|
| **GPU** | NVIDIA T4 (Google Colab) |
| **Training Time** | ~4 hours |
| **Epochs** | 5 (with early stopping at 95% accuracy) |
| **Batch Size** | 32 |
| **Image Size** | 224x224 |
| **Optimizer** | AdamW |
| **Learning Rate** | 2e-4 (head), 2e-5 (backbone) |

### Training Notebook Location

**File:** `E:\deep\google_colab\hybrid_swin_vivit_model.ipynb`

### Datasets Used

1. **Celeb-DF Preprocessed**
   - Source: Kaggle Dataset `amanrawat001/celeb-df-preprocessed`
   - Contains: Real and fake celebrity faces

2. **FaceForensics++ C32 Frames**
   - Source: Kaggle Dataset `fatimahirshad/faceforensics-c32-frames-cropped-aligned`
   - Contains: Multiple manipulation methods (DeepFakes, Face2Face, FaceSwap, etc.)

### Training Notebook Structure

```python
# Cell 1: Install Required Libraries
# Installs PyTorch, TIMM, transformers, OpenCV, etc.

# Cell 2: Upload Kaggle API & Download Datasets
# Downloads Celeb-DF and FaceForensics++ datasets

# Cell 3: Dataset Loader
# Unified dataset class combining both sources
# Includes data augmentation for training

# Cell 4: Hybrid Model Architecture
# Swin Transformer + ViViT (explained below)

# Cell 5: Training Loop
# With early stopping, mixed precision, gradient clipping

# Cell 6: Evaluation & Metrics
# Confusion matrix, ROC curve, test accuracy

# Cell 7: Save to Google Drive
# Exports the trained model
```

### How to Run the Notebook

1. Open `E:\deep\google_colab\hybrid_swin_vivit_model.ipynb` in Google Colab
2. Upload your `kaggle.json` API key when prompted
3. Run cells sequentially from Cell 1 to Cell 7
4. Wait for training to complete (or until 95% validation accuracy)
5. Download the trained model from Google Drive

---

## Model Architecture Explained

### Hybrid Deepfake Model: Swin Transformer + ViViT

This is a **hybrid model** combining two powerful architectures:

#### 1. Swin Transformer (Backbone)

**What it does:** Extracts spatial features from images

```
Input Image (224x224)
       │
       ▼
┌──────────────────┐
│ Patch Partition  │  Splits image into 4x4 patches
└──────────────────┘
       │
       ▼
┌──────────────────┐
│ Stage 0          │  Patch Embedding → 96 channels
└──────────────────┘
       │
       ▼
┌──────────────────┐
│ Stage 1-4        │  Swin Transformer Blocks
│ (Shifted Windows)│  + Patch Merging
└──────────────────┘       │
       │                   │ Hierarchical feature maps
       ▼                   ▼
┌──────────────────┐  ┌──────────────────┐
│ Output Features  │  │ Spatial Attention│
│ (1024 channels) │  │ Captures local   │
└──────────────────┘  │ context          │
                       └──────────────────┘
```

**Key Features:**
- Hierarchical representation (like CNNs)
- Shifted window attention (efficient)
- Captures both low-level and high-level features

#### 2. ViViT (Vision Transformers) - Temporal Attention

**What it does:** Adds temporal modeling for video analysis

```
Frame 1 Features ─┐
Frame 2 Features ─┼─→ [ViViT Refinement Block]
Frame 3 Features ─┘         │
       │                   │ Multi-head self-attention
       ▼                   │ across frames
┌──────────────────┐        │
│ Temporal         │◄───────┘
│ Attention        │   Learns relationships
└──────────────────┘   between frames
       │
       ▼
┌──────────────────┐
│ Classification   │  Real vs Fake
│ Head             │
└──────────────────┘
```

**Why ViViT?**
- Videos have temporal information (motion between frames)
- Deepfakes often have inconsistencies across frames
- ViViT helps detect these temporal artifacts

#### 3. Complete Architecture

```
┌────────────────────────────────────────────────────────────┐
│                    INPUT: Face Image (224x224)              │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌────────────────────────────────────────────────────────────┐
│              SWIN TRANSFORMER BACKBONE                      │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ swin_base_patch4_window7_224 (from TIMM)              │ │
│  │ • 4 stages with shifted window attention              │ │
│  │ • Output: 1024-dimensional features                  │ │
│  │ • Only last 2 stages + norm are trainable             │ │
│  └──────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌────────────────────────────────────────────────────────────┐
│                 ViViT TEMPORAL REFINEMENT                   │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ Input projection: 1024 → 512 dimensions              │ │
│  │ 4 ViViT blocks with:                                 │ │
│  │   • Multi-head self-attention (8 heads)              │ │
│  │   • MLP with GELU activation                         │ │
│  │   • Layer normalization                               │ │
│  │ Learnable [CLS] token for classification            │ │
│  └──────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌────────────────────────────────────────────────────────────┐
│                 CLASSIFICATION HEAD                         │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ Linear(512 → 512) + GELU + Dropout(0.3)               │ │
│  │ Linear(512 → 2)  [REAL, FAKE]                        │ │
│  └──────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼
                         OUTPUT:
                    [P(REAL), P(FAKE)]
```

### Why This Architecture Works for Deepfakes

1. **Swin Transformer:**
   - Captures fine-grained texture inconsistencies
   - Detects blending artifacts at face boundaries
   - Identifies lighting/shadow inconsistencies

2. **ViViT Refinement:**
   - Detects temporal flickering in videos
   - Identifies frame-to-frame inconsistencies
   - Catches motion unnaturalness

3. **Combined:**
   - Best of both spatial and temporal analysis
   - Robust to various deepfake generation methods
   - Works on both images and videos

---

## Backend API Documentation

### API Endpoints

#### 1. Health Check

```
GET /
```

**Response:**
```json
{
  "status": "running",
  "model_loaded": true
}
```

#### 2. Detailed Health

```
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true,
  "device": "cuda",
  "model_accuracy": "95.04%",
  "cuda_available": true
}
```

#### 3. Image Prediction

```
POST /predict/image
Content-Type: multipart/form-data

file: [image file]
```

**Supported Formats:** jpg, jpeg, png, webp, bmp

**Response:**
```json
{
  "prediction": "FAKE",
  "confidence": 94.52,
  "heatmap": "base64_encoded_image...",
  "rag_reasoning": [...],
  "agent_reasoning": {...},
  "mode": "image",
  "fileName": "test_image.jpg",
  "faces_detected": 1
}
```

#### 4. Video Prediction

```
POST /predict/video
Content-Type: multipart/form-data

file: [video file]
```

**Supported Formats:** mp4, avi, mov, mkv, webm

**Response:**
```json
{
  "prediction": "REAL",
  "confidence": 89.23,
  "heatmap": null,
  "rag_reasoning": [...],
  "agent_reasoning": {...},
  "mode": "video",
  "fileName": "test_video.mp4",
  "frames_analyzed": 20,
  "faces_detected": 1,
  "video_indicators": {
    "facial_texture_consistency": 85.2,
    "lighting_consistency": 92.1,
    "motion_stability": 78.4,
    "eye_region_authenticity": 88.7,
    "face_boundary_consistency": 81.3
  }
}
```

#### 5. Video XAI Analysis

```
POST /video-xai
Content-Type: multipart/form-data

file: [video file]
```

**Response:**
```json
{
  "detected_frame": "base64_encoded_image...",
  "indicators": {
    "facial_texture_consistency": 85.2,
    "lighting_consistency": 92.1,
    "motion_stability": 78.4,
    "eye_region_authenticity": 88.7,
    "face_boundary_consistency": 81.3
  }
}
```

#### 6. Export PDF Report

```
POST /export-report
Content-Type: application/json

{
  "prediction": "FAKE",
  "confidence": 94.52,
  "rag_reasoning": [...],
  "agent_reasoning": {...},
  "mode": "image",
  "fileName": "test_image.jpg"
}
```

**Response:** PDF file download

---

## Frontend Documentation

### Page Flow

```
Landing Page → Upload Page → Scan Page → Analysis Page
     │              │              │              │
     │              │              │              └── Shows results
     │              │              └── Progress animation
     │              └── File selection + upload
     └── Hero section + stats
```

### Pages

| Page | File | Purpose |
|------|------|---------|
| LandingPage | `pages/LandingPage.js` | Hero section, statistics, demo |
| UploadPage | `pages/UploadPage.js` | File upload with drag-drop |
| ScanPage | `pages/ScanPage.js` | Processing animation |
| AnalysisPage | `pages/AnalysisPage.js` | Results display |

### Components

| Component | Description |
|-----------|-------------|
| TopBar | Header with navigation, theme toggle |
| Sidebar | Left navigation menu |
| DotGridBackground | Interactive animated background |
| Footer | Bottom bar with links |
| Loader | 3D loading animation |

### Theme System

The application supports **dark mode** (default) and **light mode**.

**Toggle:** Click the sun/moon icon in the TopBar

**CSS Variables Used:**
- `--primary`: Main accent color (#a1d1b4 dark, #2d6a4f light)
- `--surface-*`: Background surface colors
- `--on-background`: Text color
- `--font-sans`, `--font-mono`: Typography

### Data Flow

```
UploadPage                    AnalysisPage
     │                              │
     │ User selects file            │
     │                              │
     ▼                              │
API call: POST /predict/{mode}      │
     │                              │
     │ Response received            │
     │                              │
     ▼                              │
sessionStorage.setItem(            │
  'deepfake_result',               │
  JSON.stringify(response)         │
)                                  │
     │                              │
     ▼                              ▼
Navigate to /analysis       sessionStorage.getItem('deepfake_result')
```

---

## How It Works

### Step-by-Step Detection Process

#### For Images:

```
1. User uploads image
         │
         ▼
2. MTCNN detects faces
   - If multiple faces: analyze each
   - If no face: analyze full image
         │
         ▼
3. Face region cropped to 224x224
         │
         ▼
4. Image normalized (ImageNet stats)
         │
         ▼
5. Forward pass through model
   - Swin Transformer extracts features
   - ViViT refines features
   - Classification head outputs probabilities
         │
         ▼
6. Grad-CAM generates heatmap
   - Highlights regions the model focused on
         │
         ▼
7. RAG retrieves relevant knowledge
   - Matches prediction with knowledge base
         │
         ▼
8. Agentic AI synthesizes reasoning
   - 4-step reasoning pipeline
         │
         ▼
9. Display results to user
```

#### For Videos:

```
1. User uploads video
         │
         ▼
2. OpenCV extracts frames
   - Maximum 20 frames analyzed
   - Every 5th frame selected
         │
         ▼
3. Each frame processed like images
         │
         ▼
4. Results aggregated
   - Majority vote for final label
   - Average confidence score
         │
         ▼
5. Video-specific analysis
   - Spatio-temporal indicators calculated
   - Motion consistency evaluated
         │
         ▼
6. Same XAI + RAG + Agentic pipeline
         │
         ▼
7. Display video-specific results
```

### RAG Knowledge Base

The RAG (Retrieval-Augmented Generation) system uses a knowledge base to provide context-aware explanations.

**Knowledge Entries:**

| ID | Type | Description |
|----|------|-------------|
| 0 | FAKE | Face blending artifacts at boundaries |
| 1 | FAKE | Lighting inconsistency with background |
| 2 | FAKE | Over-smooth skin texture |
| 3 | FAKE | Abnormal eye blinking patterns |
| 4 | FAKE | Pixel-level compression artifacts |
| 5 | FAKE | Temporal inconsistency across frames |
| 6 | REAL | Natural facial micro-movements |
| 7 | REAL | No manipulation artifacts detected |

**Retrieval Process:**
1. Query generated from prediction + confidence
2. TF-IDF vectors compared
3. FAISS vector search (or cosine similarity fallback)
4. Top 3 most relevant snippets returned

### Agentic AI Reasoning Pipeline

A 4-step reasoning system that explains the detection:

```
Step 1: Detection Assessment
   └─ Evaluates severity based on confidence
       • HIGH (>85%): Strong indication
       • MEDIUM (65-85%): Moderate indication
       • LOW (<65%): Weak indication

Step 2: Confidence Evaluation
   └─ Interprets the confidence score
       • Explains why model is/s isn't confident

Step 3: Knowledge Retrieval
   └─ Fetches relevant RAG knowledge
       • Provides evidence for the decision

Step 4: Reasoning Synthesis
   └─ Combines all info into conclusion
       • Human-readable summary with bullet points
```

---

## Project Structure

```
E:\deep\
│
├── README.md                          # This file
├── start.bat                          # Quick start script (Windows)
│
├── google_colab\                      # Model training notebook
│   └── hybrid_swin_vivit_model.ipynb  # Full training pipeline
│
├── backend\                           # FastAPI Backend
│   ├── app.py                        # Main application, all endpoints
│   ├── model.py                      # Model architecture & loading
│   ├── predict.py                    # Inference logic (image + video)
│   ├── rag.py                        # RAG knowledge base
│   ├── agent.py                      # Agentic AI reasoning
│   ├── run.py                        # Production server startup
│   ├── requirements.txt              # Python dependencies
│   └── hybrid_swin_vivit_model.pth   # Trained model (1.1 GB)
│
└── frontend\                         # React Frontend
    ├── public\                       # Static assets
    ├── src\
    │   ├── App.js                    # Main app with routing
    │   ├── ThemeContext.js           # Dark/light mode context
    │   ├── index.css                 # Global styles, CSS variables
    │   ├── pages\                   # Page components
    │   │   ├── LandingPage.js       # Hero + stats
    │   │   ├── UploadPage.js        # File upload
    │   │   ├── ScanPage.js          # Processing animation
    │   │   └── AnalysisPage.js      # Results display
    │   └── components\              # Reusable components
    │       ├── TopBar.js             # Header + navigation
    │       ├── Sidebar.js            # Left menu
    │       ├── Footer.js             # Bottom bar
    │       ├── DotGridBackground.js  # Animated background
    │       ├── Loader.js             # 3D loading animation
    │       └── Navbar.js             # Legacy navbar (unused)
    ├── package.json                  # Node dependencies
    └── .env                          # Environment variables
```

### Key Files Explained

| File | Purpose |
|------|---------|
| `backend/app.py` | All API endpoints, CORS, file handling |
| `backend/model.py` | HybridDeepfakeModel class, get_model() |
| `backend/predict.py` | predict_image(), predict_video() functions |
| `backend/rag.py` | Knowledge base, FAISS index, retrieval |
| `backend/agent.py` | 4-step reasoning pipeline |
| `frontend/src/pages/AnalysisPage.js` | Main results UI |
| `frontend/src/index.css` | All CSS variables and utility classes |

---

## Troubleshooting

### Common Issues

#### 1. Model Not Loading / Out of Memory

**Problem:** `CUDA out of memory` or model fails to load

**Solutions:**
- Ensure 8GB+ RAM available
- Close other applications
- The model is 1.1GB and requires ~2GB GPU memory

#### 2. MTCNN Face Detection Fails

**Problem:** "No face detected" or "faces_detected: 0"

**Solutions:**
- Upload clear, frontal face images
- Ensure face is visible and well-lit
- The system falls back to full image analysis if no face found

#### 3. Video Processing Slow

**Problem:** Video analysis takes too long

**Solutions:**
- Shorter videos process faster (max 20 frames analyzed)
- Use GPU for faster inference
- Consider converting videos to shorter clips

#### 4. Backend Not Starting

**Problem:** Python errors on startup

**Solutions:**
```bash
# Reinstall dependencies
pip uninstall -y torch torchvision timm
pip install torch torchvision timm --index-url https://download.pytorch.org/whl/cu118
pip install -r requirements.txt
```

#### 5. Frontend Build Errors

**Problem:** npm install or build fails

**Solutions:**
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Environment Variables

Create `.env` file in `frontend/` if needed:
```
REACT_APP_API_URL=http://localhost:8000
```

### Checking System Status

Visit `http://localhost:8000/health` to verify:
- Model is loaded
- CUDA availability
- System status

---

## Credits & References

### Model Architecture

- **Swin Transformer:** Liu et al., "Swin Transformer: Hierarchical Vision Transformer using Shifted Windows"
- **ViViT:** Arnab et al., "ViViT: A Video Vision Transformer"
- **TIMM Library:** PyTorch Image Models by Ross Wightman

### Face Detection

- **MTCNN:** Zhang et al., "Joint Face Detection and Alignment Using Multitask Cascaded Convolutional Networks"

### Datasets

- **Celeb-DF:** Li et al., "Celeb-DF: A Large-scale Challenging Dataset for DeepFake Forensics"
- **FaceForensics++:** Rossler et al., "FaceForensics++: Learning to Detect Manipulated Facial Images"

### Explainability

- **Grad-CAM:** Selvaraju et al., "Grad-CAM: Visual Explanations from Deep Networks via Gradient-based Localization"

---


