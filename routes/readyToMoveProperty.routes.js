import express from "express";
import {
    createReadyToMoveProperty,
    getAllReadyToMoveProperties,
    getReadyToMovePropertyById,
    getReadyToMovePropertyBySlug,
    updateReadyToMoveProperty,
    togglePublishReadyToMoveProperty,
    deleteReadyToMoveProperty
} from "../controllers/readyToMoveProperty.controller.js";
import { upload } from "../middleware/multer.js";

const router = express.Router();

router.post("/", upload.array("readyToMoveImages", 20), createReadyToMoveProperty);
router.get("/", getAllReadyToMoveProperties);
router.get("/slug/:slug", getReadyToMovePropertyBySlug);
router.get("/:id", getReadyToMovePropertyById);
router.put("/:id", upload.array("readyToMoveImages", 20), updateReadyToMoveProperty);
router.patch("/:id/toggle-publish", togglePublishReadyToMoveProperty);
router.delete("/:id", deleteReadyToMoveProperty);

export default router;
