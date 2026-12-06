import express from "express";
import { showDashboard, showCreateForm } from "./projects.controller.js";

const router = express.Router();

// GET '/projects' - Muestra el Dashboard de proyectos
router.get("/", showDashboard);

// GET '/projects/create' - Muestra el formulario para crear un nuevo proyecto
router.get("/create", showCreateForm);

export default router;