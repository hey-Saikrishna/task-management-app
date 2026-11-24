import os
from datetime import date
from flask import Flask, jsonify, request
from flask_cors import CORS
from database import db, configure_database
from models import Task

VALID_STATUSES = {"Pending", "In Progress", "Completed"}
VALID_PRIORITIES = {"Low", "Medium", "High"}

def create_app():
    app = Flask(__name__)
    CORS(app)
    configure_database(app)

    with app.app_context():
        db.create_all()

    @app.get("/api/health")
    def health():
        try:
            db.session.execute(db.text("SELECT 1"))
            return jsonify({"status": "healthy", "database": "connected"}), 200
        except Exception:
            app.logger.exception("Database health check failed")
            return jsonify({"status": "unhealthy", "database": "disconnected"}), 503

    @app.get("/api/tasks")
    def get_tasks():
        tasks = Task.query.order_by(Task.created_at.desc()).all()
        return jsonify([task.to_dict() for task in tasks])

    @app.post("/api/tasks")
    def create_task():
        data = request.get_json(silent=True) or {}
        title = str(data.get("title", "")).strip()
        if not title:
            return jsonify({"error": "Task title is required"}), 400
        status = data.get("status", "Pending")
        priority = data.get("priority", "Medium")
        if status not in VALID_STATUSES:
            return jsonify({"error": "Invalid task status"}), 400
        if priority not in VALID_PRIORITIES:
            return jsonify({"error": "Invalid task priority"}), 400
        due_date = None
        if data.get("due_date"):
            try:
                due_date = date.fromisoformat(data["due_date"])
            except (TypeError, ValueError):
                return jsonify({"error": "Due date must use YYYY-MM-DD format"}), 400
        task = Task(
            title=title,
            description=str(data.get("description", "")).strip(),
            status=status,
            priority=priority,
            due_date=due_date
        )
        db.session.add(task)
        db.session.commit()
        return jsonify(task.to_dict()), 201

    @app.patch("/api/tasks/<int:task_id>")
    def update_task(task_id):
        task = db.session.get(Task, task_id)
        if task is None:
            return jsonify({"error": "Task not found"}), 404
        data = request.get_json(silent=True) or {}
        if "title" in data:
            title = str(data["title"]).strip()
            if not title:
                return jsonify({"error": "Task title cannot be empty"}), 400
            task.title = title
        if "description" in data:
            task.description = str(data["description"]).strip()
        if "status" in data:
            if data["status"] not in VALID_STATUSES:
                return jsonify({"error": "Invalid task status"}), 400
            task.status = data["status"]
        if "priority" in data:
            if data["priority"] not in VALID_PRIORITIES:
                return jsonify({"error": "Invalid task priority"}), 400
            task.priority = data["priority"]
        if "due_date" in data:
            try:
                task.due_date = date.fromisoformat(data["due_date"]) if data["due_date"] else None
            except (TypeError, ValueError):
                return jsonify({"error": "Due date must use YYYY-MM-DD format"}), 400
        db.session.commit()
        return jsonify(task.to_dict())

    @app.delete("/api/tasks/<int:task_id>")
    def delete_task(task_id):
        task = db.session.get(Task, task_id)
        if task is None:
            return jsonify({"error": "Task not found"}), 404
        db.session.delete(task)
        db.session.commit()
        return jsonify({"message": "Task deleted successfully"})

    return app

app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)