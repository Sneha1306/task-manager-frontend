import { useState } from "react";
import { Snackbar, Alert, Button } from "@mui/material";
import CircularProgress from '@mui/material/CircularProgress';

export default function Edit({task}){
    const [ title , setTitle ] = useState(task.title)
    const [ description , setDescription ] = useState(task.description)
    const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });
  const [loading , setLoading] = useState(false);

   const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar({ ...snackbar, open: false });
  };

    function handleEdit(id , title,description){
         setLoading(true);
        const token = localStorage.getItem("token");

    fetch(`http://localhost:8081/task/edit/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({title , description}),
    })
      .then((res) => res.json())
      .then((data) => {
       setLoading(false);
        setSnackbar({
          open: true,
          message: "Task updated successfully!",
          severity: "success",
        });
      })
      .catch(() => {
        setLoading(false);
        setSnackbar({ open: true, message: error.message, severity: "error" });
        console.log("Something went wrong");
      });
    }
    
    return(
       <div>
        {loading ?  <div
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
        Edit Task
      </h2>
        <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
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
        onChange={(e) => setDescription(e.target.value)}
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

      <button
        onClick={() => handleEdit(task.id , title, description)}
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
       Edit Task
      </button>
    
      </div> : <CircularProgress />}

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
    )
}