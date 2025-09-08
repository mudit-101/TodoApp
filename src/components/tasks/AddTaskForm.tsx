import React, { useState, useEffect } from "react";
import { priorityConfig, priorityKeys, Priority } from "../../constants/priorityConfig";

type TaskFormData = {
  id: string;
  title: string;
  date: string;
  done: boolean;
  priority: Priority;
};

type AddTaskFormProps = {
  onAddTask: (task: TaskFormData) => void;
  initialTask?: TaskFormData;
  onCancel?: () => void;
};

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAddTask, initialTask, onCancel }) => {
  const [title, setTitle] = useState(initialTask?.title || "");
  const [date, setDate] = useState(initialTask?.date || "");
  const [priority, setPriority] = useState<Priority>(initialTask?.priority || "medium");

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDate(initialTask.date);
      setPriority(initialTask.priority);
    }
  }, [initialTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask: TaskFormData = {
      id: initialTask?.id || crypto.randomUUID(),
      title,
      date,
      done: initialTask?.done ?? false,
      priority,
    };

    onAddTask(newTask);

    // Reset fields only if not editing
    if (!initialTask) {
      setTitle("");
      setDate("");
      setPriority("medium");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Task title */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        className="border p-2 rounded w-full"
      />

      {/* Task date */}
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 rounded w-full"
      />

      {/* Task priority */}
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        className="border p-2 rounded w-full"
      >
        {priorityKeys.map((p) => (
          <option key={p} value={p}>
            {priorityConfig[p].label}
          </option>
        ))}
      </select>

      <div className="flex gap-2">
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          {initialTask ? "Update Task" : "Add Task"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
