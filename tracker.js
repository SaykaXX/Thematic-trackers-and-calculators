let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function render() {
    const list = document.getElementById('expenseList');
    if (!list) return;
    list.innerHTML = '';
    let total = 0;
    expenses.forEach((e, idx) => {
        total += e.amount;
        const li = document.createElement('li');
        li.textContent = `${e.desc}: ${e.amount} ₽`;
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Удалить';
        delBtn.onclick = () => {
            expenses.splice(idx, 1);
            localStorage.setItem('expenses', JSON.stringify(expenses));
            render();
        };
        li.appendChild(delBtn);
        list.appendChild(li);
    });
    document.getElementById('total').innerText = total;
}

function addExpense() {
    const desc = document.getElementById('desc')?.value;
    const amount = parseFloat(document.getElementById('amount')?.value);
    if (desc && !isNaN(amount)) {
        expenses.push({ desc, amount });
        localStorage.setItem('expenses', JSON.stringify(expenses));
        render();
    }
}

render();