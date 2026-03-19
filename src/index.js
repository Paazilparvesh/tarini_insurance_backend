import express from "express";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import router from "./routes/api.js";
const app = express();
const Port = process.env.PORT;

app.use(express.json())
app.use("/api",router)



app.listen(Port,async() => {
  console.log(`Server Started ${Port}`);
  await connectDB()
});
