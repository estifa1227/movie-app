import express from "express";

import dotenv from "dotenv";
import { dbConnection } from "./utils/dbconnection.js";
import router from "./router/index.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

import { loginCheckMiddleWare } from "./middleware.js";

dotenv.config();
await dbConnection();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
  res.send("Hello World");
});
app.use(router);









app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});