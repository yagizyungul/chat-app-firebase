import { motion } from 'framer-motion';
import { MessageSquare, Plus, LogOut, Hash } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ rooms, selectedRoom, onSelectRoom, onCreateRoom }) {
  const { user, signOut } = useAuth();

  return (
    <aside className="w-72 h-screen glass-card-strong rounded-none border-y-0 border-l-0 flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-white to-primary-200 bg-clip-text text-transparent">
            ChatFlow
          </span>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img
            src={user?.photoURL || 'https://via.placeholder.com/40'}
            alt={user?.displayName}
            className="w-10 h-10 rounded-full ring-2 ring-primary-500/50"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.displayName}</p>
            <p className="text-xs text-dark-muted truncate">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Rooms Header */}
      <div className="p-4 flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-dark-muted font-semibold">
          Chat Rooms
        </span>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onCreateRoom}
          className="w-7 h-7 rounded-lg bg-gradient-to-r from-primary-500 to-accent-purple flex items-center justify-center"
        >
          <Plus className="w-4 h-4 text-white" />
        </motion.button>
      </div>

      {/* Rooms List */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        {rooms.length === 0 ? (
          <div className="p-4 text-center text-dark-muted text-sm">
            No rooms yet. Create one!
          </div>
        ) : (
          rooms.map((room) => (
            <motion.button
              key={room.id}
              whileHover={{ x: 4 }}
              onClick={() => onSelectRoom(room)}
              className={`w-full p-3 rounded-xl flex items-center gap-3 transition-all ${
                selectedRoom?.id === room.id
                  ? 'bg-gradient-to-r from-primary-500/20 to-accent-purple/20 border border-primary-500/30'
                  : 'hover:bg-white/5'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                selectedRoom?.id === room.id
                  ? 'bg-gradient-to-br from-primary-500 to-accent-purple'
                  : 'bg-white/10'
              }`}>
                <Hash className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className={`text-sm font-medium truncate ${
                  selectedRoom?.id === room.id ? 'text-white' : 'text-dark-text'
                }`}>
                  {room.name}
                </p>
              </div>
            </motion.button>
          ))
        )}
      </div>

      {/* Sign Out */}
      <div className="p-4 border-t border-white/10">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={signOut}
          className="w-full p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 flex items-center justify-center gap-2 text-red-400 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Sign Out</span>
        </motion.button>
      </div>
    </aside>
  );
}
