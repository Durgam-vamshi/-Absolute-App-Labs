import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { usersList } from "../data/initialData";
import { getTasksFromStorage, saveTasksToStorage } from "../utils/storage";

const AdminPanel = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [selectedUser, setSelectedUser] = useState(usersList[0].id);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(getTasksFromStorage());
  }, []);

  const createTask = () => {
    if (!taskTitle.trim()) return;

    const storedTasks = getTasksFromStorage();

    const newTask = {
      id: Date.now().toString(),
      title: taskTitle,
      assignedTo: selectedUser,
      status: "Pending",
    };

    const updatedTasks = [...storedTasks, newTask];
    saveTasksToStorage(updatedTasks);
    setTasks(updatedTasks);
    setTaskTitle("");
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const storedTasks = getTasksFromStorage();
    const taskId = result.draggableId;
    const newUserId = result.destination.droppableId;

    const updatedTasks = storedTasks.map((task) =>
      task.id === taskId ? { ...task, assignedTo: newUserId } : task
    );

    saveTasksToStorage(updatedTasks);
    setTasks(updatedTasks);
  };

  return (
    <div className="min-h-screen bg-[#E3E3E3] p-4 md:p-8">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-6">
        Admin Panel
      </h2>

      <div className=" rounded-lg  mb-6 flex flex-col md:flex-row gap-4">
        <input
          className="flex-1 border border-[#456882] rounded px-3 py-2 focus:outline-none"
          placeholder="Task title"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
        />

        <select
          className="border border-[#456882] rounded px-3 py-2"
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          {usersList.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>

        <button
          onClick={createTask}
          className="bg-[#1B3C53] text-white px-5 py-2 rounded hover:bg-[#234C6A] transition"
        >
          Create
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {usersList.map((user) => (
            <Droppable key={user.id} droppableId={user.id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-[#234C6A] rounded-lg p-4 min-h-[180px]"
                >
                  <h4 className="text-white font-semibold mb-3 text-center">
                    {user.name}
                  </h4>

                  {tasks
                    .filter((task) => task.assignedTo === user.id)
                    .map((task, index) => (
                      <Draggable
                        key={task.id}
                        draggableId={task.id}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="bg-[#E3E3E3] text-[#1B3C53] rounded px-3 py-2 mb-2 text-sm"
                            style={provided.draggableProps.style}
                          >
                            {task.title}
                          </div>
                        )}
                      </Draggable>
                    ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default AdminPanel;
