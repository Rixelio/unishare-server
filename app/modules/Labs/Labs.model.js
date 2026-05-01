import mongoose from "mongoose";

const LabSchema = new mongoose.Schema({
    labName: { type: String, required: true },
    labNo: { type: Number, required: true },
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

const Lab = mongoose.model("Lab", LabSchema);
export default Lab;
