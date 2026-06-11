import { motion } from 'framer-motion';
import { Heart, MessageCircle, Bookmark } from 'lucide-react';

export default function VideoActions({ onLike, onComment, onBookmark, likes, liked, bookmarked }) {
  return (
    <div className="video-actions-card" role="group" aria-label="Video actions">
      <motion.button
        whileTap={{ scale: 0.92 }}
        whileHover={{ scale: 1.05 }}
        onClick={onLike}
        className={`action-button-card ${liked ? 'active liked' : ''}`}
        aria-pressed={liked}
        aria-label={`Like video (${likes} likes)`}
      >
        <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
        <span className="label">{likes}</span>
      </motion.button>

      <motion.button
        whileTap={{ scale: 0.92 }}
        whileHover={{ scale: 1.05 }}
        onClick={onComment}
        className="action-button-card"
        aria-label="Open comments"
      >
        <MessageCircle size={20} />
        <span className="label">Comment</span>
      </motion.button>

      <motion.button
        whileTap={{ scale: 0.92 }}
        whileHover={{ scale: 1.05 }}
        onClick={onBookmark}
        className={`action-button-card ${bookmarked ? 'active bookmarked' : ''}`}
        aria-pressed={bookmarked}
        aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark video'}
      >
        <Bookmark size={20} fill={bookmarked ? 'currentColor' : 'none'} />
        <span className="label">{bookmarked ? 'Saved' : 'Save'}</span>
      </motion.button>
    </div>
  );
}
