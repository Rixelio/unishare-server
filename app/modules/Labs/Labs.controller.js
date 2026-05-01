import Lab from "./Labs.model.js";
import Course from "../Courses/Courses.model.js";
import { RemoveContribution, SetContribution } from "../Users/Users.controller.js";

export async function GetLabs(req, res) {
    try {
        const { courseId } = req.params;

        const course = await Course.findById(courseId).populate("labs");

        if (!course) {
            return res.status(400).send({ message: "Course not found" });
        }

        res.status(200).json({ labs: course.labs });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}

export async function GetLab(req, res) {
    try {
        const { labId } = req.params;

        const lab = await Lab.findById(labId);

        if (!lab) {
            return res.status(404).json({ message: "Lab not found" });
        }

        res.status(200).json({ lab });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function CreateLab(req, res) {
    try {
        const { labName, labNo, deadline, course, data , uploader, details } = req.body;

        // const data = JSON.parse(req.body.data) ;
        // const uploader = JSON.parse(req.body.uploader);
        const parsedData = typeof data === "string" ? JSON.parse(data) : data;
        const parsedUploader = typeof uploader === "string" ? JSON.parse(uploader) : uploader;

        const newLab = new Lab({
            labName,
            labNo,
            data : parsedData,
            deadline,
            uploader : parsedUploader,
            course,
            details
        });
        await newLab.save();
        await Course.findByIdAndUpdate(
            course,
            {
                $push: { labs: newLab._id }
            }
        );
        await SetContribution("labs", newLab._id, parsedUploader.email);
        res.status(200).json({ message: "Lab added successfully to the course.", lab: newLab });

    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}

export async function DeleteLab(req, res) {
    try {
        const { labId, courseId } = req.params;

        const lab = await Lab.findById(labId);
        await RemoveContribution("labs",labId,lab.uploader.email);
        
        const deletedLab = await Lab.findByIdAndDelete(labId);

        if (!deletedLab) {
            return res.status(404).json({ message: "Lab not found" });
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            courseId,
            { $pull: { labs: labId } },
            { new: true }
        );

        if (!updatedCourse) {
            return res.status(404).json({ message: "Course not found" });
        }

        res.status(200).json({ message: "Lab deleted successfully", updatedCourse });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}

export async function UpdateLab(req, res) {
    try {
        const { labId } = req.params;
        const { updateData } = req.body;

        const updatedLab = await Lab.findByIdAndUpdate(
            labId,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedLab) {
            return res.status(404).json({ error: "Lab not found" });
        }
        res.json({ message: "Lab updated successfully", updatedLab });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
