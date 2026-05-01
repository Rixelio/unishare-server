import { Router } from "express";
import { CreateAssignment, DeleteAssignment, GetAssignment, GetAssignments, UpdateAssignment } from "./Assignments.controller.js";

const AssignmentRoutes = Router() ;

AssignmentRoutes.post("/create",CreateAssignment);

AssignmentRoutes.get("/get_assignments/:courseId",GetAssignments);

AssignmentRoutes.get("/get_assignment/:assignmentId",GetAssignment);

AssignmentRoutes.get("/update_assignment/:assignmentId",UpdateAssignment);

AssignmentRoutes.delete("/delete/:courseId/:assignmentId",DeleteAssignment);

export default AssignmentRoutes ;  