import React, { useState } from "react";

function TodoList({ tasks, onDelete, onToggle, onEdit, onReorder }) {
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDate, setEditDate] = useState("");

  // Drag and drop handlers
  const [draggedIndex, setDraggedIndex] = useState(null);

  const handleDragStart = (index) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    onReorder(draggedIndex, index);
    setDraggedIndex(index);
  };

  const startEditing = (task) => {
    setEditId(task.id);
    setEditTitle(task.title);
    setEditDate(task.date);
  };

  const saveEdit = (id) => {
    if (!editTitle.trim() || !editDate) return;
    onEdit(id, { title: editTitle.trim(), date: editDate });
    setEditId(null);
  };

  return (
    <ul className="todo-list" style={{ padding: 0, listStyle: "none" }}>
      {tasks.length === 0 && <p className="no-tasks">No tasks to show</p>}
      {tasks.map((task, index) => (
        <li
          key={task.id}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragOver={(e) => handleDragOver(e, index)}
          className={`todo-item ${task.completed ? "completed" : ""}`}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "12px",
            padding: "8px 12px",
            borderRadius: "6px",
            backgroundColor: task.completed ? "#d3ffd3" : "#f9f9f9",
            cursor: "grab",
          }}
        >
          {editId === task.id ? (
            <>
              <div style={{ flexGrow: 1, marginRight: "12px" }}>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="edit-input"
                  style={{ width: "100%", fontSize: "16px", padding: "6px" }}
                />
                <input
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="edit-date"
                  style={{ marginTop: "6px", fontSize: "14px", width: "100%" }}
                />
              </div>
              <div>
                <button
                  onClick={() => saveEdit(task.id)}
                  className="save-btn"
                  style={{ marginRight: "6px", padding: "6px 12px" }}
                >
                  Save
                </button>
                <button
                  onClick={() => setEditId(null)}
                  className="cancel-btn"
                  style={{ padding: "6px 12px" }}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <div
                onClick={() => onToggle(task.id)}
                title="Click to toggle completed"
                style={{
                  fontSize: "18px",
                  textAlign: "left",
                  flexGrow: 1,
                  userSelect: "none",
                  textDecoration: task.completed ? "line-through" : "none",
                  cursor: "pointer",
                  color: "#003366", 
                }}
              >
                {task.title}{" "}
                <span
                  style={{
                    fontSize: "14px",
                    color: "#666",
                    marginLeft: "8px",
                    userSelect: "text",
                  }}
                >
                  ({task.date})
                </span>
              </div>
              <div>
                <button
                  onClick={() => startEditing(task)}
                  className="edit-btn"
                  title="Edit task"
                  style={{
                    marginRight: "8px",
                    fontSize: "18px",
                    cursor: "pointer",
                    background: "none",
                    border: "none",
                  }}
                >
                  ✏️
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="delete-btn"
                  title="Delete task"
                  style={{
                    fontSize: "18px",
                    cursor: "pointer",
                    background: "none",
                    border: "none",
                  }}
                >
                  🗑️
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
