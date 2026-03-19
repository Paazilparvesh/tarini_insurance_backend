import express from "express";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import router from "./routes/api.js";

const app = express();
const port = Number(process.env.PORT) || 4000;

app.use(express.json());
app.use("/api", router);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server Started ${port}`);
    });
  } catch (error) {
    console.error("Server startup failed", error);
    process.exit(1);
  }
};

startServer();
