import Navbar from "../components/Navbar";
import "../App.css";

function Dashboard() {
  const email = localStorage.getItem("userEmail");

  const tasks = [
    { id: 1, title: "Study React hooks", priority: "High", completed: false },
    { id: 2, title: "Build midterm project", priority: "High", completed: false },
    { id: 3, title: "Review useReducer docs", priority: "Medium", completed: true },
  ];

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="dashboard-inner">
        <p className="dash-label">DASHBOARD</p>
        <h1 className="dash-title">
          Hey, <span>{email?.split("@")[0] || "student"}</span>
        </h1>
        <p className="user-email">{email || "student@gmail.com"}</p>

        {/* Statistik */}
        <div className="stats">
          <div className="stat-card">
            <h2 className="num purple">{totalTasks}</h2>
            <p>Total Tasks</p>
          </div>
          <div className="stat-card">
            <h2 className="num green">{completedTasks}</h2>
            <p>Completed</p>
          </div>
          <div className="stat-card">
            <h2 className="num red">{pendingTasks}</h2>
            <p>Pending</p>
          </div>
        </div>

        {/* Progress */}
        <div className="progress-card">
          <div className="progress-header">
            <span>Completion Rate</span>
            <span>{completionRate}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="recent-card">
          <div className="recent-header">
          <h3>Recent Tasks</h3>
            <span className="view">View all →</span>
            </div>
          <div className="task-list">
            {tasks.map(task => (
              <div key={task.id} className="task-card">
                <p>{task.title}</p>
                <div className="task-meta">
                  {task.completed ? (
                    <span className="status done">✅ Done</span>
                  ) : (
                    <span className="status pending">⏳ Pending</span>
                  )}
                  <span className={`tag ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;