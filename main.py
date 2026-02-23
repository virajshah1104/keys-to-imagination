import os
import traceback

from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, File, UploadFile, HTTPException
from google import genai
from google.genai import types

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://keys-to-imagination.vercel.app" # Your exact Vercel URL
    ],
    allow_credentials=True, # Change this back to True
    allow_methods=["*"],
    allow_headers=["*"],
)

PROMPT = """You are a Senior Cloud Architect and DevOps Engineer. Analyze the attached cloud architecture diagram. Identify all the cloud resources, their configurations, and how they connect. Generate the production-ready Terraform (HCL) code to build this exact infrastructure. Return ONLY the valid Terraform code in a single block. Do not include markdown formatting like ```terraform. Do not include explanations. Just the raw code."""

@app.post("/api/generate")
async def generate_terraform(file: UploadFile = File(...)):
    try:
        file_bytes = await file.read()
        mime_type = file.content_type or "image/png"
        
        # Print file info to terminal to ensure it's not a massive 20MB image
        print(f"Processing image... Size: {len(file_bytes) / 1024:.2f} KB, MimeType: {mime_type}")

        # FIX: Use the 'client.aio' namespace to make a proper non-blocking async call
        response = await client.aio.models.generate_content(
            model="gemini-2.5-flash",
            contents=[
                PROMPT,
                types.Part.from_bytes(data=file_bytes, mime_type=mime_type),
            ],
        )
        
        terraform_code = response.text.strip()
        print("Successfully generated Terraform code!")

        return {"terraform_code": terraform_code}
    
    except Exception as e:
        # FIX: Print the actual error stack trace to your terminal
        print("\n--- ERROR DETAILS ---")
        traceback.print_exc()
        print("---------------------\n")
        raise HTTPException(status_code=500, detail=f"AI generation failed: {str(e)}")
