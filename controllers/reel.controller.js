import Reel from '../models/reel.model.js';
import fs from 'fs';
import path from 'path';

const getAll = async (req, res) => {
  try {
    const items = await Reel.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getOne = async (req, res) => {
  try {
    const item = await Reel.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const create = async (req, res) => {
  try {
    let video = null;
    if (req.files && req.files.length > 0) {
      const file = req.files[0];
      video = {
        filename: file.filename,
        path: `/uploads/reels/${file.filename}`,
        originalName: file.originalname,
        fieldName: file.fieldname
      };
    } else if (!req.body.instagramLink) {
      return res.status(400).json({ error: 'Video file or Instagram link is required' });
    }

    const itemData = {
      ...req.body,
      isActive: req.body.isActive === 'true' || req.body.isActive === true,
      instagramLink: req.body.instagramLink || null,
      video,
      likes: parseInt(req.body.likes) || 0,
      comments: parseInt(req.body.comments) || 0,
      views: parseInt(req.body.views) || 0,
    };

    const item = await Reel.create(itemData);
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const update = async (req, res) => {
  try {
    let updateData = {
      ...req.body,
      isActive: req.body.isActive === 'true' || req.body.isActive === true,
      instagramLink: req.body.instagramLink || null,
      likes: parseInt(req.body.likes) || 0,
      comments: parseInt(req.body.comments) || 0,
      views: parseInt(req.body.views) || 0,
    };

    if (req.files && req.files.length > 0) {
      const file = req.files[0];
      updateData.video = {
        filename: file.filename,
        path: `/uploads/reels/${file.filename}`,
        originalName: file.originalname,
        fieldName: file.fieldname
      };
      
      // Optionally delete old video here if needed
    }

    const [updated] = await Reel.update(updateData, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    
    const item = await Reel.findByPk(req.params.id);
    res.json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const item = await Reel.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    
    // Attempt to delete video file
    if (item.video && item.video.path) {
      const filePath = path.join(process.cwd(), item.video.path);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    
    await Reel.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default { getAll, getOne, create, update, remove };
