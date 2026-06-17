"use client";

import { useEffect, useState } from "react";
import TaskForm from "@/components/TaskForm";
import TaskCard from "@/components/TaskCard";

export default function Home() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.length - completed;

  const filteredTasks = tasks.filter((task) =>
    task.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-200 p-8">
      <h1 className="text-5xl font-bold text-center mb-8 text-black">
        Student Task Manager
      </h1>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-black">
            Total Tasks
          </h2>

          <p className="text-3xl font-bold text-blue-600">
            {tasks.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-black">
            Completed
          </h2>

          <p className="text-3xl font-bold text-green-600">
            {completed}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-black">
            Pending
          </h2>

          <p className="text-3xl font-bold text-orange-500">
            {pending}
          </p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search Tasks..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full p-3 mb-6 rounded border bg-white text-black"
      />

      <TaskForm
        refreshTasks={fetchTasks}
      />

      <div className="grid md:grid-cols-2 gap-5 mt-8">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            refreshTasks={fetchTasks}
          />
        ))}
      </div>
    </main>
  );
}