import { Router } from "express";
import { CreateUser, GenerateToken ,GetUser,LogOut} from "./Users.controller.js";

const UserRoutes = Router();

UserRoutes.post("/create", CreateUser);
UserRoutes.post("/generate_token", GenerateToken);
UserRoutes.post("/log_out" , LogOut);
UserRoutes.get("/get_user/:email", GetUser);

export default UserRoutes;