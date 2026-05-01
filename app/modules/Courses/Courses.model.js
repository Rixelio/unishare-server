import mongoose from "mongoose";
const {Schema , model}  = mongoose ;

const CourseSchema = new Schema({
    courseName : {type : String , required : true},
    section : {type : String , required : true },
    semester: { type: Number, required: true },
    courseCode : {type : String , required : false ,  default: "Not provided"},
    faculty : {type : String , required : true },
    assignments : [{type : Schema.Types.ObjectId ,ref:"Assignment"}],
    labs : [{type : Schema.Types.ObjectId ,ref:"Lab"}],
    notes : [{type : Schema.Types.ObjectId ,ref:"Note"}],
    notices : [{
        email : {type : String , required : false },
        notice : {type : String , required : false},
        date: { type: Date, default: Date.now }
    }]
})

// Add section and notices 

const Course = model("Course", CourseSchema);
export default Course;