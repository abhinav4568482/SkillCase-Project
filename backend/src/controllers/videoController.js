const { validationResult } = require('express-validator');
const asyncHandler = require('../utils/asyncHandler');
const videoService = require('../services/videoService');

const createVideo = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const userId = req.user && (req.user.sub || req.user.id);
  const { title, description, category, file_path } = req.body;

  const video = await videoService.createVideo({
    userId,
    title,
    description,
    category,
    file_path
  });

  res.status(201).json({ video });
});

const getAllVideos = asyncHandler(async (req, res) => {
  const videos = await videoService.getAllVideos();
  res.json({ videos });
});

const getVideoById = asyncHandler(async (req, res) => {
  const video = await videoService.getVideoById(req.params.id);
  if (!video) {
    return res.status(404).json({ error: 'Video not found' });
  }
  res.json({ video });
});

module.exports = { createVideo, getAllVideos, getVideoById };
