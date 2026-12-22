const KEY = "cheltuieli";
const $ = (id) => document.getElementById(id);

let expenses = JSON.parse(localStorage.getItem(KEY) || "[]");

function save() {
  localStorage.setItem(KEY, JSON.stringify(expenses));
}

function today() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function render() {
  const visible = Expenses.forMonth(expenses, $("month").value);
  $("total").textContent = Expenses.formatAmount(Expenses.total(visible));
  $("empty").hidden = visible.length > 0;
  $("list").replaceChildren(...visible.map(row));

  const categories = Expenses.byCategory(visible);
  $("chart").hidden = categories.length === 0;
  $("bars").replaceChildren(...categories.map((c) => bar(c, categories[0].amount)));
}

// Cea mai mare categorie umple toată lățimea; celelalte sunt proporționale cu ea.
function bar({ category, amount }, max) {
  const li = document.createElement("li");

  const name = document.createElement("span");
  name.textContent = category;
  const value = document.createElement("strong");
  value.textContent = Expenses.formatAmount(amount);

  const fill = document.createElement("div");
  fill.className = "bar";
  fill.style.width = `${(amount / max) * 100}%`;

  li.append(name, value, fill);
  return li;
}

function row(expense) {
  const li = document.createElement("li");

  const text = document.createElement("span");
  text.className = "details";
  text.textContent = expense.description;
  const meta = document.createElement("small");
  meta.textContent = `${expense.date} · ${expense.category}`;
  text.append(meta);

  const amount = document.createElement("strong");
  amount.textContent = Expenses.formatAmount(expense.amount);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove";
  remove.textContent = "Șterge";
  remove.setAttribute("aria-label", `Șterge ${expense.description}`);
  remove.addEventListener("click", () => {
    expenses = expenses.filter((e) => e.id !== expense.id);
    save();
    render();
  });

  li.append(text, amount, remove);
  return li;
}

$("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Expenses.parseAmount($("amount").value);
  const description = $("description").value.trim();
  if (amount === null || !description) {
    $("error").textContent = "Completează descrierea și o sumă validă, de exemplu 12,50.";
    return;
  }
  $("error").textContent = "";

  const date = $("date").value;
  expenses.push({
    id: `${Date.now()}-${Math.random()}`,
    description,
    amount,
    category: $("category").value,
    date,
  });
  save();

  $("description").value = "";
  $("amount").value = "";
  $("month").value = date.slice(0, 7);
  $("description").focus();
  render();
});

$("month").addEventListener("change", render);

for (const name of Expenses.CATEGORIES) $("category").add(new Option(name));
$("date").value = today();
$("month").value = today().slice(0, 7);
render();
