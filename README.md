# 🧠 Interview Analyzer (AI-powered Transcript Analysis Tool)

A full-stack AI web application that analyzes supervisor/interview transcripts using a local LLM (Ollama).  
It generates structured insights including behavioral evidence, scoring, KPI mapping, gap analysis, and follow-up questions — designed for psychology interns or HR evaluators.

---
## 📌 Problem Statement Alignment

This project is designed in alignment with a real-world recruitment assignment focused on building a structured AI-driven analysis system for organizational decision-making.

The system transforms unstructured supervisor/interview transcripts into a structured analytical report that supports evaluation, reflection, and decision-making in organizational contexts.

It demonstrates principles of:
- Management Information Systems (MIS)
- Decision support systems
- AI-assisted structured reporting
- Human behavior analysis in organizational settings

- ## 🎯 Objective

To build a web-based AI system that:

- Accepts supervisor or interview transcripts as input
- Processes text using a local LLM (Ollama)
- Generates structured, decision-ready insights for evaluators
- Converts unstructured human communication into measurable analytical outputs

## 🚀 Features

- 📌 Paste supervisor/interview transcript and analyze instantly
- 🧠 AI-powered structured evaluation using Ollama (TinyLLaMA)
- 🔍 Extracts behavioral evidence with sentiment tagging (positive / negative / neutral)
- 📊 Generates rubric score (1–10) with justification
- 📈 Maps transcript insights to business KPIs
- ⚠️ Identifies missing behavioral dimensions (gap analysis)
- ❓ Suggests follow-up interview questions
- 🎨 Clean and simple frontend UI

- ## 🧠 System Design Approach

This project follows an open system design approach similar to Management Information Systems (MIS):

- **Input:** Unstructured transcript text
- **Processing:** LLM-based natural language understanding (Ollama)
- **Output:** Structured analytical report
- **Feedback loop:** Allows iterative refinement of analysis

The system mimics real-world organizational decision support systems where raw data is converted into actionable intelligence.

---
## 📊 Structured Output Format

The system generates the following structured components:

### 1. Extracted Evidence
- Direct quotes from transcript
- Tagged as: Positive / Negative / Neutral

### 2. Rubric Score (1–10)
- AI-generated performance/behavior score
- Justified with evidence

### 3. KPI Mapping
- Links behavior to organizational KPIs
- Helps performance evaluation

### 4. Gap Analysis
- Identifies missing behavioral dimensions

### 5. Suggested Follow-up Questions
- 3–5 targeted questions for next evaluation round

- ## 💡 Why This System is Important

Modern organizations struggle with converting qualitative human interactions into structured evaluation metrics.

This system helps bridge that gap by:
- Reducing manual evaluation bias
- Standardizing interview/supervisor assessments
- Supporting data-driven HR decisions
- Enhancing consistency in performance analysis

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
### 🧠 1. Transcript Input Interface
Users can paste supervisor or interview transcripts into the input box.<img width="3072" height="1728" alt="Screenshot from 2026-04-30 16-42-56" src="https://github.com/user-attachments/assets/6ad60532-4281-49f5-8d05-d8e66abb5a4d" />

### 📊 2. AI Analysis Output
The system generates structured insights including evidence, score, KPIs, and gaps.<img width="3072" height="1728" alt="Screenshot from 2026-04-30 16-59-33" src="https://github.com/user-attachments/assets/944f684c-8ae6-4584-b3c1-ad10e5403ad0" />
