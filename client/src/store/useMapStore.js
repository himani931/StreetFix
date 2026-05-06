import { create } from "zustand";

const useMapStore = create((set) => ({
  focusComplaint: null,

  setFocusComplaint: (complaint) =>
    set({
      focusComplaint: complaint,
    }),

  clearFocusComplaint: () =>
    set({
      focusComplaint: null,
    }),
}));

export default useMapStore;
