import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import VideoActions from './VideoActions';
import CommentSheet from './CommentSheet';
import { likeVideo, bookmarkVideo } from '../api/interactionApi';

const containerVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function VideoCard({ video, isActive }) {
  const videoRef = useRef(null);
  const [showComments, setShowComments] = useState(false);
  const [likes, setLikes] = useState(video.like_count ?? 0);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(() => {
    try {
      const raw = localStorage.getItem('bookmarkedVideos');
      if (raw) return JSON.parse(raw).includes(video.id);
    } catch (e) {
      // ignore
    }
    return false;
  });
  const [actionError, setActionError] = useState(null);
  const [muted, setMuted] = useState(true);
  const [showMuteIcon, setShowMuteIcon] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(true);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    // visibility handled centrally in VideoFeed
    // nothing needed here
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isActive && !videoError) {
      videoRef.current.muted = muted;
      const p = videoRef.current.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      try {
        videoRef.current.pause();
      } catch (e) {}
    }
  }, [isActive, muted, videoError]);

  async function handleLike() {
    if (liked) return;
    setActionError(null);
    setLiked(true);
    setLikes((count) => count + 1);

    try {
      await likeVideo(video.id);
    } catch (err) {
      setLiked(false);
      setLikes((count) => Math.max(count - 1, 0));
      setActionError(err.message || 'Unable to like video');
    }
  }

  async function handleBookmark() {
    setActionError(null);
    const next = !bookmarked;
    setBookmarked(next);

    try {
      await bookmarkVideo(video.id);
      // persist locally
      try {
        const key = 'bookmarkedVideos';
        const curr = JSON.parse(localStorage.getItem(key) || '[]');
        const nextArr = next ? Array.from(new Set([...curr, video.id])) : curr.filter((id) => id !== video.id);
        localStorage.setItem(key, JSON.stringify(nextArr));
      } catch (e) {}
    } catch (err) {
      setBookmarked(!next);
      setActionError(err.message || 'Unable to bookmark video');
    }
  }

  function handleToggleMute(e) {
    // prevent click from also triggering other controls
    e.stopPropagation();
    const next = !muted;
    setMuted(next);
    setShowMuteIcon(true);
    setTimeout(() => setShowMuteIcon(false), 900);
  }

  return (
    <motion.article
      layout
      className="video-card"
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="video-card-inner">
        <motion.div
          className="video-wrapper-card"
          onClick={handleToggleMute}
          role="button"
          tabIndex={0}
          aria-label="Toggle sound"
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {loadingVideo ? <div className="video-skeleton" /> : null}
          {videoError ? (
            <div className="video-error">Unable to load video</div>
          ) : (
            <video
              ref={videoRef}
              className="video-element-card"
              src={video.file_path}
              muted={muted}
              controls
              loop={false}
              playsInline
              preload="metadata"
              onLoadedData={() => setLoadingVideo(false)}
              onError={() => {
                setVideoError(true);
                setLoadingVideo(false);
              }}
            />
          )}
          <motion.div
            className={`mute-indicator ${showMuteIcon ? 'visible' : ''}`}
            animate={showMuteIcon ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {muted ? '🔇' : '🔊'}
          </motion.div>
        </motion.div>

        <motion.div
          className="video-metadata"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="video-title">{video.title}</h3>
          <p className="video-description">{video.description}</p>
          <div className="video-category">{video.category}</div>

          <VideoActions
            onLike={handleLike}
            onComment={() => setShowComments(true)}
            onBookmark={handleBookmark}
            likes={likes}
            liked={liked}
            bookmarked={bookmarked}
          />
        </motion.div>
      </div>
      {actionError ? (
        <motion.div
          className="action-error"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {actionError}
        </motion.div>
      ) : null}
      <CommentSheet videoId={video.id} isOpen={showComments} onClose={() => setShowComments(false)} />
    </motion.article>
  );
}
