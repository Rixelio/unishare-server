import {Router} from "express" ;
import { AddNotice, CreateCourse, GetAllCourses, GetCourse } from "./Courses.controller.js";

const CourseRoutes = Router() ;

CourseRoutes.post('/create',CreateCourse);
CourseRoutes.get('/get_course/:courseId',GetCourse);
CourseRoutes.get('/get_all_courses',GetAllCourses);
CourseRoutes.post('/add_notice/:courseId',AddNotice);

export default CourseRoutes;