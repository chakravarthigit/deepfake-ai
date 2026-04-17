"""
Production startup script for Deepfake Detection API
"""
import uvicorn
import os

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    host = os.environ.get("HOST", "0.0.0.0")
    
    print("\n" + "="*70)
    print(" STARTING DEEPFAKE DETECTION API SERVER")
    print("="*70)
    print(f" Server URL: http://{host}:{port}")
    print(f" API Docs:   http://{host}:{port}/docs")
    print("="*70 + "\n")
    
    uvicorn.run(
        "app:app",
        host=host,
        port=port,
        reload=False,
        workers=1,
        log_level="info",
    )
