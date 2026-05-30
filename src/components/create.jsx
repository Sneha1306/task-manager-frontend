import { useState } from "react";
import { Snackbar, Alert, Button } from "@mui/material";
import CircularProgress from '@mui/material/CircularProgress';

export default function Create({ closeDialog, fetchTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });
  const [loading , setLoading] = useState(false);

  function handleCreate(title, description) {
    if (!title || !description) {
      setErrorMessage("Please enter title and description");
      return;
      
    }
    setLoading(true);
    const token = localStorage.getItem("token");
    fetch("http://localhost:8081/task/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, description }),
    })
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        setSnackbar({
          open: true,
          message: "Data loaded successfully!",
          severity: "success",
        });
        fetchTasks();
        closeDialog();
        
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({ open: true, message: error.message, severity: "error" });
        setErrorMessage("Something went wrong");
      });
  }

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <div>
    
    { loading ? <CircularProgress /> :
        <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "30px",
        minWidth: "400px",
        background: "white",
        borderRadius: "12px",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          margin: 0,
          color: "#0f172a",
          textAlign: "center",
        }}
      >
        Create Task
      </h2>

      <input
        type="text"
        value={title}
        onChange={(e) => {
          if (e.target.value.length <= 25) {
            setTitle(e.target.value);
            setErrorMessage("");
          } else {
            setErrorMessage("Title cannot exceed 25 characters");
          }
        }}
        placeholder="Enter Title"
        style={{
          padding: "14px",
          borderRadius: "10px",
          border: "1px solid #d1d5db",
          fontSize: "15px",
          outline: "none",
        }}
      />

      <textarea
        value={description}
        onChange={(e) => {
          if (e.target.value.length <= 150) {
            setDescription(e.target.value);
            setErrorMessage("");
          } else {
            setErrorMessage("Description cannot exceed 150 characters");
          }
        }}
        placeholder="Enter Description"
        rows={6}
        style={{
          padding: "14px",
          borderRadius: "10px",
          border: "1px solid #d1d5db",
          fontSize: "15px",
          resize: "none",
          outline: "none",
        }}
      />

      {errorMessage && (
        <p
          style={{
            color: "red",
            margin: 0,
            fontSize: "14px",
          }}
        >
          {errorMessage}
        </p>
      )}

      <button
        onClick={() => handleCreate(title, description)}
        style={{
          padding: "14px",
          border: "none",
          borderRadius: "10px",
          background: "#2563eb",
          color: "white",
          fontSize: "16px",
          cursor: "pointer",
          fontWeight: "bold",
          transition: "0.2s",
        }}
      >
        Create Task
      </button>

      
    </div>
    }
    <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleClose}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}
