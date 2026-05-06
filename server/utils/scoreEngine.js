export const calcWardScore = (complaints) => {
  if (!complaints.length) return 100;

  const verified = complaints.filter((c) => c.status === "verified").length;

  return Math.round((verified / complaints.length) * 100);
};

export const officerScore = (tickets) => {
  if (!tickets.length) return 0;

  const done = tickets.filter((t) => t.status === "verified").length;

  return Math.round((done / tickets.length) * 100);
};
