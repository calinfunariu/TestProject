// Logica aplicației, fără nicio legătură cu pagina, ca să poată fi testată.
const Expenses = {
  CATEGORIES: ["Mâncare", "Transport", "Casă", "Distracție", "Altele"],

  // "12,50" -> 1250 bani. Întoarce null dacă suma nu e validă.
  parseAmount(text) {
    const clean = text.trim().replace(",", ".");
    if (!/^\d{1,9}(\.\d{1,2})?$/.test(clean)) return null;
    const bani = Math.round(Number(clean) * 100);
    return bani > 0 ? bani : null;
  },

  formatAmount(bani) {
    return (bani / 100).toFixed(2).replace(".", ",") + " lei";
  },

  // month are forma "2026-12", iar date forma "2026-12-22".
  forMonth(expenses, month) {
    return expenses
      .filter((e) => e.date.startsWith(month + "-"))
      .sort((a, b) => b.date.localeCompare(a.date));
  },

  total(expenses) {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  },
};

// În browser, Expenses e global; în teste îl încărcăm cu require.
if (typeof module !== "undefined") module.exports = Expenses;
