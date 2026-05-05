import { motion } from "framer-motion";
import { MapPinned, BellRing } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-slate-950/55"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 border border-cyan-300/30 glow">
            <MapPinned className="h-6 w-6 text-cyan-300" />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight">
              Fix<span className="text-cyan-300">My</span>Street
            </h1>
            <p className="text-xs text-slate-400">
              Civic Transparency Platform
            </p>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden gap-8 md:flex">
          {["Features", "Leaderboard", "Map", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-slate-300 transition hover:text-cyan-300"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <button className="hidden md:flex h-11 w-11 items-center justify-center rounded-xl glass hover:border-cyan-300/40 transition">
            <BellRing size={18} />
          </button>

          <button className="rounded-xl bg-cyan-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:scale-105 hover:bg-cyan-300">
            Report Issue
          </button>
        </div>
      </div>
    </motion.header>
  );
}
