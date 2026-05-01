import mongoose from "mongoose";

const AssignmentSchema = new mongoose.Schema({
    assignmentName: { type: String, required: true },
    assignmentNo: { type: Number, required: true },
    details : {type : String , required : false},
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    data: [{
        thumbnailLink: { type: String, required: false },
        viewLink: { type: String, required: true }
      }],
    deadline: { type: Date, required: false },
    uploader: {
        name: { type: String, required: false },
        email: { type: String, required: false },
        image: { type: String, required: false }
    },
    createdAt: { type: Date, default: Date.now }
});

const Assignment = mongoose.model("Assignment", AssignmentSchema);
export default Assignment;
