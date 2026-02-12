# DevOps Internship - Task 1: Automated CI/CD Pipeline

A creative Node.js demo app featuring a fully automated CI/CD pipeline using **GitHub Actions** and **Docker**.

## 🛠️ Features & Tech Stack
- **App**: Creative "Loop Animation" UI (HTML/CSS/JS) served via a lightweight static server.
- **DevOps**: Automated Testing, Docker Image Build, and Push to Docker Hub.
- **Stack**: Node.js, GitHub Actions, Docker.

##  Quick Start

```bash
# Clone & Run Locally
git clone https://github.com/YOUR_USERNAME/nodejs-demo-app.git
cd nodejs-demo-app
npm install && npm start
# View at http://localhost:3000
```

To run tests: `npm test`

## 🔄 CI/CD Workflow
The pipeline (`.github/workflows/main.yml`) automatically triggers on push:
1.  **Test Job**: Verifies app integrity.
2.  **Build & Push**: Builds the Docker image and pushes it to [yashdesai023/nodejs-demo-app](https://hub.docker.com/r/yashdesai023/nodejs-demo-app).

### 🐳 Run via Docker
```bash
docker run -p 3000:3000 yashdesai023/nodejs-demo-app
```


---
**Yash Desai** 
