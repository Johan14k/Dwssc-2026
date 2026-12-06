import express from "express";
import { getUsers, login, logout, register } from "./users.controller.js";

const router = express.Router();

// GET '/users/login' - Ruta para el login de usuarios
router.get("/login", login);

// GET '/users/logout' - Ruta para el logout de usuarios
router.get("/logout", logout);

// GET '/users/register' - Ruta para el registro de usuarios
router.get("/register", register);

// GET '/users' - Ruta para obtener todos los usuarios
router.get("/", getUsers);

export default router;   