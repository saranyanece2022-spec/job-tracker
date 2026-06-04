import db from "../db.js";

export function getApplications(req, res) {
  db.query("SELECT * FROM applications", (err, result) => {
    if (err) {
      console.log(err);
      res.send("Database Error");
    } else {
      res.json(result.rows);
    }
  });
}

export function addApplication(req, res) {
  const { companyName, jobRole, status } = req.body;

  db.query(
    "INSERT INTO applications (company_name, job_role, status) VALUES ($1, $2, $3)",
    [companyName, jobRole, status],
    (err, result) => {
      if (err) {
        console.log(err);
        res.send("Database Error");
      } else {
        res.send("Application Added");
      }
    }
  );
}


export function updateApplication(req, res) {
  const { id } = req.params;
  const { companyName, jobRole, status } = req.body;

db.query(
  "UPDATE applications SET company_name = $1, job_role = $2, status = $3 WHERE id = $4",
  [companyName, jobRole, status, id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.send("Database Error");
      } else {
        res.send("Application Updated");
      }
    }
  );
}

export function deleteApplication(req, res) {
  const { id } = req.params;

  db.query(
    "DELETE FROM applications WHERE id = $1",
    [id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.send("Database Error");
      } else {
        res.send("Application Deleted");
      }
    }
  );
}