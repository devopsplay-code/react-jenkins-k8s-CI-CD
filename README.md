# 🚀 React Landing Page CI/CD Pipeline with Jenkins & Kubernetes

Welcome to the **React Landing Page** automated deployment pipeline! 🎉

This project demonstrates a full **CI/CD workflow** using:

- 🔄 Jenkins for automation  
- 🐳 Docker for containerizing the React app  
- 📦 Docker Hub for image registry  
- ☸️ Kubernetes for deployment & scaling  
- 🔐 SSH for secure remote deployment  

---

## How It Works

1. **Clone** the React app repo from GitHub  
2. **Build** a Docker image of the app  
3. **Push** the image to Docker Hub  
4. **Deploy** the updated image on Kubernetes using `kubectl` remotely  

---

## Pipeline Highlights

- Automated build and deployment triggered on code changes  
- Secure handling of Docker Hub and SSH credentials 🔑  
- Simple and clean Jenkins Declarative Pipeline script 🧑‍💻  
- Uses `deployment.yaml` & `service.yaml` Kubernetes manifests  

---

## Usage

1. Make sure Jenkins has Docker installed and configured  
2. Configure Jenkins credentials:  
   - Docker Hub username/password  
   - SSH private key to Kubernetes control plane  
3. Update pipeline environment variables for your setup  
4. Push code to trigger the pipeline and watch your app deploy!  

---

## Contact

Built with ❤️ by **Sri Balaji DevOps**

---

⭐️ If you like this project, give it a star!

