import { ReadyToMoveProperty } from "../models/index.js";

const buildImageEntry = (file) => ({
    filename: file.filename,
    path: `/uploads/ready-to-move-in/${file.filename}`,
    originalName: file.originalname
});

const parseJsonOrCsvArray = (value) => {
    if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
    if (typeof value === "string") {
        const trimmed = value.trim();
        if (!trimmed) return [];
        try {
            const parsed = JSON.parse(trimmed);
            if (Array.isArray(parsed)) return parsed.map((v) => String(v).trim()).filter(Boolean);
        } catch {
            // fallback to comma-separated
        }
        return trimmed.split(",").map((s) => s.trim()).filter(Boolean);
    }
    return [];
};

const parseBoolean = (value, defaultVal = false) => {
    if (typeof value === "boolean") return value;
    if (typeof value === "string") {
        if (value.toLowerCase() === "true") return true;
        if (value.toLowerCase() === "false") return false;
    }
    return defaultVal;
};

const parseNullableFloat = (value) => {
    if (value === undefined || value === null || value === "") return null;
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
};

const generateUniqueSlug = async (baseText, excludeId = null) => {
    const base = (baseText || "ready-to-move-property")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "") || "ready-to-move-property";

    let candidate = base;
    let counter = 1;
    while (true) {
        const existing = await ReadyToMoveProperty.findOne({ where: { slug: candidate } });
        if (!existing || (excludeId && existing.id === Number(excludeId))) {
            return candidate;
        }
        candidate = `${base}-${counter}`;
        counter += 1;
    }
};

// Create Ready to Move In property
export const createReadyToMoveProperty = async (req, res) => {
    try {
        const data = { ...req.body };

        if (!data.listingId || !String(data.listingId).trim()) {
            data.listingId = `RTM-${Date.now().toString().slice(-6)}`;
        }

        data.slug = await generateUniqueSlug(data.slug || `${data.title || ""} ${data.location || ""}`);
        data.priceOnRequest = parseBoolean(data.priceOnRequest, false);
        data.isPublished = parseBoolean(data.isPublished, true);
        data.price = data.priceOnRequest ? null : parseNullableFloat(data.price);
        data.carpetArea = parseNullableFloat(data.carpetArea);
        data.builtUpArea = parseNullableFloat(data.builtUpArea);
        data.amenities = parseJsonOrCsvArray(data.amenities);
        data.nearbyFacilities = parseJsonOrCsvArray(data.nearbyFacilities);

        let finalImages = [];
        if (data.images) {
            if (typeof data.images === "string") {
                try {
                    const parsed = JSON.parse(data.images);
                    if (Array.isArray(parsed)) finalImages = parsed;
                } catch {
                    finalImages = data.images.split(",").map((s) => s.trim()).filter(Boolean);
                }
            } else if (Array.isArray(data.images)) {
                finalImages = data.images;
            }
        }

        if (req.files && req.files.length > 0) {
            finalImages = [...finalImages, ...req.files.map(buildImageEntry)];
        }
        data.images = finalImages;

        const property = await ReadyToMoveProperty.create(data);
        res.status(201).json(property);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all Ready to Move In properties (supports ?published=true for website)
export const getAllReadyToMoveProperties = async (req, res) => {
    try {
        const where = {};
        if (req.query.published === "true") {
            where.isPublished = true;
        }
        const properties = await ReadyToMoveProperty.findAll({
            where,
            order: [["createdAt", "DESC"]]
        });
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get by ID
export const getReadyToMovePropertyById = async (req, res) => {
    try {
        const property = await ReadyToMoveProperty.findByPk(req.params.id);
        if (!property) return res.status(404).json({ message: "Property not found" });
        res.json(property);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get by Slug
export const getReadyToMovePropertyBySlug = async (req, res) => {
    try {
        const property = await ReadyToMoveProperty.findOne({ where: { slug: req.params.slug } });
        if (!property) return res.status(404).json({ message: "Property not found" });
        res.json(property);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Ready to Move In property
export const updateReadyToMoveProperty = async (req, res) => {
    try {
        const property = await ReadyToMoveProperty.findByPk(req.params.id);
        if (!property) return res.status(404).json({ message: "Property not found" });

        const data = { ...req.body };

        if (data.slug !== undefined || data.title !== undefined) {
            const nextSlugBase = data.slug && String(data.slug).trim()
                ? data.slug
                : `${data.title || property.title} ${data.location || property.location || ""}`;
            data.slug = await generateUniqueSlug(nextSlugBase, property.id);
        }

        if (data.priceOnRequest !== undefined) {
            data.priceOnRequest = parseBoolean(data.priceOnRequest, property.priceOnRequest);
        }
        if (data.isPublished !== undefined) {
            data.isPublished = parseBoolean(data.isPublished, property.isPublished);
        }
        if (data.price !== undefined) {
            data.price = data.priceOnRequest ? null : parseNullableFloat(data.price);
        } else if (data.priceOnRequest === true) {
            data.price = null;
        }
        if (data.carpetArea !== undefined) {
            data.carpetArea = parseNullableFloat(data.carpetArea);
        }
        if (data.builtUpArea !== undefined) {
            data.builtUpArea = parseNullableFloat(data.builtUpArea);
        }
        if (data.amenities !== undefined) {
            data.amenities = parseJsonOrCsvArray(data.amenities);
        }
        if (data.nearbyFacilities !== undefined) {
            data.nearbyFacilities = parseJsonOrCsvArray(data.nearbyFacilities);
        }

        let currentImages = property.images || [];
        if (data.images !== undefined) {
            if (typeof data.images === "string") {
                try {
                    const parsed = JSON.parse(data.images);
                    currentImages = Array.isArray(parsed) ? parsed : [];
                } catch {
                    currentImages = data.images.split(",").map((s) => s.trim()).filter(Boolean);
                }
            } else if (Array.isArray(data.images)) {
                currentImages = data.images;
            }
        }

        if (req.files && req.files.length > 0) {
            currentImages = [...currentImages, ...req.files.map(buildImageEntry)];
        }
        data.images = currentImages;

        await property.update(data);
        res.json(property);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Toggle publish status
export const togglePublishReadyToMoveProperty = async (req, res) => {
    try {
        const property = await ReadyToMoveProperty.findByPk(req.params.id);
        if (!property) return res.status(404).json({ message: "Property not found" });

        await property.update({ isPublished: !property.isPublished });
        res.json(property);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Ready to Move In property
export const deleteReadyToMoveProperty = async (req, res) => {
    try {
        const property = await ReadyToMoveProperty.findByPk(req.params.id);
        if (!property) return res.status(404).json({ message: "Property not found" });
        await property.destroy();
        res.json({ message: "Property deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
