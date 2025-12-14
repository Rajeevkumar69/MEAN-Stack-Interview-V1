import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import mongoose from "mongoose";
import apiRoute from "./routes/api.route.js";
import swaggerDocs from "./swagger.js";

dotenv.config();

const app = express();
const arg = process.argv;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());

const dataBase = process.env.MONGO_URL;

try {
  await mongoose.connect(dataBase);
  console.log("Database connected");
} catch (err) {
  console.error("Database connection failed:", err.message);
  process.exit(1);
}

app.get("/", (req, res) => {
  res.send("Hello World!");
});


app.use("/api", apiRoute);


swaggerDocs(app);


app.listen(arg[2], () => {
  console.log(`Server running on port ${arg[2]}`);
});
