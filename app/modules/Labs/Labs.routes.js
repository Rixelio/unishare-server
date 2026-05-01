import { Router } from "express";
import { CreateLab, DeleteLab, GetLab, GetLabs, UpdateLab } from "./Labs.controller.js";

const LabRoutes = Router();

LabRoutes.post("/create", CreateLab);

LabRoutes.get("/get_labs/:courseId", GetLabs);

LabRoutes.get("/get_lab/:labId", GetLab);

LabRoutes.put("/update_lab/:labId", UpdateLab);

LabRoutes.delete("/delete/:courseId/:labId", DeleteLab);

export default LabRoutes;
