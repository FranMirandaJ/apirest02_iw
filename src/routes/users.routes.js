import {Router} from 'express';
import * as controller from '../controllers/users.controller.js';

const router = Router();

router.get("/", controller.getAllUsers);
router.post("/", controller.addUser);
router.get("/:id", controller.getUserById);
router.put("/:id", controller.updateUser);

export default router;