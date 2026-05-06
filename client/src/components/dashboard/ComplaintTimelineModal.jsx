import { X, Clock3 } from "lucide-react";

export default function ComplaintTimelineModal({ open, onClose, complaint }) {
  if (!open || !complaint) return null;

  return (
    <div className="fixed inset-0 z-[999] grid place-items-center bg-black/80 p-6">
      <div className="glass max-h-[90vh] w-full max-w-4xl overflow-auto rounded-[32px] p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black">{complaint.title}</h2>
            <p className="mt-2 capitalize text-cyan-300">
              {complaint.category} • {complaint.status}
            </p>
          </div>

          <button onClick={onClose} className="rounded-2xl bg-white/5 p-3">
            <X />
          </button>
        </div>

        {complaint.image && (
          <img
            src={complaint.image}
            className="mb-8 h-72 w-full rounded-[28px] object-cover"
          />
        )}

        <div className="space-y-5">
          {(complaint.timeline || []).map((step) => (
            <div
              key={step._id}
              className="rounded-[24px] border border-white/10 bg-white/5 p-5"
            >
              <div className="mb-2 flex items-center gap-2 text-cyan-300">
                <Clock3 size={16} />
                {step.type}
              </div>

              <p className="text-slate-300">{step.text}</p>

              {step.image && (
                <img
                  src={step.image}
                  className="mt-4 h-48 w-full rounded-2xl object-cover"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
