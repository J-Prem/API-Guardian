# 🛡️ API Guardian – Intelligent API Threat Detection & Auto-Remediation System

## 📌 Overview
**API Guardian** is an AI-powered cybersecurity platform designed to detect, analyze, and secure APIs within banking and financial systems. It addresses the critical challenge of **Zombie APIs** (unused) and **Shadow APIs** (undocumented), which often remain unnoticed and become major attack surfaces.

The system continuously scans API sources such as codebases, logs, and gateways to identify all active APIs, evaluate their security posture, and detect vulnerabilities. By combining AI-based risk analysis, attack simulation, and self-healing mechanisms, API Guardian enables proactive and automated API security management.

## 🎯 Problem Statement (PS9)
Banks operate large-scale API ecosystems where:
- APIs remain active even after becoming obsolete.
- Undocumented APIs are exposed without security validation.
- Traditional systems lack continuous monitoring and automated remediation.

**This leads to:**
- Increased cybersecurity risks.
- Data breaches and unauthorized access.
- Regulatory compliance issues.

## 💡 Solution
API Guardian provides an end-to-end AI-driven cybersecurity solution that:
- Discovers all APIs across systems.
- Classifies APIs (Active, Zombie, Shadow).
- Evaluates security vulnerabilities.
- Generates AI-based risk scores.
- Simulates cyberattacks.
- Automatically applies remediation actions.

## 🏗️ System Architecture
```mermaid
graph TD
    subgraph "Traffic & Sources"
        A[API Gateways] --> E[Discovery Engine]
        B[Application Logs] --> E
        C[Source Code] --> E
    end

    subgraph "Core Intelligence"
        E --> F{AI Classifier}
        F -->|Active| G[Security Policy]
        F -->|Zombie| H[Deprecation Flow]
        F -->|Shadow| I[Isolation & Audit]
        
        G --> J[Risk Scoring Engine]
        J --> K[Attack Simulator]
    end

    subgraph "Response Layer"
        K --> L[Automated Remediation]
        L --> M[API Firewall/Gateway]
        L --> N[DevSecOps Alerts]
    end

    subgraph "Frontend"
        O[React Dashboard] <--> J
        O <--> K
        O <--> L
    end
```

## 🚀 Key Features
- **🔍 Automated API Discovery Engine:** Scans codebases, logs, and API gateways to identify all APIs.
- **💀 Zombie & Shadow API Detection:** Detects inactive and undocumented APIs.
- **🧠 AI-Based Risk Scoring:** Generates risk scores based on usage and security posture.
- **🧪 Attack Simulation Engine:** Simulates real-world attacks such as SQL injection and brute force.
- **🔧 Self-Healing Security System:** Automatically disables or secures vulnerable APIs.
- **🔁 Continuous Monitoring:** Ensures real-time tracking and prevention of future risks.

## ⚙️ Tech Stack
- **Frontend:** React.js, Tailwind CSS, Recharts
- **Backend:** Spring Boot (Java), Spring Security, REST APIs
- **AI / ML:** Python (FastAPI), Scikit-learn
- **Database:** PostgreSQL
- **Tools:** Docker, GitHub, API Gateway

## 🔐 Cybersecurity Approach
API Guardian follows a multi-layered security model:
1. **Discovery Layer** – Identifies all APIs including hidden endpoints.
2. **Validation Layer** – Checks authentication, encryption, and rate limits.
3. **Detection Layer** – Uses AI to identify anomalies and risks.
4. **Simulation Layer** – Tests APIs against potential attack vectors.
5. **Response Layer** – Applies automated remediation actions.

## 📊 Business Value & Impact
- Reduces attack surface by eliminating vulnerable APIs.
- Prevents financial and reputational losses due to cyberattacks.
- Improves operational efficiency through automation.
- Enhances compliance with banking security standards.
- Scalable solution for banks, fintech, and digital ecosystems.

## 🏗️ Project Structure
```text
api-guardian/
│
├── backend/          # Spring Boot APIs
├── ai-service/       # Python AI engine
├── frontend/         # React dashboard
├── database/         # SQL schema
└── README.md
```

## 🏁 Conclusion
API Guardian transforms API security from a reactive process to a proactive, AI-driven defense system. By combining automation, intelligence, and continuous monitoring, it significantly reduces security risks and strengthens digital trust in banking systems.

## 📚 References
- OWASP API Security Top 10
- RBI Cybersecurity Guidelines
- IEEE Research on API Security
- McKinsey Digital Banking Reports
