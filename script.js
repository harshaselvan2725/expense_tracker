let salary = 0;
let transactions = [];

const salaryDisplay = document.getElementById("salary");
const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");
const transactionList = document.getElementById("transactionList");

const ctx = document.getElementById('expenseChart').getContext('2d');
let expenseChart = new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: ['Income', 'Expense'],
    datasets: [{
      data: [0, 0],
      backgroundColor: ['#00b894', '#d63031'],
    }]
  }
});

function updateDisplay() {
  let income = transactions.filter(t => t.amount > 0)
                           .reduce((acc, t) => acc + t.amount, 0);
  let expense = transactions.filter(t => t.amount < 0)
                            .reduce((acc, t) => acc + t.amount, 0);
  let balance = salary + income + expense;

  salaryDisplay.textContent = `₹${salary}`;
  incomeDisplay.textContent = `₹${income}`;
  expenseDisplay.textContent = `₹${Math.abs(expense)}`;
  balanceDisplay.textContent = `₹${balance}`;

  expenseChart.data.datasets[0].data = [income, Math.abs(expense)];
  expenseChart.update();

  transactionList.innerHTML = '';
  transactions.forEach((t, index) => {
    const li = document.createElement('li');
    li.className = t.amount > 0 ? 'income' : 'expense';
    li.innerHTML = `
      ${t.text} <span>${t.amount > 0 ? '+' : ''}${t.amount}</span>
      <button onclick="deleteTransaction(${index})">✖</button>
    `;
    transactionList.appendChild(li);
  });
}

document.getElementById("updateSalary").onclick = () => {
  salary = parseFloat(document.getElementById("salaryInput").value) || 0;
  updateDisplay();
};

document.getElementById("addTransaction").onclick = () => {
  const text = document.getElementById("text").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (!text || isNaN(amount)) return alert("Please enter valid data!");
  transactions.push({ text, amount });
  updateDisplay();
  document.getElementById("text").value = '';
  document.getElementById("amount").value = '';
};

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateDisplay();
}
