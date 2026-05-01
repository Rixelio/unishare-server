import express from "express";
import environment from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import routes from "./routes/routes.js";
import uploadFile from "./services/googleDriveService.js";
import multer from "multer";
import cookieParser from "cookie-parser"

environment.config();
const app = express();
const port = process.env.PORT || 5000;
connectDB();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
});

app.use(cookieParser());
app.use(
  cors(
    {
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "https://unishare.me",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }
)
);

app.use(express.json());
app.use("/api", routes);

app.get("/", (req, res) => {
  res.status(200).json({ message: 'Server is Working' });
});

app.get("/test", (req, res) => {
  res.status(200).json({ message: 'Testing the server' });
});

app.post('/uploadToDrive', upload.array('file'), async (req, res) => {
  try {
    const uploadedFiles = await Promise.all(
      req.files.map(file => uploadFile(file))
    );
    res.status(200).json({
      message: 'Files uploaded successfully',
      files: uploadedFiles, // contains both viewLink and thumbnailLink
    });
  } catch (error) {
    console.error("Error in uploadToDrive route:", error);
    res.status(500).json({ message: error.message });
  }
});



app.listen(port, () => {
  console.log(`Server started on port ${port} at ${new Date()}.`);
});
