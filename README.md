# ☁️ CloudStore

A secure, scalable, cloud-native file storage and sharing system built on AWS — designed to replace traditional on-premises storage with a fully serverless architecture.

![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

---

## 📌 Project Overview

**CloudStore** is an internship project built during the **AWS Cloud Internship at Uptricks Services Pvt. Ltd.** It solves real-world problems faced by organizations using on-premises storage — lack of scalability, no remote access, no file versioning, and no collaboration features.

The entire backend is **serverless** — no servers to manage, auto-scales with load, and charges only for actual usage.

---

## ✨ Features

- 🔐 **Secure Authentication** — Register, verify OTP, and login via AWS Cognito
- 📁 **File Upload** — Drag & drop or click to upload any file type
- 📥 **File Download** — One-click secure file download via presigned URLs
- 🔗 **File Sharing** — Generate time-limited shareable links (valid 1 hour)
- 🗑️ **File Delete** — Remove files instantly from cloud storage
- 🔍 **File Search** — Filter files by name on the dashboard
- 📂 **File Versioning** — S3 versioning enabled for data recovery
- 👤 **User Isolation** — Each user can only access their own files
- 🌍 **CDN Delivery** — Files delivered via AWS CloudFront globally

---

## 🏗️ Architecture
User (Browser)
↓
React Frontend (Vite + Tailwind)
↓
AWS API Gateway (HTTP API)
↓
Cognito JWT Authorizer
↓
AWS Lambda Functions (Node.js 22.x)
↓ ↓
AWS S3 AWS CloudFront
(File Storage) (CDN Delivery)


---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 | UI component library |
| Vite | Build tool and dev server |
| Tailwind CSS | Utility-first styling |
| AWS Amplify | Cognito auth integration |
| React Router DOM | Client-side routing |
| React Dropzone | Drag-and-drop file upload |
| Lucide React | Icon library |

### Backend (AWS Serverless)
| Service | Purpose |
|---|---|
| AWS S3 | File storage with versioning |
| AWS Cognito | User authentication and JWT tokens |
| AWS Lambda | Serverless business logic (Node.js 22.x) |
| AWS API Gateway | REST API endpoints |
| AWS CloudFront | CDN for fast file delivery |
| AWS IAM | Role-based access control |

---

## 📂 Project Structure
cloudstore-aws/
├── src/
│ ├── components/
│ │ ├── Navbar.jsx # Top nav with user info and logout
│ │ ├── FileCard.jsx # File card with download/share/delete
│ │ ├── UploadModal.jsx # Drag-and-drop upload modal
│ │ └── ShareModal.jsx # Share link generator modal
│ ├── pages/
│ │ ├── Login.jsx # Login page with Cognito signIn
│ │ ├── Register.jsx # Register page with OTP verification
│ │ └── Dashboard.jsx # Main file manager dashboard
│ ├── config/
│ │ └── amplify.js # AWS Amplify + Cognito config
│ ├── services/
│ │ └── api.js # All API calls with JWT auth
│ ├── App.jsx # Routes setup
│ ├── main.jsx # Entry point
│ └── index.css # Tailwind imports
├── .env # Environment variables (not committed)
├── .env.example # Example env file
├── .gitignore
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json

---

## ⚡ Lambda Functions

| Function | Method | Route | Description |
|---|---|---|---|
| `uploadFile` | POST | `/upload` | Generates presigned S3 URL for upload |
| `listFiles` | GET | `/files` | Lists all files for the logged-in user |
| `downloadFile` | GET | `/download` | Generates presigned URL for download |
| `deleteFile` | DELETE | `/delete` | Deletes file from S3 |
| `shareFile` | GET | `/share` | Generates 1-hour shareable link |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- AWS Account
- AWS Cognito User Pool
- AWS S3 Bucket
- AWS Lambda Functions (5 functions)
- AWS API Gateway (HTTP API)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/r1tamdev/cloudstore-aws.git
cd cloudstore-aws
```

2. **Install dependencies**
```bash
npm install
```

3. **Create `.env` file** (use `.env.example` as reference)
```env
VITE_USER_POOL_ID=ap-south-1_xxxxxxxxx
VITE_USER_POOL_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_REGION=ap-south-1
VITE_API_URL=https://xxxxxxxxxx.execute-api.ap-south-1.amazonaws.com
VITE_CLOUDFRONT_URL=https://xxxxxxxxxxxx.cloudfront.net
```

4. **Run locally**
```bash
npm run dev
```

5. **Build for production**
```bash
npm run build
```

---

## 🔒 Security

- All API routes protected by **Cognito JWT authorizer**
- Files stored under `uploads/{userEmail}/` — strict per-user isolation
- S3 public access completely blocked — files only accessible via presigned URLs
- Upload/download presigned URLs expire in **5 minutes**
- Share links expire in **1 hour**
- CloudFront Origin Access Control (OAC) prevents direct S3 access
- All credentials stored in `.env` — never hardcoded

---

## 📋 Environment Variables

Create a `.env` file in the root directory:

| Variable | Description |
|---|---|
| `VITE_USER_POOL_ID` | AWS Cognito User Pool ID |
| `VITE_USER_POOL_CLIENT_ID` | AWS Cognito App Client ID |
| `VITE_REGION` | AWS Region (e.g. ap-south-1) |
| `VITE_API_URL` | API Gateway base URL |
| `VITE_CLOUDFRONT_URL` | CloudFront distribution domain |

---

## 📸 Screenshots

> Login Page · Register Page · Dashboard · Upload Modal · Share Modal

*(Add screenshots here after deployment)*

---

## 🔮 Future Enhancements

- [ ] Folder support — organize files into nested folders
- [ ] File preview — in-browser preview for images and PDFs
- [ ] Storage quota — per-user limits via DynamoDB
- [ ] Real-time notifications — SNS alerts when shared files are accessed
- [ ] Admin dashboard — manage all users and files
- [ ] Multi-file ZIP download
- [ ] Mobile app — React Native with the same Lambda backend

---

## 👨‍💻 Author

**Ritam Chowdhury**

[![GitHub](https://img.shields.io/badge/GitHub-r1tamdev-181717?style=for-the-badge&logo=github)](https://github.com/r1tamdev)

- 🎓 B.Tech ECE — Heritage Institute of Technology, Kolkata (2023–2027)
- 📧 ritamchowdhury404@gmail.com
- 🏢 AWS Cloud Intern — Uptricks Services Pvt. Ltd. (June–August 2026)

---

## 📄 License

This project was built as part of an internship at **Uptricks Services Pvt. Ltd.**

---

<p align="center">Built with ☁️ on AWS · Made by Ritam Chowdhury</p>
