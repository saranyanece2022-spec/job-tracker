import React from "react";
import { useState,useEffect } from "react";
import "./App.css";

function App() {
  const [companyName, setCompanyName] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [applications, setApplications] = useState([]);
  const [editId, setEditId] = useState(null);

 useEffect(() => {
    fetch("https://job-tracker-67xe.onrender.com/applications")
      .then((response) => response.json())
      .then((data) => {
        setApplications(data);
      });
  }, []);

function handleEdit(app) {
  setCompanyName(app.company_name);
  setJobRole(app.job_role);
  setStatus(app.status);
  setEditId(app.id);
}

  async function handleAddApplication() {
  const newApplication = {
    companyName,
    jobRole,
    status,
  };
 

  const response = await fetch(
    "https://job-tracker-67xe.onrender.com/applications",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newApplication),
    }
  );

  const data = await response.text();

  console.log(data);

  const response2 = await fetch(
  "https://job-tracker-67xe.onrender.com/applications"
);

const updatedApplications =
  await response2.json();

setApplications(updatedApplications);
  setCompanyName("");
  setJobRole("");
  setStatus("Applied");
}
 
  async function handleUpdateApplication() {
  const updatedApplication = {
    companyName,
    jobRole,
    status,
  };

  const response = await fetch(
    `https://job-tracker-67xe.onrender.com/applications/${editId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedApplication),
    }
  );

  const data = await response.text();
  console.log(data);

  const response2 = await fetch(
    "https://job-tracker-67xe.onrender.com/applications"
  );

  const updatedApplications =
    await response2.json();

  setApplications(updatedApplications);
  setCompanyName("");   
  setJobRole("");
  setStatus("Applied");
  setEditId(null);
}
  


  async function handleDelete(id) {
  await fetch(`https://job-tracker-67xe.onrender.com/applications/${id}`, {
    method: "DELETE",
  });



  setApplications(
    applications.filter((app) => app.id !== id)
  );
}

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>

      <input
        type="text"
        placeholder="Company Name"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Job Role"
        value={jobRole}
        onChange={(e) => setJobRole(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Applied</option>
        <option>Interview</option>
        <option>Rejected</option>
        <option>Selected</option>
      </select>

      <button 
           className="add-btn"
           onClick={
              editId
              ? handleUpdateApplication
              : handleAddApplication
            }
>
          {editId ? "Update Application" : "Add Application"}
     </button>

      <p>Total Applications: {applications.length}</p>

        
        {applications.map((app, index) => (
     <div key={index} className="application-card">
     <h3>{app.company_name}</h3>
     <p>{app.job_role}</p>
    
    <p>
  Status:
  <span className={`status-badge ${app.status}`}>
    {app.status}
  </span>
</p>

    
    <select defaultValue={app.status}>
      <option>Applied</option>
      <option>Interview</option>
      <option>Rejected</option>
      <option>Selected</option>
    </select>

    <button onClick={() => handleEdit(app)} className="edit-btn">
      Edit
    </button>

    <button     className="delete-btn" onClick={() => handleDelete(app.id)}>
      Delete
    </button>

   
  </div>
      ))}
    </div>
  );
}

export default App;