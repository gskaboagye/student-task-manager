"use client";

interface Task {
  _id: string;
  title: string;
  description: string;
  status: string;
}

export default function TaskCard({
  task,
  refreshTasks,
}: {
  task: Task;
  refreshTasks: () => void;
}) {
  const deleteTask = async () => {
    await fetch("/api/tasks", {
      method: "DELETE",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        id: task._id,
      }),
    });

    refreshTasks();
  };

  const completeTask = async () => {
    await fetch("/api/tasks", {
      method: "PUT",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        id: task._id,
        status:
          task.status === "Pending"
            ? "Completed"
            : "Pending",
      }),
    });

    refreshTasks();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-5">
      <h2 className="text-xl font-bold text-black">
        {task.title}
      </h2>

      <p className="text-gray-700 mt-2">
        {task.description}
      </p>

      <p
        className={`mt-3 font-semibold ${
          task.status === "Completed"
            ? "text-green-600"
            : "text-orange-500"
        }`}
      >
        {task.status}
      </p>

      <div className="flex gap-3 mt-4">
        <button
          onClick={completeTask}
          className="bg-green-600 text-white px-3 py-2 rounded"
        >
          Toggle Status
        </button>

        <button
          onClick={deleteTask}
          className="bg-red-600 text-white px-3 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}