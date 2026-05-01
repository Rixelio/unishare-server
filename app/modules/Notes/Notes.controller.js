import Note from "./Notes.model.js";
import Course from "../Courses/Courses.model.js";
import { RemoveContribution, SetContribution } from "../Users/Users.controller.js";


export async function GetNotes(req, res) {
    try {
        const { courseId } = req.params;

        const course = await Course.findById(courseId).populate("notes");

        if (!course) {
            return res.status(400).send({ message: "Course not found" });
        }

        res.status(200).json({ notes: course.notes });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}

export async function GetNote(req, res) {
    try {
        const { noteId } = req.params;

        const note = await Note.findById(noteId);

        if (!note) {
            return res.status(404).json({ message: "Note not found" })
        }

        res.status(200).json({ note });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function CreateNote(req, res) {
    try {
        const { title, course, details, data, uploader} = req.body;
        if (!title || !course) return res.status(500).json({ message: "Req body is missing" });

        const parsedData = typeof data === "string" ? JSON.parse(data) : data;
        const parsedUploader = typeof uploader === "string" ? JSON.parse(uploader) : uploader;

        const newNote = new Note({
            title,
            data : parsedData,
            uploader : parsedUploader ,
            course,
            details
        });

        await newNote.save();
        await Course.findByIdAndUpdate(
            course,
            {
                $push: { notes: newNote._id }
            }
        );
        await SetContribution("notes", newNote._id, parsedUploader.email);
        res.status(200).json({ message: "Note added successfully to the course.", note: newNote });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}


export async function DeleteNote(req, res) {
    try {
        const { noteId, courseId } = req.params;

        const note = await Note.findById(noteId);
        await RemoveContribution("notes",noteId ,note.uploader.email);
        const deletedNote = await Note.findByIdAndDelete(noteId);

        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        const updatedCourse = await Course.findByIdAndUpdate(
            courseId,
            { $pull: { notes: noteId } },
            { new: true }
        );

        if (!updatedCourse) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.status(200).json({ message: "Note deleted successfully", updatedCourse });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}


export async function UpdateNote(req, res) {
    try {
        const { noteId } = req.params;
        const { updateData } = req.body;

        const updatedNote = await Note.findByIdAndUpdate(
            noteId,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedNote) {
            return res.status(404).json({ error: "Note not found" });
        }

        res.json({ message: "Note updated successfully", updatedNote });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
