import { motion } from 'framer-motion';
import { MessageSquare, Shield, Zap, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const { signInWithGoogle } = useAuth();

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Sign in failed:', error);
    }
  };

  const features = [
    { icon: Zap, title: 'Real-Time', desc: 'Instant message delivery' },
    { icon: Shield, title: 'Secure', desc: 'Firebase authentication' },
    { icon: Users, title: 'Rooms', desc: 'Create & join chat rooms' },
  ];

  return (
    <div className="min-h-screen animated-gradient-bg relative overflow-hidden">
      {/* Floating orbs */}
      <div className="floating-orb w-96 h-96 bg-primary-600/20 top-[-10%] left-[-10%]" />
      <div className="floating-orb w-80 h-80 bg-accent-purple/20 bottom-[-5%] right-[-5%]" style={{ animationDelay: '-5s' }} />
      <div className="floating-orb w-64 h-64 bg-accent-cyan/20 top-[40%] right-[20%]" style={{ animationDelay: '-10s' }} />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Logo & Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center glow-primary">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-primary-200 to-accent-purple bg-clip-text text-transparent mb-4">
            ChatFlow
          </h1>
          <p className="text-xl md:text-2xl text-dark-muted max-w-md mx-auto">
            Connect instantly with real-time messaging
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="glass-card p-6 text-center w-40"
            >
              <feature.icon className="w-8 h-8 mx-auto mb-3 text-primary-400" />
              <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
              <p className="text-sm text-dark-muted">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Sign in button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSignIn}
          className="google-btn"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Sign in with Google
        </motion.button>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-6 text-dark-muted text-sm"
        >
          Powered by Firebase & React
        </motion.p>
      </div>
    </div>
  );
}
