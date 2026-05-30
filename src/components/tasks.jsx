import { useEffect, useState } from "react";
import Create from "./create";
import Edit from "./edit";
import Dialog from "@mui/material/Dialog";
import { Snackbar, Alert, Button } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setOpenEdit(false);
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar({ ...snackbar, open: false });
  };

  const filteredTasks = tasks.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function handleFilter(status) {
    setStatusFilter(status);
  }

  function fetchTasks() {
    setLoading(true);
    const token = localStorage.getItem("token");
    fetch(`${import.meta.env.VITE_API_URL}/task/list`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        setSnackbar({
          open: true,
          message: "Tasks loaded successfully!",
          severity: "success",
        });
        setTasks(data);
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({ open: true, message: error.message, severity: "error" });
        console.log("Something went wrong");
      });
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  function handleEdit(task) {
    setSelectedTask(task);
    setOpenEdit(true);
  }

  function handleDelete(id) {
    setLoading(true);
    const token = localStorage.getItem("token");

    fetch(`${import.meta.env.VITE_API_URL}/task/delete/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (res.ok) {
          setLoading(false);
          setSnackbar({
            open: true,
            message: "Task deleted successfully!",
            severity: "success",
          });

          // refresh tasks
          setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
        }
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({ open: true, message: error.message, severity: "error" });
        console.log("Something went wrong");
      });
  }

  function handleStatusUpdate(id, status) {
    const token = localStorage.getItem("token");

    fetch(`${import.meta.env.VITE_API_URL}/task/status/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: status,
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("success");
      })
      .catch(() => {
        console.log("Something went wrong");
      });
  }
  return (
    <div>
      {/* RIGHT SIDE */}
      {loading ? (
        <CircularProgress />
      ) : (
        <div
          style={{
            flex: 1,
            padding: "30px",
          }}
        >
          {/* TOP BAR */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "30px",
            }}
          >
            <h1
              style={{
                margin: 0,
                color: "#0f172a",
              }}
            >
              My Tasks
            </h1>

            <Button variant="contained" color="primary" onClick={handleOpen}>
              + Add Task
            </Button>

            {/* Dialog */}
            <Dialog open={open} onClose={handleClose}>
              <Create closeDialog={handleClose} fetchTasks={fetchTasks} />
            </Dialog>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "20px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="text"
              placeholder="Search tasks..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: "300px",
                padding: "12px 16px",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                outline: "none",
                fontSize: "14px",
                background: "white",
                color: "#1e293b",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            />

            <button
              onClick={() => {
                handleFilter("NEW");
              }}
              style={{
                padding: "10px 16px",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: "600",
                background: "#2563eb",
                color: "white",
              }}
            >
              New
            </button>

            <button
              onClick={() => {
                handleFilter("IN PROGRESS");
              }}
              style={{
                padding: "10px 16px",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: "600",
                background: "#f59e0b",
                color: "white",
              }}
            >
              In Progress
            </button>

            <button
              onClick={() => {
                handleFilter("DONE");
              }}
              style={{
                padding: "10px 16px",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: "600",
                background: "#16a34a",
                color: "white",
              }}
            >
              Done
            </button>
          </div>
          {/* TASKS */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            {filteredTasks.map((task) => {
              return (
                <div
                  key={task.id}
                  style={{
                    width: "300px",
                    background: "white",
                    borderRadius: "12px",
                    padding: "20px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    position: "relative",
                  }}
                >
                  <button
                    style={{
                      position: "absolute",
                      top: "12px",
                      right: "12px",
                      border: "none",
                      background: "#fee2e2",
                      color: "#dc2626",
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                    onClick={() => {
                      handleDelete(task.id);
                    }}
                  >
                    ✕
                  </button>
                  <button
                    style={{
                      position: "absolute",
                      top: "12px",
                      right: "50px",
                      border: "none",
                      background: "#fee2e2",
                      color: "#6626dc",
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                    onClick={() => {
                      handleEdit(task);
                    }}
                  >
                    ✎
                  </button>

                  <h3
                    style={{
                      margin: 0,
                      color: "#1e293b",
                    }}
                  >
                    {task.title}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      color: "#475569",
                      fontSize: "14px",
                    }}
                  >
                    {task.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "10px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        marginTop: "10px",
                      }}
                    >
                      <button
                        onClick={() => {
                          handleStatusUpdate(task.id, "NEW");
                        }}
                        style={{
                          padding: "6px 10px",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "bold",
                          background:
                            task.status === "New" ? "#2563eb" : "#e5e7eb",
                          color: task.status === "New" ? "white" : "#374151",
                        }}
                      >
                        New
                      </button>

                      <button
                        onClick={() => {
                          handleStatusUpdate(task.id, "IN PROGRESS");
                        }}
                        style={{
                          padding: "6px 10px",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "bold",
                          background:
                            task.status === "IN PROGRESS"
                              ? "#f59e0b"
                              : "#e5e7eb",
                          color:
                            task.status === "IN PROGRESS" ? "white" : "#374151",
                        }}
                      >
                        In Progress
                      </button>

                      <button
                        onClick={() => {
                          handleStatusUpdate(task.id, "DONE");
                        }}
                        style={{
                          padding: "6px 10px",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "bold",
                          background:
                            task.status === "DONE" ? "#16a34a" : "#e5e7eb",
                          color: task.status === "DONE" ? "white" : "#374151",
                        }}
                      >
                        Done
                      </button>
                    </div>

                    <span
                      style={{
                        fontSize: "12px",
                        color: "#94a3b8",
                      }}
                    >
                      {task.createdAt?.split("T")[0]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <Dialog open={openEdit} onClose={handleClose}>
            <Edit task={selectedTask} />
          </Dialog>
        </div>
      )}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}
