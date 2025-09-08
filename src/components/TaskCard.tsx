import { FC } from "react";
import { priorityConfig, Priority } from "../constants/priorityConfig";
import { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void; // Add this prop
}

export const TaskCard: FC<TaskCardProps> = ({ task, onEdit }) => {
  if (!task) return null;

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "12px",
        marginBottom: "12px",
        backgroundColor: "#fff",
      }}
    >
      {/* Priority label */}
      {task.priority && (
        <div style={{ display: "flex", alignItems: "center", marginBottom: "6px" }}>
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: priorityConfig[task.priority as Priority].color,
              display: "inline-block",
              marginRight: "6px",
            }}
          />
          <strong
            style={{
              color: priorityConfig[task.priority as Priority].color,
              fontWeight: 600,
            }}
          >
            {priorityConfig[task.priority as Priority].label}
          </strong>
        </div>
      )}

      {/* Task Name */}
      <h3 style={{ margin: "0 0 6px", fontSize: "16px" }}>{task.title}</h3>

      {/* Task Description */}
      {task.description && (
        <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>{task.description}</p>
      )}

      {/* Edit Button */}
      <button
        style={{
          marginTop: "8px",
          padding: "4px 12px",
          borderRadius: "4px",
          background: "#eee",
          border: "none",
          cursor: "pointer",
        }}
        onClick={() => onEdit(task)}
      >
        Edit
      </button>
    </div>
  );
};
