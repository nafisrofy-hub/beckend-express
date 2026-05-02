import {Router} from "express";
import {getUser, createUser} from "../controller/userControlier";

const router = Router();

router.get("/users", getUser);
router.post("/users", createUser);

export default router;