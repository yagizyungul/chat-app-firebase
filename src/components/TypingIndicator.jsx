import { motion } from 'framer-motion';

export default function TypingIndicator({ users }) {
  const displayText = users.length === 1
    ? `${users[0].name} is typing`
    : users.length === 2
    ? `${users[0].name} and ${users[1].name} are typing`
    : `${users.length} people are typing`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="flex items-center gap-2"
    >
      <div className="message-bubble-received px-4 py-3 flex items-center gap-3">
        <div className="flex gap-1">
          <span className="typing-dot" />
          <span className="typing-dot" />
          <span className="typing-dot" />
        </div>
        <span className="text-xs text-dark-muted">{displayText}</span>
      </div>
    </motion.div>
  );
}
