
import { useState } from "react";
import "./App.css";

function App() {
  const [members, setMembers] = useState(["Aman", "Riya", "Karan"]);
  const [newMember, setNewMember] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("Aman");
  const [expenses, setExpenses] = useState([]);

  
  const addMember = (e) => {
    e.preventDefault();

    const name = newMember.trim();

    if (!name) return;

    if (members.length >= 6) {
      alert("You can add a maximum of 6 people.");
      return;
    }

    if (members.some((member) => member.toLowerCase() === name.toLowerCase())) {
      alert("This person is already in the group.");
      return;
    }

    setMembers([...members, name]);
    setNewMember("");
  };

  
  const addExpense = (e) => {
    e.preventDefault();

    if (!description.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid description and amount.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      description: description.trim(),
      amount: Number(amount),
      paidBy,
    };

    setExpenses([...expenses, newExpense]);

    setDescription("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

    const totalSpent = expenses.reduce(
  (total, expense) => total + expense.amount,
  0
);

const equalShare =
  members.length > 0 ? totalSpent / members.length : 0;

  const memberBalances = members.map((member) => {
  const paid = expenses
    .filter((expense) => expense.paidBy === member)
    .reduce((total, expense) => total + expense.amount, 0);

  return {
    name: member,
    paid,
    balance: paid - equalShare,
  };
});

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>SplitEasy</h1>
          <p>Share expenses. Stay friends.</p>
        </div>
        <span className="header-tag">Friends Expense Manager</span>
      </header>

      <main className="dashboard">
        <section className="welcome-section">
          <div>
            <h2>Group Expenses</h2>
            <p>Manage your shared expenses in one place.</p>
          </div>
          <span className="member-count">
            {members.length} / 6 Members
          </span>
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <h3>Group Members</h3>
              <p>Add friends who share expenses with you.</p>
            </div>
            <span className="section-number">01</span>
          </div>

          <div className="members-list">
            {members.map((member, index) => (
              <div className="member-chip" key={member}>
                <span className={`avatar avatar-${index % 6}`}>
                  {member.charAt(0).toUpperCase()}
                </span>
                <span>{member}</span>
              </div>
            ))}
          </div>

          <form className="add-member-form" onSubmit={addMember}>
            <input
              type="text"
              placeholder="Enter friend's name"
              value={newMember}
              onChange={(e) => setNewMember(e.target.value)}
              maxLength={30}
              disabled={members.length >= 6}
            />
            <button type="submit" disabled={members.length >= 6}>
              + Add Friend
            </button>
          </form>

          {members.length >= 6 && (
            <p className="helper-text">Maximum group size reached.</p>
          )}
        </section>
        <section className="summary-cards">
  <div className="summary-card">
    <p>Total Spent</p>
    <h2>{formatCurrency(totalSpent)}</h2>
  </div>

  <div className="summary-card">
    <p>Equal Share Per Person</p>
    <h2>{formatCurrency(equalShare)}</h2>
  </div>
</section>
        <section className="card">
          <div className="section-heading">
            <div>
              <h3>Add an Expense</h3>
              <p>Record something someone paid for the group.</p>
            </div>
            <span className="section-number">02</span>
          </div>

          <form className="expense-form" onSubmit={addExpense}>
            <div className="form-group">
              <label htmlFor="description">Expense Description</label>
              <input
                id="description"
                type="text"
                placeholder="e.g. Dinner, Groceries, Movie"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={80}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="amount">Amount (₹)</label>
                <input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="paidBy">Paid By</label>
                <select
                  id="paidBy"
                  value={paidBy}
                  onChange={(e) => setPaidBy(e.target.value)}
                >
                  {members.map((member) => (
                    <option key={member} value={member}>
                      {member}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button className="primary-button" type="submit">
              + Add Expense
            </button>
          </form>
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <h3>Expense History</h3>
              <p>All expenses added to this group.</p>
            </div>
            <span className="section-number">03</span>
          </div>

          {expenses.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">₹</div>
              <h4>No expenses yet</h4>
              <p>Add your first group expense to get started.</p>
            </div>
          ) : (
            <div className="expense-list">
              {expenses.map((expense) => (
                <div className="expense-item" key={expense.id}>
                  <div className="expense-info">
                    <div className="expense-icon">₹</div>
                    <div>
                      <h4>{expense.description}</h4>
                      <p>Paid by {expense.paidBy}</p>
                    </div>
                  </div>

                  <div className="expense-actions">
                    <strong>{formatCurrency(expense.amount)}</strong>
                    <button
                      className="delete-button"
                      onClick={() => deleteExpense(expense.id)}
                      type="button"
                      aria-label={`Delete ${expense.description}`}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
        <section className="card">
  <div className="section-heading">
    <div>
      <h3>Member Balances</h3>
      <p>See who should receive money and who owes money.</p>
    </div>
    <span className="section-number">04</span>
  </div>

  <div className="balance-list">
    {memberBalances.map((member) => (
      <div className="balance-item" key={member.name}>
        <div>
          <h4>{member.name}</h4>
          <p>Paid: {formatCurrency(member.paid)}</p>
        </div>

        <div className="balance-amount">
          <strong
            className={
              member.balance > 0
                ? "positive"
                : member.balance < 0
                ? "negative"
                : "settled"
            }
          >
            {member.balance > 0 ? "+" : ""}
            {formatCurrency(member.balance)}
          </strong>

          <span>
            {member.balance > 0
              ? "Gets back"
              : member.balance < 0
              ? "Owes"
              : "Settled"}
          </span>
        </div>
      </div>
    ))}
  </div>
</section>
      </main>

      <footer>
        <p>SplitEasy © 2027 — Expenses made simple.</p>
      </footer>
    </div>
  );
}

export default App;