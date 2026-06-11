import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Send } from 'lucide-react';
import { fetchComments } from '../api/videoApi';
import { postComment } from '../api/interactionApi';
import ErrorMessage from './ErrorMessage';

const overlayVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

const sheetVariants = {
  initial: { y: '100%' },
  animate: { y: 0, transition: { type: 'spring', stiffness: 220, damping: 24 } },
  exit: { y: '100%', transition: { duration: 0.2 } },
};

const commentVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export default function CommentSheet({ videoId, isOpen, onClose }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isOpen || !videoId) return;
    setLoading(true);
    setError(null);
    fetchComments(videoId)
      .then((data) => setComments(data))
      .catch((err) => setError(err.message || 'Unable to load comments'))
      .finally(() => setLoading(false));
  }, [isOpen, videoId]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!input.trim()) return;
    setSending(true);
    setError(null);
    try {
      const comment = await postComment(videoId, input.trim());
      setComments((prev) => [comment, ...prev]);
      setInput('');
    } catch (err) {
      setError(err.message || 'Unable to post comment');
    } finally {
      setSending(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="comment-sheet-overlay"
          variants={overlayVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          onClick={onClose}
        >
          <motion.div
            className="comment-sheet"
            variants={sheetVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button
              className="comment-close"
              onClick={onClose}
              whileHover={{ rotate: 90 }}
              transition={{ duration: 0.2 }}
              aria-label="Close comments"
            >
              <X size={20} />
            </motion.button>

            <div className="comment-sheet-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MessageSquare size={24} style={{ color: '#6366F1' }} />
                <h2>Comments</h2>
              </div>
            </div>

            <ErrorMessage message={error} />

            <div className="comment-list">
              {loading ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ textAlign: 'center', color: '#64748B' }}
                >
                  Loading comments...
                </motion.p>
              ) : null}
              {!loading && comments.length === 0 ? (
                <motion.div
                  style={{
                    textAlign: 'center',
                    padding: '2rem 1rem',
                    color: '#64748B',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <MessageSquare size={40} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                  <p className="empty-state">No comments yet. Start the discussion!</p>
                </motion.div>
              ) : null}
              <AnimatePresence>
                {comments.map((comment) => (
                  <motion.div
                    key={comment.id}
                    className="comment-item"
                    variants={commentVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <div className="comment-avatar">{(comment.user_email || 'U').charAt(0).toUpperCase()}</div>
                    <div style={{ flex: 1 }}>
                      <p className="comment-text">{comment.content}</p>
                      <small>{new Date(comment.created_at).toLocaleString()}</small>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <form className="comment-input-wrapper" onSubmit={handleSubmit}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Add a thoughtful comment..."
                disabled={sending}
                aria-label="Comment input"
              />
              <motion.button
                type="submit"
                disabled={sending || !input.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                aria-label="Send comment"
              >
                <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
