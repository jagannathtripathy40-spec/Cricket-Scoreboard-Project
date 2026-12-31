let totalRuns = 0;
let totalWickets = 0;
let totalLegalBalls = 0;

let currentBatsman = "";
let currentBowler = "";

let batsmen = {}; // { name: { runs: 0, balls: 0, fours: 0, sixes: 0 } }
let bowlers = {}; // { name: { balls: 0, runs: 0, wickets: 0 } }

// Convert total balls into overs format (e.g., 1.4)
function formatOvers(balls) {
  const overs = Math.floor(balls / 6);
  const remBalls = balls % 6;
  return `${overs}.${remBalls}`;
}

// Set or select active batsman
function setBatsman() {
  const input = document.getElementById("batsman-name");
  const name = input.value.trim();

  if (!name) {
    alert("Please enter the batsman's name!");
    return;
  }

  currentBatsman = name;
  if (!batsmen[name]) {
    batsmen[name] = { runs: 0, balls: 0, fours: 0, sixes: 0 };
  }

  document.getElementById("current-batsman").innerText = currentBatsman;
  input.value = "";
  updateUI();
}

// Set or select active bowler
function setBowler() {
  const input = document.getElementById("bowler-name");
  const name = input.value.trim();

  if (!name) {
    alert("Please enter the bowler's name!");
    return;
  }

  currentBowler = name;
  if (!bowlers[name]) {
    bowlers[name] = { balls: 0, runs: 0, wickets: 0 };
  }

  document.getElementById("current-bowler").innerText = currentBowler;
  input.value = "";
  updateUI();
}

// Check if both batsman and bowler are selected
function checkPlayersSelected() {
  if (!currentBatsman || !currentBowler) {
    alert("Please set both Batsman and Bowler first!");
    return false;
  }
  return true;
}

// Add normal runs (0, 1, 2, 3, 4, 6)
function addBall(runs) {
  if (!checkPlayersSelected()) return;
  if (totalWickets >= 10) return alert("All Out! Innings has ended.");

  totalRuns += runs;
  totalLegalBalls += 1;

  // Update batsman stats
  batsmen[currentBatsman].runs += runs;
  batsmen[currentBatsman].balls += 1;
  if (runs === 4) batsmen[currentBatsman].fours += 1;
  if (runs === 6) batsmen[currentBatsman].sixes += 1;

  // Update bowler stats
  bowlers[currentBowler].runs += runs;
  bowlers[currentBowler].balls += 1;

  checkOverComplete();
  updateUI();
}

// Add Wide or No Ball (does not count as a legal ball)
function addExtra(type) {
  if (!checkPlayersSelected()) return;
  if (totalWickets >= 10) return alert("All Out!");

  totalRuns += 1;
  bowlers[currentBowler].runs += 1;

  updateUI();
}

// Record a wicket
function addWicket() {
  if (!checkPlayersSelected()) return;
  if (totalWickets >= 10) return alert("All Out!");

  totalWickets += 1;
  totalLegalBalls += 1;

  batsmen[currentBatsman].balls += 1;
  bowlers[currentBowler].balls += 1;
  bowlers[currentBowler].wickets += 1;

  alert(`${currentBatsman} is OUT! Please select the next batsman.`);
  currentBatsman = "";
  document.getElementById("current-batsman").innerText = "None";

  checkOverComplete();
  updateUI();
}

// Alert when 6 legal balls are completed
function checkOverComplete() {
  if (totalLegalBalls > 0 && totalLegalBalls % 6 === 0) {
    setTimeout(() => {
      alert("Over Complete! Please select the bowler for the next over.");
    }, 100);
  }
}

// Update scoreboard and tables on screen
function updateUI() {
  document.getElementById("runs").innerText = totalRuns;
  document.getElementById("wickets").innerText = totalWickets;
  document.getElementById("overs").innerText = formatOvers(totalLegalBalls);

  // Update batsmen table
  const batBody = document.getElementById("batsman-table-body");
  batBody.innerHTML = "";
  for (const name in batsmen) {
    const b = batsmen[name];
    batBody.innerHTML += `
      <tr>
        <td><strong>${name}</strong></td>
        <td>${b.runs}</td>
        <td>${b.balls}</td>
        <td>${b.fours}</td>
        <td>${b.sixes}</td>
      </tr>
    `;
  }

  // Update bowlers table
  const bowlBody = document.getElementById("bowler-table-body");
  bowlBody.innerHTML = "";
  for (const name in bowlers) {
    const bw = bowlers[name];
    bowlBody.innerHTML += `
      <tr>
        <td><strong>${name}</strong></td>
        <td>${formatOvers(bw.balls)}</td>
        <td>${bw.runs}</td>
        <td>${bw.wickets}</td>
      </tr>
    `;
  }
}

// Reset the entire match
function resetMatch() {
  if (!confirm("Are you sure you want to reset the entire match?")) return;

  totalRuns = 0;
  totalWickets = 0;
  totalLegalBalls = 0;
  currentBatsman = "";
  currentBowler = "";
  batsmen = {};
  bowlers = {};

  document.getElementById("current-batsman").innerText = "None";
  document.getElementById("current-bowler").innerText = "None";
  updateUI();
}