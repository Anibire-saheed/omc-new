// Preview records only; these are not confirmed bank transfers.
export const demoPayments = [
  { id: "DEMO-001", houseId: "ali", amount: 50000, date: "2026-10-09" },
  { id: "DEMO-002", houseId: "abu-bakr", amount: 35000, date: "2026-10-08" },
  { id: "DEMO-003", houseId: "Uthman", amount: 25000, date: "2026-10-07" },
  { id: "DEMO-004", houseId: "ali", amount: 20000, date: "2026-10-05" },
];

export const formatAmount = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
