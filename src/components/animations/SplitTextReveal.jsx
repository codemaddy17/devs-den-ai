import { motion } from 'framer-motion';

export default function SplitTextReveal({
  text,
  className = '',
  delay = 0,
  staggerDuration = 0.02,
  type = 'chars', // 'chars' or 'words'
}) {
  const elements = type === 'chars' ? text.split('') : text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDuration,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 200,
      },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`inline-block ${className}`}
      aria-label={text} // Screen reader reads full text
    >
      {elements.map((element, index) => (
        <motion.span
          key={`${index}-${element}`}
          variants={itemVariants}
          className="inline-block"
          aria-hidden="true" // Hide split elements from screen readers
          style={{ whiteSpace: 'pre' }}
        >
          {element === ' ' && type === 'chars' ? '\u00A0' : element}
          {type === 'words' && index < elements.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </motion.span>
  );
}
