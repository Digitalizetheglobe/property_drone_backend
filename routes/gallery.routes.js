import express from "express";
import {
    createGallery,
    getAllGalleries,
    getGalleryById,
    updateGallery,
    deleteGallery,
} from "../controllers/gallery.controller.js";
import { upload } from "../middleware/multer.js";

const router = express.Router();

router.post("/", upload.array("galleryImages", 20), createGallery);
router.get("/", getAllGalleries);
router.get("/:id", getGalleryById);
router.put("/:id", upload.array("galleryImages", 20), updateGallery);
router.delete("/:id", deleteGallery);

export default router;
