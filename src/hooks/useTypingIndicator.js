import { useEffect, useState, useCallback } from 'react';
import { ref, set, onValue, remove } from 'firebase/database';
import { db } from '../firebase';

export function useTypingIndicator(roomId, userId, userName) {
  const [typingUsers, setTypingUsers] = useState([]);

  // Subscribe to typing users in the room
  useEffect(() => {
    if (!roomId) return;

    const typingRef = ref(db, `typing/${roomId}`);
    
    const unsubscribe = onValue(typingRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const users = Object.entries(data)
          .filter(([id]) => id !== userId) // Exclude current user
          .map(([id, value]) => ({
            id,
            name: value.name,
            timestamp: value.timestamp,
          }))
          .filter(user => {
            // Only show users who typed in the last 3 seconds
            const now = Date.now();
            return now - user.timestamp < 3000;
          });
        setTypingUsers(users);
      } else {
        setTypingUsers([]);
      }
    });

    return () => unsubscribe();
  }, [roomId, userId]);

  // Set typing status
  const setTyping = useCallback(() => {
    if (!roomId || !userId) return;

    const userTypingRef = ref(db, `typing/${roomId}/${userId}`);
    set(userTypingRef, {
      name: userName,
      timestamp: Date.now(),
    });
  }, [roomId, userId, userName]);

  // Clear typing status
  const clearTyping = useCallback(() => {
    if (!roomId || !userId) return;

    const userTypingRef = ref(db, `typing/${roomId}/${userId}`);
    remove(userTypingRef);
  }, [roomId, userId]);

  // Handle typing - to be called on input change
  const handleTyping = useCallback(() => {
    setTyping();
  }, [setTyping]);

  return {
    typingUsers,
    handleTyping,
    clearTyping,
  };
}
