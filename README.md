# CI/CD Deployment Pipeline using GitHub Actions, Docker & AWS EC2

## Overview
This project demonstrates a complete DevOps pipeline for deploying a simple Node.js application using Docker and GitHub Actions. It is beginner-friendly and ideal for freshers applying for cloud/devops roles.

## Folder Structure
- app/ - Node.js application
- Dockerfile - Container image build file
- docker-compose.yml - Simple compose file to run locally
- .github/workflows/deploy.yml - Basic GitHub Actions workflow

## How to run locally (simple)
1. Install Node.js (https://nodejs.org)  
2. Open terminal and run:
   ```
   cd devops-ci-cd-project/app
   npm install
   npm start
   ```
3. Open http://localhost:3000 and you should see the message.

## How to run with Docker
1. Install Docker Desktop (https://www.docker.com/get-started)  
2. From project root run:
   ```
   docker build -t devops-app .
   docker run -p 3000:3000 devops-app
   ```
3. Open http://localhost:3000

## GitHub Actions (CI)
The included workflow triggers on push to `main` and builds the Docker image. You can extend it to push images to DockerHub / ECR and SSH to an EC2 host for deployment.

## Resume-friendly Project Description
**CI/CD Deployment Pipeline using GitHub Actions, Docker & AWS EC2**  
Built a CI/CD pipeline that containerizes a Node.js app with Docker and includes automation with GitHub Actions. Implemented build steps and documented deployment steps. Gained hands-on experience with Docker, GitHub Actions, and basic cloud deployment concepts.

## Notes for Uploading to GitHub
1. Create a new repository on GitHub named `devops-ci-cd-project`.
2. Initialize git locally and push the files (commands provided below).
3. Optionally, add secrets if you extend the workflow to deploy to a real EC2 host.

## Git commands (example)
```bash
git init
git add .
git commit -m "Initial DevOps CI/CD project"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/devops-ci-cd-project.git
git push -u origin main
```
