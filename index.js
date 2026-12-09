const storageKey = "kakeibo-expenses";
const expenseForm = document.querySelector("form");
const expenseList = document.querySelector("tbody");
const totalOutput = document.querySelector("output");

function readExpenses() {
  try {
    const savedExpenses = JSON.parse(localStorage.getItem(storageKey) ?? "[]");

    if (!Array.isArray(savedExpenses)) {
      return [];
    }

    return savedExpenses.filter((expense) => (
      expense !== null
      && typeof expense.date === "string"
      && typeof expense.item === "string"
      && Number.isFinite(expense.amount)
    ));
  } catch {
    return [];
  }
}

function renderExpenses(expenses) {
  expenseList.replaceChildren();

  if (expenses.length === 0) {
    const emptyRow = document.createElement("tr");
    const emptyCell = document.createElement("td");
    emptyCell.colSpan = 3;
    emptyCell.textContent = "登録されたデータはありません。";
    emptyRow.append(emptyCell);
    expenseList.append(emptyRow);
  } else {
    for (const expense of expenses) {
      const row = document.createElement("tr");
      const dateCell = document.createElement("td");
      const itemCell = document.createElement("td");
      const amountCell = document.createElement("td");

      dateCell.textContent = expense.date;
      itemCell.textContent = expense.item;
      amountCell.textContent = expense.amount.toLocaleString("ja-JP");

      row.append(dateCell, itemCell, amountCell);
      expenseList.append(row);
    }
  }

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalOutput.textContent = total.toLocaleString("ja-JP");
}

const expenses = readExpenses();
renderExpenses(expenses);

expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(expenseForm);
  const newExpense = {
    date: formData.get("date"),
    item: formData.get("item").trim(),
    amount: Number(formData.get("amount")),
  };
  const updatedExpenses = [...expenses, newExpense];

  try {
    localStorage.setItem(storageKey, JSON.stringify(updatedExpenses));
  } catch {
    window.alert("データを保存できませんでした。ブラウザーの保存領域を確認してください。");
    return;
  }

  expenses.push(newExpense);
  renderExpenses(expenses);
  expenseForm.reset();
});