export default function About() {
  return (
    <main className="min-h-screen bg-blue-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center mb-6 text-black">
          About Student Task Manager
        </h1>

        <p className="text-gray-700 text-lg mb-4">
          Student Task Manager is a productivity application
          designed to help students organize assignments,
          projects, exams, and personal tasks in one place.
        </p>

        <p className="text-gray-700 text-lg mb-4">
          Users can create tasks, update task status, search
          for tasks, track progress, and delete completed
          items. The application provides a simple dashboard
          that displays total, completed, and pending tasks.
        </p>

        <p className="text-gray-700 text-lg">
          This project was developed using Next.js,
          TypeScript, MongoDB Atlas, and Tailwind CSS as part
          of the WDD 430 group project.
        </p>
      </div>
    </main>
  );
}