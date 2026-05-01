import mongoose from "mongoose";

const NoteSchema = new mongoose.Schema({
    title: { type: String, required: true },
    details : {type : String , required : false},
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    data: [{
        thumbnailLink: { type: String, required: false },
        viewLink: { type: String, required: true }
      }],
    uploader: {
        name: { type: String, required: false },
        email: { type: String, required: false },
        image: { type: String, required: false }
    },
    createdAt: { type: Date, default: Date.now }
}); 

const Note = mongoose.model("Note", NoteSchema);
export default Note;
