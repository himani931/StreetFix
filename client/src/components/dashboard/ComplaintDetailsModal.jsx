import { X, MapPin, ThumbsUp, Clock3 } from "lucide-react";

export default function ComplaintDetailsModal({ open, onClose, complaint }) {
  if (!open || !complaint) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-6">
      <div className="glass max-h-[90vh] w-full max-w-3xl overflow-auto rounded-[34px] p-8 text-white">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-3xl font-black">{complaint.title}</h2>
            <p className="mt-2 capitalize text-slate-400">
              {complaint.category} • {complaint.severity}
            </p>
          </div>

          <button onClick={onClose} className="rounded-xl bg-white/10 p-3">
            <X />
          </button>
        </div>

        {complaint.image && (
          <img
            src={complaint.image}
            className="mb-6 h-[320px] w-full rounded-[28px] object-cover"
          />
        )}

        <p className="mb-6 text-slate-300 leading-8">{complaint.description}</p>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-white/5 p-5">
            <MapPin className="mb-2 text-cyan-300" />
            <p className="text-sm text-slate-400">Ward</p>
            <h4 className="mt-1 text-xl font-bold">{complaint.ward}</h4>
          </div>

          <div className="rounded-3xl bg-white/5 p-5">
            <ThumbsUp className="mb-2 text-green-300" />
            <p className="text-sm text-slate-400">Supporters</p>
            <h4 className="mt-1 text-xl font-bold">{complaint.votes}</h4>
          </div>

          <div className="rounded-3xl bg-white/5 p-5">
            <Clock3 className="mb-2 text-orange-300" />
            <p className="text-sm text-slate-400">Status</p>
            <h4 className="mt-1 text-xl font-bold capitalize">
              {complaint.status}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}
