import { useState , useEffect } from "react";
import SideMenu from "./sidemenu";

export default function DashBoardHome() {
 
   const [tasks, setTasks] = useState([]);
  
     const totalTasks = tasks.length;
        const inProgressTasks = tasks.filter(
    (task) => task.status === "IN PROGRESS"
  ).length;
  
  const completedTasks = tasks.filter(
    (task) => task.status === "DONE"
  ).length;
  
  const newTasks = tasks.filter(
    (task) => task.status === "NEW"
  ).length;
  
    function fetchTasks() {
      const token = localStorage.getItem("token");
      fetch("http://localhost:8081/task/list", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          setTasks(data);
        })
        .catch(() => {
          console.log("Something went wrong");
        });
    }
  
    useEffect(() => {
      fetchTasks();
    }, []);
    return (
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          background: "#f1f5f9",
        }}
      >
        {/* LEFT SIDEBAR */}
        <SideMenu />
  
        {/* RIGHT CONTENT */}
        <div
          style={{
            flex: 1,
            padding: "30px",
            marginLeft: "80px",
            boxSizing: "border-box",
          }}
        >
          <div
    style={{
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
      marginBottom: "30px",
    }}
  >
    {/* TOTAL TASKS */}
    <div
      style={{
        flex: "1",
        minWidth: "220px",
        background: "white",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        borderLeft: "6px solid #2563eb",
      }}
    >
      <h3
        style={{
          margin: 0,
          color: "#64748b",
          fontSize: "15px",
        }}
      >
        Total Tasks
      </h3>
  
      <h1
        style={{
          margin: "12px 0 0",
          color: "#0f172a",
          fontSize: "38px",
        }}
      >
        {totalTasks}
      </h1>
    </div>
  
    {/* NEW TASKS */}
    <div
      style={{
        flex: "1",
        minWidth: "220px",
        background: "white",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        borderLeft: "6px solid #6366f1",
      }}
    >
      <h3
        style={{
          margin: 0,
          color: "#64748b",
          fontSize: "15px",
        }}
      >
        New Tasks
      </h3>
  
      <h1
        style={{
          margin: "12px 0 0",
          color: "#0f172a",
          fontSize: "38px",
        }}
      >
        {newTasks}
      </h1>
    </div>
  
    {/* IN PROGRESS */}
    <div
      style={{
        flex: "1",
        minWidth: "220px",
        background: "white",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        borderLeft: "6px solid #f59e0b",
      }}
    >
      <h3
        style={{
          margin: 0,
          color: "#64748b",
          fontSize: "15px",
        }}
      >
        In Progress
      </h3>
  
      <h1
        style={{
          margin: "12px 0 0",
          color: "#0f172a",
          fontSize: "38px",
        }}
      >
        {inProgressTasks}
      </h1>
    </div>
  
    {/* COMPLETED */}
    <div
      style={{
        flex: "1",
        minWidth: "220px",
        background: "white",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        borderLeft: "6px solid #16a34a",
      }}
    >
      <h3
        style={{
          margin: 0,
          color: "#64748b",
          fontSize: "15px",
        }}
      >
        Completed
      </h3>
  
      <h1
        style={{
          margin: "12px 0 0",
          color: "#0f172a",
          fontSize: "38px",
        }}
      >
        {completedTasks}
      </h1>
    </div>
  </div>
        </div>
      </div>
    );
}
