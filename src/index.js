import express from "express";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import router from "./routes/api.js";
const app = express();
const Port = process.env.PORT;

//Db la iruka bigInt values la string iku convert pnurom so that json la easy ah varom becoz json can't parse bigInt
BigInt.prototype.toJSON = function () {
  return this.toString();
};

app.use(express.json());
app.use("/api", router);

app.listen(Port, async () => {
  console.log(`Server Started ${Port}`);
  await connectDB();
});
