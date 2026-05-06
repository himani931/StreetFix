import api from "../../lib/axios";
import toast from "react-hot-toast";

export default function VerificationPanel({ complaint, refresh }) {
  const token = localStorage.getItem("token");

  const verify = async () => {
    await api.put(
      `/api/complaints/${complaint._id}/verify`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    toast.success("Verified");
    refresh();
  };

  const reject = async () => {
    await api.put(
      `/api/complaints/${complaint._id}/reject`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    toast.success("Rejected");
    refresh();
  };

  return (
    <div className="mt-4 flex gap-3">
      <button
        onClick={verify}
        className="flex-1 rounded-2xl bg-emerald-500 py-3 font-bold text-black"
      >
        Verify Fix
      </button>

      <button
        onClick={reject}
        className="flex-1 rounded-2xl bg-red-500 py-3 font-bold"
      >
        Reject
      </button>
    </div>
  );
}
