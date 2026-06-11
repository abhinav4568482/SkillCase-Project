const { validationResult } = require('express-validator');
const asyncHandler = require('../utils/asyncHandler');
const interactionService = require('../services/interactionService');

const likeVideo = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const userId = req.user && (req.user.sub || req.user.id);
  const videoId = req.params.id;
  const result = await interactionService.addLike({ userId, videoId });
  res.status(201).json(result);
});

const commentOnVideo = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const userId = req.user && (req.user.sub || req.user.id);
  const videoId = req.params.id;
  const { content } = req.body;
  const comment = await interactionService.addComment({ userId, videoId, content });
  res.status(201).json({ comment });
});

const bookmarkVideo = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const userId = req.user && (req.user.sub || req.user.id);
  const videoId = req.params.id;
  const result = await interactionService.addBookmark({ userId, videoId });
  res.status(201).json(result);
});

const getComments = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const videoId = req.params.id;
  const comments = await interactionService.getCommentsByVideo(videoId);
  res.json({ comments });
});

module.exports = {
  likeVideo,
  commentOnVideo,
  bookmarkVideo,
  getComments
};
