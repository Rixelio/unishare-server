import { Router } from "express";
import { CreateNote, DeleteNote, GetNote, GetNotes, UpdateNote } from "./Notes.controller.js";

const NoteRoutes = Router();

NoteRoutes.post("/create", CreateNote);

NoteRoutes.get("/get_notes/:courseId", GetNotes);

NoteRoutes.get("/get_note/:noteId", GetNote);

NoteRoutes.put("/update_note/:noteId", UpdateNote);

NoteRoutes.delete("/delete/:courseId/:noteId", DeleteNote);

export default NoteRoutes;
