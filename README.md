# TaskFlow – Task Management Application

A containerized three-tier Task Management Application deployed on AWS EC2 using Docker Compose.

TaskFlow provides a dashboard to create, manage, search, and track tasks with different priorities and statuses.

## Project Overview

This project demonstrates how to containerize and deploy a full-stack application using AWS, Docker, and Docker Compose.

### Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite |
| Web Server | Nginx |
| Backend | Python, Flask |
| Application Server | Gunicorn |
| Database | PostgreSQL 16 |
| Containerization | Docker |
| Container Management | Docker Compose |
| Cloud Platform | AWS EC2 |
| Operating System | Ubuntu Linux |
| Version Control | Git, GitHub |

## Application Features

- Create new tasks.
- View all tasks.
- Update task details and status.
- Delete tasks.
- Manage Pending, In Progress, and Completed tasks.
- Assign task priorities.
- Set optional due dates.
- Search and filter tasks.
- View dashboard statistics.

## Application Architecture

TaskFlow follows a three-tier architecture with three Docker containers.

```text
                    USER
                      |
                      v
                WEB BROWSER
                      |
                  HTTP :80
                      |
                      v
              AWS EC2 INSTANCE
                      |
                 DOCKER COMPOSE
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
      FRONTEND      BACKEND     DATABASE
       React         Flask     PostgreSQL
       Nginx        Gunicorn      16
          |           |
          +---------->|
                      |
                  SQL QUERIES
                      |
                      v
                  DATABASE
```

### Container Responsibilities

**1. Frontend Container**
- React application.
- Nginx web server.
- Serves the frontend interface.
- Forwards `/api/` requests to the backend.

**2. Backend Container**
- Python Flask REST API.
- Gunicorn application server.
- Handles task management operations.
- Communicates with PostgreSQL.

**3. Database Container**
- PostgreSQL 16.
- Stores task information.
- Uses a Docker named volume for persistent database storage.

## Docker Containers

| Container | Technology | Port |
|---|---|---|
| taskflow-frontend | React + Nginx | 80 |
| taskflow-backend | Flask + Gunicorn | 5000 (internal) |
| taskflow-db | PostgreSQL 16 | 5432 (internal) |

The frontend is exposed on port 80. Backend and database ports are not published to the public internet.

## AWS Deployment

The application is deployed on an AWS EC2 Ubuntu instance.

Deployment activities:

1. Created an AWS EC2 Ubuntu instance.
2. Installed Docker Engine and Docker Compose.
3. Cloned the application repository from GitHub.
4. Configured environment variables.
5. Configured Docker Compose services.
6. Built frontend and backend Docker images.
7. Started all three containers.
8. Configured container health checks.
9. Configured Nginx reverse proxy.
10. Configured AWS Security Group HTTP access.
11. Verified application access through a web browser.

## Docker Compose Commands

Check running containers:

```bash
docker compose ps
```

Start application:

```bash
docker compose up -d
```

Build and start application:

```bash
docker compose up -d --build
```

View container logs:

```bash
docker compose logs -f
```

View backend logs:

```bash
docker compose logs -f backend
```

Stop containers without deleting database data:

```bash
docker compose down
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Application and database health |
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/<id>` | Update a task |
| DELETE | `/api/tasks/<id>` | Delete a task |

## Project Structure

```text
task-management-app/
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── backend/
│   ├── app.py
│   ├── database.py
│   ├── models.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── database/
│   └── init.sql
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Security Practices

- Database credentials are configured using environment variables.
- `.env` is excluded from Git using `.gitignore`.
- PostgreSQL is not publicly exposed.
- Backend port 5000 is not publicly exposed.
- HTTP traffic is routed through Nginx.

## Future Enhancements

- GitHub Actions CI/CD pipeline.
- Trivy container image vulnerability scanning.
- Docker Hub image publishing.
- Automated deployment to AWS EC2.
- Prometheus and Grafana monitoring.
- HTTPS configuration.
- Kubernetes deployment using Amazon EKS.

## Learning Outcomes

Through this project, I gained practical experience in:

- Linux and Ubuntu server administration.
- AWS EC2 deployment.
- Docker image creation and container management.
- Docker Compose multi-container deployment.
- Frontend and backend communication.
- PostgreSQL database integration.
- Nginx reverse proxy configuration.
- Application troubleshooting.
- Git and GitHub source code management.

## Author

**Sai Krishna Thotakuri**

GitHub: https://github.com/hey-Saikrishna

LinkedIn: https://www.linkedin.com/in/saikrishna-thotakuri/