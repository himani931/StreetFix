import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { UploadCloud, Sparkles, Loader2 } from "lucide-react";
import useAuthStore from "../../store/useAuthStore";

export default function ReportIssueModal({ open, onClose, position, refresh }) {
  const { token } = useAuthStore();

  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "pothole",
    severity: "medium",
    image: "",
  });

  const [preview, setPreview] = useState("");
  const [aiResult, setAiResult] = useState(null);

  if (!open) return null;

  const uploadImage = async (file) => {
    if (!file) return;

    try {
      setLoading(true);

      const fd = new FormData();
      fd.append("image", file);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/upload`,
        fd,
      );

      const url = res.data.url;

      setPreview(url);

      setForm((prev) => ({
        ...prev,
        image: url,
      }));

      fakeAI();
    } catch (err) {
      console.log("UPLOAD ERROR:", err.response?.data || err);
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const fakeAI = async () => {
    setAiLoading(true);

    await new Promise((r) => setTimeout(r, 1800));

    const predictions = [
      {
        category: "pothole",
        severity: "high",
        confidence: 94,
      },
      {
        category: "garbage",
        severity: "medium",
        confidence: 89,
      },
      {
        category: "streetlight",
        severity: "critical",
        confidence: 92,
      },
    ];

    const result = predictions[Math.floor(Math.random() * predictions.length)];

    setAiResult(result);

    setForm((prev) => ({
      ...prev,
      category: result.category,
      severity: result.severity,
    }));

    setAiLoading(false);
  };

  const submit = async () => {
    try {
      const payload = {
        ...form,
        location: {
          lat: position?.lat,
          lng: position?.lng,
        },
      };

      console.log("TOKEN:", token);
      console.log("PAYLOAD:", payload);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/complaints`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log("SUCCESS:", res.data);

      toast.success("Issue reported successfully");
      refresh();
      onClose();
    } catch (err) {
      console.log("ERROR RESPONSE:", err.response?.data);
      console.log("FULL ERROR:", err);

      toast.error(err.response?.data?.message || "Submission failed");
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-6">
      <div className="glass max-h-[90vh] w-full max-w-2xl overflow-auto rounded-[34px] p-8">
        <h2 className="mb-6 text-3xl font-black">Report Civic Issue</h2>

        <label className="mb-5 flex h-56 cursor-pointer flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-cyan-300/20 bg-white/5 transition hover:border-cyan-300/50">
          {loading ? (
            <Loader2 size={40} className="animate-spin text-cyan-300" />
          ) : preview ? (
            <img
              src={preview}
              alt="preview"
              className="h-full w-full rounded-[28px] object-cover"
            />
          ) : (
            <>
              <UploadCloud size={40} className="text-cyan-300" />
              <p className="mt-3 text-slate-400">Upload issue image</p>
            </>
          )}

          <input
            hidden
            type="file"
            accept="image/*"
            onChange={(e) => uploadImage(e.target.files?.[0])}
          />
        </label>

        {(aiLoading || aiResult) && (
          <div className="mb-5 rounded-[28px] border border-cyan-300/20 bg-cyan-400/10 p-5">
            {aiLoading ? (
              <div className="flex items-center gap-3">
                <Loader2 className="animate-spin text-cyan-300" />
                AI analyzing image...
              </div>
            ) : (
              <div>
                <div className="mb-2 flex items-center gap-2 font-bold text-cyan-300">
                  <Sparkles size={18} />
                  AI Suggestion
                </div>

                <p>
                  Category:{" "}
                  <span className="capitalize font-semibold">
                    {aiResult.category}
                  </span>
                </p>

                <p>
                  Severity:{" "}
                  <span className="capitalize font-semibold">
                    {aiResult.severity}
                  </span>
                </p>

                <p>
                  Confidence:{" "}
                  <span className="font-semibold">{aiResult.confidence}%</span>
                </p>
              </div>
            )}
          </div>
        )}

        <input
          placeholder="Issue title"
          className="mb-4 w-full rounded-2xl bg-white/5 p-4 outline-none"
          value={form.title}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              title: e.target.value,
            }))
          }
        />

        <textarea
          rows="4"
          placeholder="Describe issue..."
          className="mb-4 w-full rounded-2xl bg-white/5 p-4 outline-none"
          value={form.description}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              description: e.target.value,
            }))
          }
        />

        <div className="mb-5 grid gap-4 md:grid-cols-2">
          <select
            value={form.category}
            className="rounded-2xl bg-white/5 p-4 outline-none"
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                category: e.target.value,
              }))
            }
          >
            <option value="pothole">Pothole</option>
            <option value="streetlight">Streetlight</option>
            <option value="garbage">Garbage</option>
            <option value="water leakage">Water Leakage</option>
            <option value="drainage">Drainage</option>
          </select>

          <select
            value={form.severity}
            className="rounded-2xl bg-white/5 p-4 outline-none"
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                severity: e.target.value,
              }))
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 rounded-2xl bg-white/5 py-4"
          >
            Cancel
          </button>

          <button
            onClick={submit}
            className="flex-1 rounded-2xl bg-cyan-400 py-4 font-bold text-black"
          >
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );
}
