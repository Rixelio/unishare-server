import { Router } from "express";
import CourseRoutes from "../app/modules/Courses/Courses.routes.js";
import AssignmentRoutes from "../app/modules/Assignments/Assignments.routes.js";
import LabRoutes from "../app/modules/Labs/Labs.routes.js";
import NoteRoutes from "../app/modules/Notes/Notes.routes.js";
import UserRoutes from "../app/modules/Users/Users.routes.js";

const routes = Router();
routes.use("/courses",CourseRoutes);
routes.use("/assignments",AssignmentRoutes);
routes.use("/labs",LabRoutes);
routes.use("/notes",NoteRoutes);
routes.use("/users",UserRoutes);

export default routes; 
