# 🧠 Interview Analyzer (AI-powered Transcript Analysis Tool)

A full-stack AI web application that analyzes supervisor/interview transcripts using a local LLM (Ollama).  
It generates structured insights including behavioral evidence, scoring, KPI mapping, gap analysis, and follow-up questions — designed for psychology interns or HR evaluators.

---

## 🚀 Features

- 📌 Paste supervisor/interview transcript and analyze instantly
- 🧠 AI-powered structured evaluation using Ollama (TinyLLaMA)
- 🔍 Extracts behavioral evidence with sentiment tagging (positive / negative / neutral)
- 📊 Generates rubric score (1–10) with justification
- 📈 Maps transcript insights to business KPIs
- ⚠️ Identifies missing behavioral dimensions (gap analysis)
- ❓ Suggests follow-up interview questions
- 🎨 Clean and simple frontend UI

---

## 🏗️ Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- Axios

### AI Model
- Ollama (TinyLLaMA)

---

## 📁 Project Structure
interview-analyzer/
│
├── backend/
│ ├── server.js
│ ├── package.json
│ └── node_modules/
│
├── frontend/
│ ├── index.html
│ ├── style.css
│ └── script.js
│
└── README.md

## ⚙️ How It Works

1. User pastes transcript in frontend UI
2. Frontend sends request to backend API
3. Backend forwards prompt to Ollama LLM
4. Model generates structured analysis
5. Response is returned and displayed in UI

---

## 🧪 API Endpoint


▶️ Setup Instructions
1. Clone repository
git clone https://github.com/sarikamulige845/interview-analyzer.git
cd interview-analyzer


2. Backend setup
cd backend
npm install
node server.js

3. Run Ollama
ollama serve
4. Frontend

Open:

frontend/index.html
in browser.

💡 Future Improvements
🔐 User login & history tracking
📄 Export analysis as PDF report
☁️ Cloud deployment (Render / Vercel)
🤖 Switch to GPT / advanced LLMs
📊 Dashboard analytics view

👨‍💻 Author:
Built by a developer exploring AI + Full-stack integration for real-world HR/psychology evaluation systems.

### 🧩 Challenges Tackled

### 1. Handling inconsistent LLM output
- The model often returned unstructured or non-JSON responses.
- **Solution:** Designed strict prompt engineering to force structured JSON-like output and filtered unwanted text in backend.

### 2. Ollama integration issues
- Faced connection errors and model response delays.
- **Solution:** Used local Ollama server correctly with persistent endpoint (`http://localhost:11434`) and tested models independently before integrating.

### 3. Ensuring clean API responses
- LLM sometimes returned explanations in multiple languages or extra text.
- **Solution:** Implemented response sanitization in backend to extract only relevant analysis.

### 4. Frontend–Backend communication mismatch
- Initial requests failed due to incorrect JSON formatting.
- **Solution:** Standardized request body format and added proper `Content-Type: application/json`.

### 5. Performance optimization
- Larger models were slow for real-time analysis.
- **Solution:** Used lightweight models like TinyLLaMA for faster inference during development.
