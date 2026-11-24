<img width="1920" height="1080" alt="Screenshot (463)" src="https://github.com/user-attachments/assets/711678b9-5a78-4761-b1b6-6e710ce268d6" />
<img width="1920" height="1080" alt="Screenshot (462)" src="https://github.com/user-attachments/assets/01457707-afc3-4df3-8d0a-24f1953032d6" />
# TaskFlow - Task Management Application

A beginner-friendly three-tier application for DevOps practice.

## Architecture

- **Frontend:** React + Vite, served by Nginx.
- **Backend:** Python Flask REST API served by Gunicorn.
- **Database:** PostgreSQL 16.
- **Container orchestration:** Docker Compose.

The browser talks to Nginx. Nginx serves the React interface and forwards `/api/` requests to Flask. Flask reads and writes task records in PostgreSQL.

## Features

- Create, view, update task status, and delete tasks.
- Task dashboard with status counts.
- Search and status filters.
- Task priority and optional due date.
- Database health endpoint.

## Run locally with Docker

Requirements: Docker Desktop with Docker Compose.

1. Copy `.env.example` to `.env`.
2. Open `.env` and replace the sample database password with a strong password.
3. Open a terminal in this project folder.
4. Run:

```bash
docker compose up -d --build
```

5. Open `http://localhost` in your browser.

## Useful commands

```bash
docker compose ps
docker compose logs -f
docker compose logs -f backend
docker compose logs -f db
docker compose down
```

To stop containers but preserve database data, use `docker compose down`.
To delete containers AND the database volume (this permanently deletes saved tasks), use `docker compose down -v`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Application and database health |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/<id>` | Update task fields/status |
| DELETE | `/api/tasks/<id>` | Delete a task |

Example create request:

```json
{
  "title": "Deploy application to AWS",
  "description": "Build Docker images and deploy with Compose",
  "status": "Pending",
  "priority": "High",
  "due_date": "2026-12-01"
}
```

## Push to GitHub

Create an empty repository on GitHub named `task-management-app` (do not add a README or license there). Then run these commands from the project folder, replacing the username if needed:

```bash
git init
git add .
git commit -m "Initial TaskFlow application"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/task-management-app.git
git push -u origin main
```

Never commit `.env`, database passwords, cloud credentials, or private SSH keys.

## AWS deployment outline

1. Create an Ubuntu EC2 instance.
2. Allow inbound TCP 80 from your IP for initial testing (or from the internet if you intentionally want a public demo).
3. Install Docker Engine and the Docker Compose plugin.
4. Clone this repository.
5. Create a secure `.env` file on the EC2 host.
6. Run `docker compose up -d --build`.
7. Browse to the EC2 public IPv4 address.

For production, use HTTPS, restrict administrative access, configure backups, and store secrets outside source control.

## Learning notes

This is one application with three containers, not three independently deployable microservices. It is intentionally kept simple for first-time deployment practice. You can later practise CI/CD, image registries, Terraform, monitoring, and Kubernetes with this same codebase.
