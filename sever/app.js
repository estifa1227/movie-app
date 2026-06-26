import express from "express";

import dotenv from "dotenv";
import router from "./router/index.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(router);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});