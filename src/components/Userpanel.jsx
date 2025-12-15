

import { useEffect, useState } from "react";
import { getTasksFromStorage, saveTasksToStorage } from "../utils/storage";

const UserPanel = ({ userId }) => {
  const [tasks, setTasks] = useState([]);
  const [updates, setUpdates] = useState({});

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    const syncTasks = () => loadTasks();
    window.addEventListener("storage", syncTasks);
    return () => window.removeEventListener("storage", syncTasks);
  }, []);

  const loadTasks = () => {
    setTasks(getTasksFromStorage());
  };

  const handleUpdateChange = (taskId, value) => {
    setUpdates((prev) => ({
      ...prev,
      [taskId]: value,
    }));
  };

  const saveUpdate = (taskId) => {
    const allTasks = getTasksFromStorage();

    const updatedTasks = allTasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            userUpdate: updates[taskId] || task.userUpdate,
            updatedAt: new Date().toISOString(),
          }
        : task
    );

    saveTasksToStorage(updatedTasks);
    setTasks(updatedTasks);
  };

  const completeTask = (taskId) => {
    const allTasks = getTasksFromStorage();

    const updatedTasks = allTasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            status: "Completed",
            completedAt: new Date().toISOString(),
          }
        : task
    );

    saveTasksToStorage(updatedTasks);
    setTasks(updatedTasks);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-[#1B3C53] mb-4">
        User Panel
      </h2>

      {tasks
        .filter((task) => task.assignedTo === userId)
        .map((task) => (
          <div
            key={task.id}
            className="bg-white border border-[#456882] rounded-lg p-4 "
          >
            <p className="font-semibold text-[#1B3C53]">
              {task.title}
            </p>

            <p className="text-sm text-[#456882] mb-3">
              Status: {task.status}
            </p>

            <textarea
              placeholder="Add update..."
              value={updates[task.id] ?? task.userUpdate ?? ""}
              onChange={(e) =>
                handleUpdateChange(task.id, e.target.value)
              }
              className="w-full border border-[#456882] rounded p-2 text-sm mb-3 resize-none focus:outline-none"
              rows={3}
            />

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => saveUpdate(task.id)}
                className="bg-[#234C6A] text-white px-4 py-1.5 rounded text-sm hover:bg-[#1B3C53] transition"
              >
                Save Update
              </button>

              {task.status !== "Completed" && (
                <button
                  onClick={() => completeTask(task.id)}
                  className="bg-[#1B3C53] text-white px-4 py-1.5 rounded text-sm hover:bg-[#234C6A] transition"
                >
                  Mark Completed
                </button>
              )}
            </div>

            {task.userUpdate && (
              <div className="mt-3 text-sm text-[#234C6A]">
                <strong>Last Update:</strong> {task.userUpdate}
              </div>
            )}
          </div>
        ))}
    </div>
  );
};

export default UserPanel;
