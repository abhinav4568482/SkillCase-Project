import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import VideoFeed from '../components/VideoFeed';

export default function HomePage() {
  return (
    <motion.main
      className="page-shell"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Navbar />
      <header className="page-header">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="eyebrow">Learning Feed</p>
          <h1>SkillsAura</h1>
          <p style={{ marginTop: '0.5rem', fontSize: '0.95rem', color: '#6366F1', fontWeight: '600' }}>
            Learn Smarter. Grow Faster.
          </p>
        </motion.div>
      </header>
      <VideoFeed />
    </motion.main>
  );
}
