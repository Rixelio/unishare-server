import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    photo: { type: String, default : null },
    section: { type: String, default: null },
    batch: { type: Number, default: null },
    department: { type: String, default: null },
    role: {
        type: String,
        default: "student",
        enum: ["cr", "developer", "student"]
    },
    contribution: {
        type: {
            assignments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Assignment" }],
            notes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Note" }],
            labs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Lab" }]
        },
        default: () => ({ assignments: [], notes: [], labs: [] }) ,
        _id: false
    },
}, { timestamps: true });

const User = mongoose.model("User", UserSchema);
export default User;