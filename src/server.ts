import express, { NextFunction, Request, Response } from "express";
import config from "./config";
import initDB, { pool } from "./config/db";
import logger from "./middleware/logger";
import { userRoute } from "./modules/user/user.routes";
import { todoRoutes } from "./modules/todo/todos.route";
import { authRoutes } from "./modules/auth/auth.routes";



const app = express();
const port = config.port;
// parser
app.use(express.json());
// app.use(express.urlencoded());

// initializing DB
initDB();

// logger middleware


app.get("/", (req: Request, res: Response) => {
  res.send("Hello Next Level Developers!");
});

//users CRUD
app.use("/users",userRoute)



// todos crud


app.use("/todos",todoRoutes)

// auth routes 

app.use("/auth",authRoutes)

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
