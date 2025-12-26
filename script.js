let expenses = [];
let total = 0;
let editIndex = -1;

function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;

  if (title === "" || amount === "") {
    alert("Fill all fields da 😅");
    return;
  }

  if (editIndex === -1) {
    expenses.push({ title, amount: Number(amount) });
  } else {
    expenses[editIndex] = { title, amount: Number(amount) };
    editIndex = -1;
  }

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";

  renderExpenses();
}

function renderExpenses() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  total = 0;

  expenses.forEach((exp, index) => {
    total += exp.amount;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${exp.title} - ₹${exp.amount}</span>
      <div class="actions">
        <button class="edit" onclick="editExpense(${index})">Edit</button>
        <button class="delete" onclick="deleteExpense(${index})">Del</button>
      </div>
    `;

    list.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
}

function editExpense(index) {
  document.getElementById("title").value = expenses[index].title;
  document.getElementById("amount").value = expenses[index].amount;
  editIndex = index;
}
