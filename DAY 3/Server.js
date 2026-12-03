import express from 'express';
import helmet from "helmet";
import dotenv from "dotenv";
import mongoose from "mongoose";
import collegeRoutes from "./Collegeroutes.js";

dotenv.config();

mongoose.connect(process.env.mongouri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const app = express()
app.use(helmet());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl} - From: ${req.get('origin') || req.get('referer') || 'Direct'}`);
  next();
});

const port = 5000

app.get('/about', (req, res) => {
  res.send('This is about');
});
app.get('/students', (req, res) => {
  res.send('students is studying');
});
app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.use('/college', collegeRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
const middleware = (req, res, next) => {
  console.log("Request URL:", req.url);
  console.log("URL:",req.orginalUrl)
 next();
}
app.use(middleware);