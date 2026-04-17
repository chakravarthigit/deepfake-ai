# Backend - Deepfake AI Detector

This folder contains the fast, scalable Python FastAPI backend for the Deepfake AI Detector application. Here is a simple explanation of what each file and folder does:

## Files

- `app.py`
  **FastAPI main server.** This is the entry point for the backend. It defines API endpoints for image and video prediction, manages file uploads, and orchestrates the detection and reasoning pipelines.

- `model.py`
  **Loads trained hybrid deepfake model.** This script is responsible for building and instantiating the neural network architectures (Swin Transformer + ViViT) required for deepfake detection. 

- `predict.py`
  **Handles image and video prediction.** Contains the inference logic. It extracts faces from images or video frames using MTCNN, feeds them into the loaded AI model, and returns a confidence score alongside a heatmap image highlighting suspicious areas.

- `rag.py`
  **Handles RAG retrieval system.** Contains the Retrieval-Augmented Generation (RAG) system. It searches a knowledge base of known deepfake artifact descriptions and retrieves the most relevant explanations based on the model's prediction score.

- `agent.py`
  **Handles agent reasoning logic.** Takes the output from the prediction and RAG models, and synthesizes it into a human-readable 5-step reasoning process explaining exactly how the AI arrived at its conclusion.

- `requirements.txt`
  **Dependencies list.** Lists all the external Python libraries required to run the backend (e.g., FastAPI, Uvicorn, Torch, FAISS, etc.).

## Folders

- `heatmaps/`
  A directory used by the backend to store generated Grad-CAM heatmap images. These images are served statically to the frontend so users can see visual explanations.

- `uploads/`
  A temporary storage directory where uploaded images and videos are saved by `app.py` before they are processed by the prediction system. 

- `__pycache__/`
  A system-generated folder containing compiled Python files to make future executions of the scripts faster.

- `venv/`
  The Python virtual environment containing the isolated installation of all project dependencies. 
