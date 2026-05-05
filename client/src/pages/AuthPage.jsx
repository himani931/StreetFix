import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, Shield, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const navigate = useNavigate();

  const handleGoogle = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/api/auth/google`;
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-10">
      {/* background */}
      <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute right-10 bottom-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass glow relative z-10 w-full max-w-5xl overflow-hidden rounded-[40px]"
      >
        <div className="grid md:grid-cols-2">
          {/* left panel */}
          <div className="hidden bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-12 md:flex md:flex-col md:justify-center">
            <h1 className="text-5xl font-black">
              Fix<span className="text-cyan-300">My</span>Street
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Smart civic issue reporting platform built for transparency,
              accountability and faster resolution.
            </p>

            <div className="mt-10 space-y-4 text-slate-300">
              <p>✓ AI issue classification</p>
              <p>✓ Geo-tagged complaints</p>
              <p>✓ Public transparency board</p>
              <p>✓ Ward ranking leaderboard</p>
            </div>
          </div>

          {/* right */}
          <div className="p-8 md:p-12">
            <div className="mb-10 grid grid-cols-2 rounded-2xl bg-white/5 p-1">
              <button
                onClick={() => setMode("login")}
                className={`rounded-2xl py-3 font-semibold transition ${
                  mode === "login"
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-300"
                }`}
              >
                Login
              </button>

              <button
                onClick={() => setMode("register")}
                className={`rounded-2xl py-3 font-semibold transition ${
                  mode === "register"
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-300"
                }`}
              >
                Register
              </button>
            </div>

            <AnimatePresence mode="wait">
              {mode === "login" ? (
                <LoginForm
                  key="login"
                  navigate={navigate}
                  handleGoogle={handleGoogle}
                />
              ) : (
                <RegisterForm
                  key="register"
                  navigate={navigate}
                  handleGoogle={handleGoogle}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Input({ icon: Icon, type = "text", placeholder, value, onChange }) {
  return (
    <div className="glass mb-5 flex items-center gap-3 rounded-2xl px-4 py-4">
      <Icon className="text-cyan-300" size={20} />
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-transparent outline-none"
      />
    </div>
  );
}

function LoginForm({ handleGoogle, navigate }) {
  const { login, loading } = useAuthStore();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submit = async () => {
    try {
      await login(form.email, form.password);
      toast.success("Login successful");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
    >
      <h2 className="mb-6 text-3xl font-black">Welcome Back</h2>

      <Input
        icon={Mail}
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
      />

      <Input
        icon={Lock}
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({
            ...form,
            password: e.target.value,
          })
        }
      />

      <button
        onClick={submit}
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-400 py-4 font-bold text-slate-950 transition hover:scale-[1.02]"
      >
        {loading && <Loader2 className="animate-spin" />}
        Login
      </button>

      <div className="my-6 text-center text-slate-400">OR</div>

      <button
        onClick={handleGoogle}
        className="glass w-full rounded-2xl py-4 font-semibold hover:border-cyan-300/30"
      >
        Continue with Google
      </button>
    </motion.div>
  );
}

function RegisterForm({ handleGoogle, navigate }) {
  const { register, loading } = useAuthStore();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "citizen",
  });

  const submit = async () => {
    try {
      await register(form);
      toast.success("Account created");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
    >
      <h2 className="mb-6 text-3xl font-black">Create Account</h2>

      <Input
        icon={User}
        placeholder="Full Name"
        value={form.name}
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      <Input
        icon={Mail}
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
      />

      <Input
        icon={Lock}
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({
            ...form,
            password: e.target.value,
          })
        }
      />

      <div className="glass mb-5 flex items-center gap-3 rounded-2xl px-4 py-4">
        <Shield className="text-cyan-300" size={20} />

        <select
          value={form.role}
          onChange={(e) =>
            setForm({
              ...form,
              role: e.target.value,
            })
          }
          className="w-full bg-transparent outline-none"
        >
          <option className="bg-slate-900" value="citizen">
            Citizen
          </option>
          <option className="bg-slate-900" value="officer">
            Officer
          </option>
          <option className="bg-slate-900" value="contractor">
            Contractor
          </option>
        </select>
      </div>

      <button
        onClick={submit}
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-400 py-4 font-bold text-slate-950 transition hover:scale-[1.02]"
      >
        {loading && <Loader2 className="animate-spin" />}
        Register
      </button>

      <div className="my-6 text-center text-slate-400">OR</div>

      <button
        onClick={handleGoogle}
        className="glass w-full rounded-2xl py-4 font-semibold hover:border-cyan-300/30"
      >
        Sign up with Google
      </button>
    </motion.div>
  );
}
