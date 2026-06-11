import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <div className="loader-screen">
      <motion.div
        className="loader-spinner"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ marginTop: '1rem' }}
      >
        Loading your learning content...
      </motion.p>
    </div>
  );
}
