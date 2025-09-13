const expenseForm = document.getElementById('expenseForm');
const expenseList = document.getElementById('expenseList');
const totalAmount = document.getElementById('totalAmount');

async function fetchExpenses() {
    const response = await fetch('/api/expenses');
    const expenses = await response.json();
    expenseList.innerHTML = '';
    let total = 0;
    expenses.forEach(expense => {
        total += expense.amount;
        const li = document.createElement('li');
        li.innerHTML = `${expense.description} - ₹${expense.amount.toFixed(2)} (${expense.category}) 
            <div>
                <button class="edit" onclick="editExpense(${expense.id}, '${expense.description}', ${expense.amount}, '${expense.category}')">Edit</button>
                <button onclick="deleteExpense(${expense.id})">Delete</button>
            </div>`;
        expenseList.appendChild(li);
    });
    totalAmount.textContent = `₹${total.toFixed(2)}`;
}

expenseForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('expenseId').value;
    const expense = {
        description: document.getElementById('description').value,
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value
    };
    const method = id ? 'PUT' : 'POST';
    const url = id ? `/api/expenses/${id}` : '/api/expenses';
    await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense)
    });
    expenseForm.reset();
    document.getElementById('expenseId').value = '';
    fetchExpenses();
});

async function editExpense(id, description, amount, category) {
    document.getElementById('expenseId').value = id;
    document.getElementById('description').value = description;
    document.getElementById('amount').value = amount;
    document.getElementById('category').value = category;
}

async function deleteExpense(id) {
    await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
    fetchExpenses();
}

fetchExpenses();