let tape = [];
let head = 0;
let currentState = "q0";
let transitions = {};
let interval = null;

// Initialize
function initialize() {
  let input = document.getElementById("inputString").value;

  tape = ["_", "_"];
  for (let ch of input) tape.push(ch);
  tape.push("_", "_");

  head = 2;
  currentState = "q0";

  render();
}

// Add Rule
function addRule() {
  let cs = document.getElementById("cs").value;
  let rs = document.getElementById("rs").value;
  let ns = document.getElementById("ns").value;
  let ws = document.getElementById("ws").value;
  let mv = document.getElementById("mv").value;

  let key = cs + "," + rs;
  transitions[key] = { next: ns, write: ws, move: mv };

  let table = document.getElementById("rulesTable");
  let row = table.insertRow();

  row.setAttribute("data-key", key);

  row.innerHTML = `
    <td>${cs}</td>
    <td>${rs}</td>
    <td>${ns}</td>
    <td>${ws}</td>
    <td>${mv}</td>
    <td><button onclick="deleteRule(this)">Delete</button></td>
  `;
}

// Delete Rule
function deleteRule(button) {
  let row = button.parentElement.parentElement;
  let key = row.getAttribute("data-key");

  delete transitions[key];
  row.remove();
}

// Render Tape
function render() {
  let tapeDiv = document.getElementById("tape");
  tapeDiv.innerHTML = "";

  tape.forEach((cell, index) => {
    let div = document.createElement("div");
    div.className = "cell";
    div.innerText = cell;

    if (index === head) div.classList.add("head");

    tapeDiv.appendChild(div);
  });

  document.getElementById("state").innerText = currentState;
}

// Step
function step() {
  let symbol = tape[head];
  let key = currentState + "," + symbol;

  if (!transitions[key]) {
    alert("Machine Halted!");
    pause();
    return;
  }

  let rule = transitions[key];

  document.getElementById("currentRule").innerText =
    `(${currentState}, ${symbol}) → (${rule.next}, ${rule.write}, ${rule.move})`;

  // Write
  tape[head] = rule.write;

  // Move
  if (rule.move === "R") head++;
  else if (rule.move === "L") head--;

  // Expand tape
  if (head < 0) {
    tape.unshift("_");
    head = 0;
  }
  if (head >= tape.length) {
    tape.push("_");
  }

  currentState = rule.next;

  render();
}

// Run
function run() {
  if (!interval) interval = setInterval(step, 600);
}

// Pause
function pause() {
  clearInterval(interval);
  interval = null;
}

// Reset
function reset() {
  pause();
  tape = [];
  transitions = {};
  head = 0;
  currentState = "q0";

  document.getElementById("tape").innerHTML = "";
  document.getElementById("currentRule").innerText = "-";

  document.getElementById("rulesTable").innerHTML = `
    <tr>
      <th>Current</th>
      <th>Read</th>
      <th>Next</th>
      <th>Write</th>
      <th>Move</th>
      <th>Delete</th>
    </tr>
  `;
}