const express = require('express');
const { param, body } = require('express-validator');
const router = express.Router();
const interactionController = require('../controllers/interactionController');
const authMiddleware = require('../middlewares/authMiddleware');

const videoIdValidation = [
  param('id').isUUID().withMessage('Invalid video id')
];

router.post(
  '/:id/like',
  authMiddleware,
  videoIdValidation,
  interactionController.likeVideo
);

router.post(
  '/:id/comment',
  authMiddleware,
  [
    ...videoIdValidation,
    body('content').trim().notEmpty().withMessage('Comment content is required')
  ],
  interactionController.commentOnVideo
);

router.post(
  '/:id/bookmark',
  authMiddleware,
  videoIdValidation,
  interactionController.bookmarkVideo
);

router.get('/:id/comments', videoIdValidation, interactionController.getComments);

module.exports = router;
