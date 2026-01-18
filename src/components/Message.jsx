import { motion } from 'framer-motion';

export default function Message({ message, isOwn, index }) {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ 
        duration: 0.3, 
        delay: Math.min(index * 0.05, 0.3),
        ease: 'easeOut'
      }}
      className={`flex items-end gap-2 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      {!isOwn && (
        <img
          src={message.userPhoto || 'https://via.placeholder.com/32'}
          alt={message.userName}
          className="w-8 h-8 rounded-full ring-2 ring-white/20 flex-shrink-0"
        />
      )}

      {/* Message Content */}
      <div className={`max-w-xs md:max-w-md lg:max-w-lg ${isOwn ? 'items-end' : 'items-start'}`}>
        {/* Username (only for received messages) */}
        {!isOwn && (
          <p className="text-xs text-dark-muted mb-1 px-3">{message.userName}</p>
        )}

        {/* Message Bubble */}
        <div
          className={`px-4 py-2.5 ${
            isOwn ? 'message-bubble-sent' : 'message-bubble-received'
          }`}
        >
          <p className="text-white text-sm leading-relaxed break-words">
            {message.text}
          </p>
        </div>

        {/* Timestamp */}
        <p className={`text-[10px] text-dark-muted mt-1 px-3 ${isOwn ? 'text-right' : 'text-left'}`}>
          {formatTime(message.timestamp)}
        </p>
      </div>
    </motion.div>
  );
}
