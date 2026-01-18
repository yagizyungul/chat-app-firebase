import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ref, onValue, push, set, serverTimestamp } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import MessageArea from '../components/MessageArea';
import CreateRoomModal from '../components/CreateRoomModal';

export default function ChatDashboard() {
  const { user } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Fetch rooms from Firebase
  useEffect(() => {
    const roomsRef = ref(db, 'rooms');
    
    const unsubscribe = onValue(roomsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const roomsList = Object.entries(data).map(([id, room]) => ({
          id,
          ...room,
        }));
        setRooms(roomsList);
        
        // Auto-select first room if none selected
        if (!selectedRoom && roomsList.length > 0) {
          setSelectedRoom(roomsList[0]);
        }
      } else {
        setRooms([]);
      }
    });

    return () => unsubscribe();
  }, [selectedRoom]);

  // Create a new room
  const handleCreateRoom = async (roomName) => {
    const roomsRef = ref(db, 'rooms');
    const newRoomRef = push(roomsRef);
    
    await set(newRoomRef, {
      name: roomName,
      createdBy: user.uid,
      createdByName: user.displayName,
      createdAt: Date.now(),
    });

    setShowCreateModal(false);
  };

  return (
    <div className="h-screen flex overflow-hidden bg-dark-bg">
      {/* Sidebar */}
      <Sidebar
        rooms={rooms}
        selectedRoom={selectedRoom}
        onSelectRoom={setSelectedRoom}
        onCreateRoom={() => setShowCreateModal(true)}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="floating-orb w-96 h-96 bg-primary-600/10 top-[-20%] right-[-10%]" />
          <div className="floating-orb w-64 h-64 bg-accent-purple/10 bottom-[10%] left-[20%]" style={{ animationDelay: '-7s' }} />
        </div>

        <AnimatePresence mode="wait">
          {selectedRoom ? (
            <motion.div
              key={selectedRoom.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col relative z-10"
            >
              {/* Room Header */}
              <header className="h-16 glass-card-strong rounded-none border-x-0 border-t-0 flex items-center px-6">
                <div>
                  <h2 className="text-lg font-semibold text-white">{selectedRoom.name}</h2>
                  <p className="text-xs text-dark-muted">Created by {selectedRoom.createdByName}</p>
                </div>
              </header>

              {/* Message Area */}
              <MessageArea roomId={selectedRoom.id} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex items-center justify-center relative z-10"
            >
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-purple/20 flex items-center justify-center mx-auto mb-6 glow-primary">
                  <span className="text-4xl">💬</span>
                </div>
                <h2 className="text-2xl font-semibold text-white mb-2">Welcome to ChatFlow</h2>
                <p className="text-dark-muted mb-6">Select a room or create a new one to start chatting</p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  Create Your First Room
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Create Room Modal */}
      <CreateRoomModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateRoom}
      />
    </div>
  );
}
