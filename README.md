# ☁️ Keys to Imagination

**Keys to Imagination** is an AI-powered developer tool that bridges the gap between system design and implementation. Simply upload a cloud architecture diagram, and the engine will instantly analyze the visual topology and generate production-ready Terraform (HCL) code to provision the infrastructure.

## 🚀 Features
* **Visual-to-Code Generation:** Leverages Google's Gemini 2.5 Flash multimodal AI to analyze complex infrastructure diagrams.
* **Split-Screen UI:** Modern, dark-mode interface with an interactive drag-and-drop zone and a real-time Monaco code editor.
* **Syntax Highlighting:** Beautifully formatted Terraform (HCL) output, ready to be copied into your IDE.
* **Fully Serverless:** Deployed on Vercel (Frontend) and Render (Backend API).

## 🛠️ Tech Stack
* **Frontend:** Next.js (App Router), React, Tailwind CSS, Monaco Editor, React Dropzone
* **Backend:** Python, FastAPI, Uvicorn
* **AI Engine:** Google Gemini API (`gemini-2.5-flash`)
* **Infrastructure as Code:** Terraform (HCL)

## 💻 Local Development Setup

### 1. Clone the repository
`git clone https://github.com/virajshah1104/keys-to-imagination.git`
`cd keys-to-imagination`

### 2. Backend Setup (FastAPI)
Create a virtual environment and install dependencies:
`python -m venv venv`
`source venv/Scripts/activate` # On Windows: .\venv\Scripts\activate
`pip install -r requirements.txt`

Create a `.env` file in the root directory and add your Gemini API key:
`GEMINI_API_KEY=your_google_api_key_here`

Start the Python server:
`uvicorn main:app --reload`
*(The API will run on http://localhost:8000)*

### 3. Frontend Setup (Next.js)
Open a new terminal and navigate to the frontend folder:
`cd frontend`
`npm install`

Start the development server:
`npm run dev`
*(The UI will run on http://localhost:3000)*

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📝 License
This project is open-source and available under the MIT License.

## 📬 Let's Connect

Created by **Viraj Shah**

If you found this project interesting or want to collaborate, feel free to reach out!

* **LinkedIn:** [https://www.linkedin.com/in/virajshah11/](https://www.linkedin.com/in/virajshah11/)
* **GitHub:** [@virajshah1104](https://github.com/virajshah1104)
* **Email:** [virajshah1104@gmail.com](mailto:your.email@example.com)