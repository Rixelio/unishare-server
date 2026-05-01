import Course from "./Courses.model.js";

export async function CreateCourse(req, res) {
    try {
        const { courseName, semester, courseCode, faculty, section } = req.body;

        if (!courseName || !semester || !faculty || !section) {
            return res.status(400).json({ error: "Missing required fields" });
        }
        const newCourse = new Course({ courseName, semester, courseCode, faculty, section });
        await newCourse.save();
        res.json({ message: "Course created successfully", course: newCourse });

    } catch (err) {
        console.error("Error saving course:", err);
        res.status(500).send({ error: err.message });
    }
}

export async function GetCourse(req, res) {
    try {
        const { courseId } = req.params;
        const course = await Course.findById(courseId).sort({ "notices.date": -1 });

        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }
        res.json({ course });
    } catch (err) {
        res.status(500).send({ error: err.message })
    }
}

export async function GetAllCourses(req, res) {
    try {
        const courses = await Course.find();
        res.json({ courses })
    } catch (err) {
        res.status(500).send({ error: err.message })
    }
}

export async function AddNotice(req, res) {
    try {
        const { courseId } = req.params;
        const { email, notice } = req.body;

        if (!email || !notice) {
            return res.status(400).json({ error: "Email and notice are required" });
        }

        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }

        course.notices.push({ email, notice });
        await course.save();

        res.json({ message: "Notice added successfully", course });
    } catch (err){
        res.status(500).json({ error: err.message });
    }
    
}