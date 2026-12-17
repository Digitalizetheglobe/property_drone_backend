import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Import routes
import contactRoutes from "./routes/contact.routes.js";
import projectRoutes from "./routes/project.routes.js";
import blogRoutes from "./routes/blog.routes.js";
import propertyRoutes from "./routes/property.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import careerRoutes from "./routes/career.routes.js";
import applicationRoutes from "./routes/application.routes.js";
import youtubeRoutes from "./routes/youtube.routes.js";
import realEstateRoutes from "./routes/realestate.routes.js";
import realEstateBasicRoutes from './routes/realEstateBasic.routes.js';
import cookieConsentRoutes from './routes/cookieconsent.routes.js';
// NEW: Import comparison, saved, award, testimonial routes
import propertyComparisonRoutes from './routes/propertyComparison.routes.js';
import savedPropertyRoutes from './routes/savedProperty.routes.js';
import awardRoutes from './routes/award.routes.js';
import testimonialRoutes from './routes/testimonial.routes.js';
import reelRoutes from './routes/reel.routes.js';

import webuserRoutes from './routes/webuser.routes.js';
import newsRoutes from './routes/news.routes.js';
import userPropertyRoutes from './routes/userProperty.routes.js';
import expertRoutes from './routes/expert.routes.js';
import plotRoutes from './routes/plot.routes.js';
import commercialPropertyRoutes from './routes/commercialProperty.routes.js';
import leadSourceRoutes from './routes/leadSource.routes.js';
import galleryRoutes from './routes/gallery.routes.js';
import readyToMovePropertyRoutes from './routes/readyToMoveProperty.routes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Static file serving for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Fallback: older plot uploads were stored in uploads/others but the DB
// references them as /uploads/properties/* - serve them from there on miss
app.use('/uploads/properties', express.static(path.join(__dirname, 'uploads/others')));

// Create necessary upload directories if they don't exist
import fs from 'fs';
const uploadDirs = ['uploads/careers', 'uploads/applications'];
uploadDirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dirPath}`);
  }
});

// Routes
app.use("/contacts", contactRoutes);
app.use("/projects", projectRoutes);
app.use("/blogs", blogRoutes);
app.use("/properties", propertyRoutes);
app.use("/admin", adminRoutes);
app.use("/careers", careerRoutes);
app.use("/applications", applicationRoutes);
app.use("/youtube-videos", youtubeRoutes);
app.use("/real-estate", realEstateRoutes);
app.use('/uploads', express.static(path.join(process.cwd(), 'public/uploads')));
app.use('/api/real-estate-basics', realEstateBasicRoutes);
app.use("/api/cookie-consent", cookieConsentRoutes);
// NEW: Mount routes
app.use('/api/property-comparisons', propertyComparisonRoutes);
app.use('/api/saved-properties', savedPropertyRoutes);
app.use('/api/awards', awardRoutes);
app.use('/api/webusers', webuserRoutes);

app.use('/api/testimonials', testimonialRoutes);
app.use('/api/reels', reelRoutes);
app.use('/news', newsRoutes);
app.use('/api/user-properties', userPropertyRoutes);
app.use('/api/experts', expertRoutes);
app.use('/api/plots', plotRoutes);
app.use('/api/lead-sources', leadSourceRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/ready-to-move-in', readyToMovePropertyRoutes);
console.log("Commercial Routes loaded:", commercialPropertyRoutes);

app.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next();
});

app.use('/api/commercial-properties', commercialPropertyRoutes);

app.get("/", (req, res) => {
  console.log("Health check hit");
  res.send("API is running...");
});

import sequelizeInstance from './config/database.js';

const PORT = process.env.PORT || 9000;

sequelizeInstance.sync({ alter: true })
  .then(() => {
    console.log("Database tables from config/database.js synced!");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Error syncing database:", err);
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  });
