import express from 'express';
import cors from 'cors';
import db from './db.js';
import applicationRoutes from './routes/applicationRoutes.js';

const app= express();
const port=5000;

app.use(cors());
app.use(express.json());
app.use('/applications', applicationRoutes);

db.query("SELECT NOW()", (err, result) => {
  if (err) {
    console.log("Database Error");
    console.log(err);
  } else {
    console.log("Database Connected");
    console.log(result.rows);
  }
});

app.get('/',(req,res)=>{
    res.send("helllo")
});

app.listen(port,()=>{
  console.log(`server is running on port ${port}`)
})