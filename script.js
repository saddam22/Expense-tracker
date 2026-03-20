
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function addTransaction(text, amount, type) {
  const transaction = {
    id: Date.now(),
    text,
    amount: +amount,
    type
  };
  transactions.push(transaction);
  updateUI();
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function updateUI() {
  let balance = 0, income = 0, expense = 0;
  const transactionsUl = document.getElementById('transactions');
  transactionsUl.innerHTML = '';

  transactions.forEach(t => {
    const li = document.createElement('li');
    li.textContent = `${t.text} - $${t.amount}`;
    li.classList.add(t.type);
    transactionsUl.appendChild(li);

    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  });

  balance = income - expense;
  document.getElementById('balance').textContent = balance;
  document.getElementById('income').textContent = income;
  document.getElementById('expense').textContent = expense;
}