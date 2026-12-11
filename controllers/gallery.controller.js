import { Gallery } from "../models/index.js";

const buildImageEntry = (file) => ({
    filename: file.filename,
    path: `/uploads/gallery/${file.filename}`,
    originalName: file.originalname
});

// Create a gallery item with multiple images
export const createGallery = async (req, res) => {
    try {
        const data = { ...req.body };

        if (typeof data.images === 'string') {
            try { data.images = JSON.parse(data.images); } catch (e) { }
        }

        let finalImages = Array.isArray(data.images) ? data.images : [];

        if (req.files && req.files.length > 0) {
            finalImages = [...finalImages, ...req.files.map(buildImageEntry)];
        }

        data.images = finalImages;

        const gallery = await Gallery.create(data);
        res.status(201).json(gallery);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all gallery items
export const getAllGalleries = async (req, res) => {
    try {
        const galleries = await Gallery.findAll({ order: [['createdAt', 'DESC']] });
        res.json(galleries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a single gallery item by ID
export const getGalleryById = async (req, res) => {
    try {
        const gallery = await Gallery.findByPk(req.params.id);
        if (!gallery) return res.status(404).json({ message: "Gallery not found" });
        res.json(gallery);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a gallery item (append new images, keep existing unless replaced)
export const updateGallery = async (req, res) => {
    try {
        const gallery = await Gallery.findByPk(req.params.id);
        if (!gallery) return res.status(404).json({ message: "Gallery not found" });

        const data = { ...req.body };

        if (typeof data.images === 'string') {
            try { data.images = JSON.parse(data.images); } catch (e) { }
        }

        // If images explicitly provided, use them; otherwise keep current
        if (data.images !== undefined) {
            if (!Array.isArray(data.images)) data.images = [];
        } else {
            data.images = gallery.images || [];
        }

        if (req.files && req.files.length > 0) {
            data.images = [...(data.images || []), ...req.files.map(buildImageEntry)];
        }

        await gallery.update(data);
        res.json(gallery);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete a gallery item
export const deleteGallery = async (req, res) => {
    try {
        const gallery = await Gallery.findByPk(req.params.id);
        if (!gallery) return res.status(404).json({ message: "Gallery not found" });
        await gallery.destroy();
        res.json({ message: "Gallery deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
