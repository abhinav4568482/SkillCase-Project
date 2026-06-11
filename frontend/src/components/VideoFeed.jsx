import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film } from 'lucide-react';
import { fetchVideos } from '../api/videoApi';
import VideoCard from './VideoCard';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

export default function VideoFeed() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeVideoId, setActiveVideoId] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetchVideos()
      .then((data) => setVideos(data))
      .catch((err) => setError(err.message || 'Unable to load videos'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const options = { root: container, threshold: [0, 0.25, 0.5, 0.7, 1] };
    const ratios = new Map();

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => ratios.set(e.target.getAttribute('data-id'), e.intersectionRatio));
      // pick the element with the highest ratio
      let bestId = null;
      let bestRatio = 0;
      for (const [id, r] of ratios) {
        if (r > bestRatio) {
          bestRatio = r;
          bestId = id;
        }
      }
      if (bestRatio >= 0.5) setActiveVideoId(bestId);
      else setActiveVideoId(null);
    }, options);

    const children = Array.from(container.querySelectorAll('.video-card'));
    children.forEach((c) => obs.observe(c));

    return () => obs.disconnect();
  }, [videos]);

  if (loading) return <Loader />;

  if (error)
    return (
      <div className="error-screen">
        <ErrorMessage message={error} />
      </div>
    );

  if (videos.length === 0)
    return (
      <motion.div
        className="empty-state"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="empty-state-icon">
          <Film size={64} />
        </div>
        <h3>No Learning Content Yet</h3>
        <p>Check back soon for amazing new educational videos curated just for you.</p>
      </motion.div>
    );

  return (
    <div className="video-feed" role="list" ref={containerRef}>
      <AnimatePresence mode="popLayout">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            isActive={activeVideoId === video.id}
            data-id={video.id}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
