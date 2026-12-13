# Elevate Labs Internship - Task 2
## Jenkins CI/CD Pipeline with Docker

### Project Overview
This project demonstrates Continuous Integration and Continuous Deployment (CI/CD) using Jenkins and Docker. A Node.js application is automatically built, tested, and deployed through a Jenkins pipeline.

### Technologies Used
- Node.js
- Express.js
- Jenkins
- Docker
- Git and GitHub

### Pipeline Stages
1. **Checkout:** Retrieves source code from the GitHub repository.
2. **Build:** Installs dependencies and builds the Docker image.
3. **Test:** Runs automated application tests.
4. **Deploy:** Removes the previous container and deploys the updated application.

### Application Endpoints
- Home: http://localhost:3000
- Health Check: http://localhost:3000/health

### Docker Commands
Build the image:
```bash
docker build -t task-2-node-app .
```

Run the container:
```bash
docker run -d --name task-2-container -p 3000:3000 task-2-node-app
```

### Jenkins Configuration
- Pipeline type: Pipeline script from SCM
- Source: GitHub
- Branch: main
- Script: Jenkinsfile
- Trigger: Poll SCM (H/2 * * * *)

### Test Results
The Jenkins pipeline completed successfully:
- Checkout: Passed
- Build: Passed
- Test: Passed
- Deploy: Passed

### Repository
https://github.com/sruthika0225/Elevate-Labs-Task-2-Jenkins-CICD
