# Elevate Labs Internship – Task 2
## CI/CD Pipeline Using Jenkins and Docker

### 1. Project Overview

This project demonstrates the implementation of a Continuous Integration and Continuous Deployment (CI/CD) pipeline using Jenkins and Docker.

A Node.js application is integrated with Jenkins to automate source code checkout, application building, testing, and deployment. The pipeline also monitors the GitHub repository for new commits and automatically triggers a build when changes are detected.

### 2. Technologies Used

- **Node.js** – Backend application runtime
- **Express.js** – Web application framework
- **Jenkins** – CI/CD automation server
- **Docker** – Application containerization
- **Git** – Version control
- **GitHub** – Source code repository

### 3. Project Structure

```text
task-2/
│
├── app.js
├── app.test.js
├── package.json
├── package-lock.json
├── Dockerfile
├── Jenkinsfile
├── README.md
└── screenshots/
```

### 4. Jenkins Pipeline Stages

The Jenkins pipeline is defined in the `Jenkinsfile` and contains the following stages:

**1. Checkout**
- Retrieves the latest source code from the GitHub repository.
- Uses the main branch.

**2. Build**
- Installs Node.js dependencies using `npm install`.
- Builds the Docker image named `task-2-node-app`.

**3. Test**
- Executes automated application tests using `npm test`.
- Verifies that the health check endpoint returns the expected response.

**4. Deploy**
- Removes the previously running Docker container.
- Creates and starts a new container using the latest Docker image.
- Maps application port 3000 to the host machine.

### 5. Automatic Build Trigger

Jenkins is configured with the **Poll SCM** option to monitor the GitHub repository for new commits.

Polling schedule:

```text
H/2 * * * *
```

When Jenkins detects a new commit, it automatically triggers the CI/CD pipeline without requiring manual intervention.

### 6. Docker Configuration

The application is packaged into a Docker image using the Dockerfile.

Build the Docker image:

```bash
docker build -t task-2-node-app .
```

Run the Docker container:

```bash
docker run -d --name task-2-container -p 3000:3000 task-2-node-app
```

Check running containers:

```bash
docker ps
```

### 7. Application Endpoints

After successful deployment, access the application using:

- **Home Page:** http://localhost:3000
- **Health Check:** http://localhost:3000/health

Expected health check response:

```json
{
  "status": "healthy",
  "message": "Application is running"
}
```

### 8. Test Results

The Jenkins pipeline was executed successfully.

| Pipeline Stage | Result |
|---|---|
| Checkout | Passed |
| Build | Passed |
| Test | Passed |
| Deploy | Passed |

Automated test results:

- Total tests: 1
- Passed: 1
- Failed: 0

Jenkins reported:

```text
CI/CD Pipeline completed successfully!
Finished: SUCCESS
```

### 9. Screenshots

The `screenshots/` folder contains evidence of the completed project, including:

- GitHub repository
- Jenkins pipeline execution
- Successful build console output
- Application home page
- Application health check endpoint
- Automatic pipeline triggering

### 10. GitHub Repository

**Repository:**  
https://github.com/sruthika0225/Elevate-Labs-Task-2-Jenkins-CICD

### 11. Conclusion

This project demonstrates how Jenkins and Docker can be integrated to automate the CI/CD process for a Node.js application.

The pipeline successfully performs source code checkout, Docker image building, automated testing, and application deployment. Automatic build triggering through Jenkins Poll SCM ensures that new GitHub commits are detected and processed without manual intervention.

**Internship:** Elevate Labs  
**Task:** Task 2 – CI/CD Pipeline Using Jenkins and Docker