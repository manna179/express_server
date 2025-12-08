import { Router } from "express";
import { todoControllers } from "./todos.controller";


const router = Router();

router.post("/", todoControllers.createTodo);

router.get("/", todoControllers.getTodos);

router.get("/:id", todoControllers.getSingleTodo);

router.put("/:id", todoControllers.updateTodo);

router.delete("/:id", todoControllers.deleteTodo);

export const todoRoutes = router;