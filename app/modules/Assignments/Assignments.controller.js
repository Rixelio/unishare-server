import Course from "../Courses/Courses.model.js";
import { RemoveContribution, SetContribution } from "../Users/Users.controller.js";
import Assignment from "./Assignments.model.js";



export async function GetAssignments(req,res) {
    try{
        const {courseId} = req.params ;
        
        const course = await Course.findById(courseId).populate("assignments");

        if(!course){
            return res.status(400).send({message:""})
        }

        res.status(200).json({assignments : course.assignments});
    } catch(err){
        res.status(500).send({error:err.message});
    }
}


export async function CreateAssignment(req, res) {
    try {
        const {
            assignmentName, assignmentNo, deadline, course, data , uploader, details
        } = req.body;
        // const data = JSON.parse(req.body.data);
        // const uploader = JSON.parse(req.body.uploader);

        const parsedData = typeof data === "string" ? JSON.parse(data) : data;
        const parsedUploader = typeof uploader === "string" ? JSON.parse(uploader) : uploader;

        const newAssignment = new Assignment({
            assignmentName, assignmentNo, data : parsedData , deadline, uploader : parsedUploader, course ,details
        })
        await newAssignment.save();
        await Course.findByIdAndUpdate(
            course,
            {
                $push: { assignments: newAssignment._id }
            }
        )
        await SetContribution("assignments", newAssignment._id,parsedUploader.email );
        res.status(200).json({ message: "Assignment added successfully to the course.", assignment: newAssignment });

    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}

export async function DeleteAssignment(req, res) {
    try {156
        const { assignmentId, courseId } = req.params;

        const assignment = await Assignment.findById(assignmentId);
        await RemoveContribution("assignment",assignmentId,assignment.uploader.email);
        const deletedAssignment = await Assignment.findByIdAndDelete(assignmentId);

        if (!deletedAssignment) {
            return res.status(404).json({ message: "Assignment not found" });
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            courseId,
            { $pull: { assignments: assignmentId } },
            { new: true }
        );

        if (!updatedCourse) {
            return res.status(404).json({ message: "Course not found" });
        }

        res.status(200).json({ message: "Assignment deleted successfully", updatedCourse });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}


export async function GetAssignment(req,res) {
    try {
        const {assignmentId} = req.params ;
        const assignment = await Assignment.findById(assignmentId);
        if(!assignment){
            return res.status(404).json({error:"Assignment not found"});
        }
        res.status(200).json({assignment});
    } catch (err){
        res.status(500).json({error:err.message});
    }
}

export async function UpdateAssignment(req,res) {
    try {
        const { assignmentId } = req.params ;
        const {updateData} = req.body ;

        const updatedAssignment = await Assignment.findByIdAndUpdate(
            assignmentId,
            updateData,
            { new: true, runValidators: true })

        if (!updatedAssignment) {
            return res.status(404).json({ error: "Assignment not found" });
        }
        res.json({ message: "Assignment updated successfully", updatedAssignment });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
}