
const employees = [
  { name: "Alex", daysSinceHire: 12, completed: false },
  { name: "Jordan", daysSinceHire: 5, completed: false },
  { name: "Taylor", daysSinceHire: 15, completed: true },
  { name: "Morgan", daysSinceHire: 7, completed: false },
  { name: "Casey", daysSinceHire: 20, completed: false },
];

function needsFollowUp(employee) {
  return employee.completed === false && employee.daysSinceHire > 7;
}

function toLine(employee) {
  return `Follow-up needed: ${employee.name} (${employee.daysSinceHire} days since hire)`;
}

const report = document.querySelector("#report");
const summary = document.querySelector("#summary");

function drawReport() {
  const followUp = employees.filter(needsFollowUp);

  followUp.sort((first, second) => second.daysSinceHire - first.daysSinceHire);

  report.textContent = "";

  for (const employee of followUp) {
    const item = document.createElement("li");
    item.textContent = toLine(employee);
    report.append(item);
  }

  summary.textContent = `${followUp.length} employees need follow-up.`;
}

drawReport();

const addForm = document.querySelector("#add-form");
const nameInput = document.querySelector("#name");
const daysInput = document.querySelector("#daysSinceHire");
const completedInput = document.querySelector("#completed");

addForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();

  if (name === "") {
    return;
  }

  employees.push({
    name: name,
    daysSinceHire: Number(daysInput.value),
    completed: completedInput.checked
  });

  drawReport();
  addForm.reset();
});
