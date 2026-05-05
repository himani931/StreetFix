import { motion } from "framer-motion";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  const handleGoogle = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/api/auth/google`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass glow w-full max-w-md rounded-[36px] p-10"
      >
        <h1 className="text-center text-4xl font-black">Welcome Back</h1>

        <p className="mt-3 text-center text-slate-400">
          Sign in to report civic issues
        </p>

        <button
          onClick={handleGoogle}
          className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-6 py-4 font-semibold text-black transition hover:scale-105"
        >
          <LogIn size={20} />
          Continue with Google
        </button>
      </motion.div>
    </div>
  );
}
