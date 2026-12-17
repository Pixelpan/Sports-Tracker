// 1. INPUT DATA: Raw session logs (add more players or weeks here)
let sessionLogs = JSON.parse(localStorage.getItem("sessionLogs")) || [
  { player: "Maya", pos: "OH", week: "W1", attended: 1, kills: 14, err: 5, att: 36, aces: 3, serErr: 2 },
  { player: "Maya", pos: "OH", week: "W2", attended: 1, kills: 18, err: 4, att: 40, aces: 4, serErr: 1 },
  { player: "Chloe", pos: "MB", week: "W1", attended: 1, kills: 10, err: 2, att: 20, aces: 1, serErr: 1 },
  { player: "Chloe", pos: "MB", week: "W2", attended: 0, kills: 0, err: 0, att: 0, aces: 0, serErr: 0 },
  { player: "Elena", pos: "S", week: "W1", attended: 1, kills: 4, err: 1, att: 10, aces: 2, serErr: 0 },
  { player: "Elena", pos: "S", week: "W2", attended: 1, kills: 5, err: 1, att: 12, aces: 3, serErr: 1 },
  { player: "Chase", pos: "OH", week: "W1", attended: 0, kills: 0, err: 0, att: 0, aces: 0, serErr: 0 },
  { player: "Chase", pos: "OH", week: "W2", attended: 1, kills: 13, err: 6, att: 38, aces: 4, serErr: 3 },
  { player: "Mark", pos: "S", week: "W1", attended: 1, kills: 7, err: 4, att: 24, aces: 3, serErr: 2 },
  { player: "Mark", pos: "S", week: "W2", attended: 1, kills: 0, err: 0, att: 0, aces: 0, serErr: 0 },
  { player: "Michael", pos: "L", week: "W1", attended: 1, kills: 4, err: 1, att: 10, aces: 2, serErr: 1 },
  { player: "Michael", pos: "L", week: "W2", attended: 0, kills: 0, err: 0, att: 0, aces: 0, serErr: 0 }
];

document.querySelector(".add-player-btn").addEventListener("click", () => {
  let p = {}

  p.name = document.getElementById("name-adder").value.trim();
  p.pos = document.getElementById("position-adder").value.trim();
  p.week = document.getElementById("week-adder").value.trim();
  p.attended = document.getElementById("attended-adder").value.trim() || 0;
  p.kills = parseInt(document.getElementById("kills-adder").value.trim() || 0);
  p.err = parseInt(document.getElementById("err-adder").value.trim() || 0);
  p.att = parseInt(document.getElementById("att-adder").value.trim() || 0);
  p.aces = parseInt(document.getElementById("aces-adder").value.trim() || 0);
  p.serErr = parseInt(document.getElementById("serErr-adder").value.trim() || 0);

  if (p.attended === 'yes' || p.attended === 'Yes' || p.attended === 'y' || p.attended === 'YES') {
    p.attended = 1;
  } else if (p.attended === 'no' || p.attended === 'No' || p.attended === 'n' || p.attended === 'NO') {
    p.attended = 0;
  }

  if (p.name && p.pos && p.week) {
    sessionLogs.push({ player: p.name, pos: p.pos, week: p.week, attended: p.attended, kills: p.kills, err: p.err, att: p.att, aces: p.aces, serErr: p.serErr });
    localStorage.setItem("sessionLogs", JSON.stringify(sessionLogs));
    renderStats();
    // Clear input fields
    document.querySelectorAll(".data-input").forEach(input => input.value = "");
    console.log(sessionLogs);
  } else {
    alert("Please fill in Name, Position, and Week.");
  }
});

// 2. MANIPULATION: choose which logs to display (all, filtered by week, or deletion) 
let chosenSessionLogs = sessionLogs;

document.getElementById("apply-filter-btn").addEventListener("click", () => {
    const weekInput = document.getElementById("week-filter-input").value.trim();
    if (weekInput) {
      chosenSessionLogs = sessionLogs.filter(log => log.week === weekInput);
    }
    renderStats();
});

document.getElementById("clear-filter-btn").addEventListener("click", () => {
    chosenSessionLogs = sessionLogs;
    document.getElementById("week-filter-input").value = "";
    renderStats();
});

document.getElementById("reset-btn").addEventListener("click", () => {
  if (confirm("Are you sure you want to reset all data?")) {
    sessionLogs = [];
    localStorage.removeItem("sessionLogs");
    chosenSessionLogs = sessionLogs;
    renderStats();
  }
});

document.getElementById("delete-player-btn").addEventListener("click", () => {
  const playerInput = document.getElementById("delete-player-input").value.trim();

  if (playerInput) {
    sessionLogs = sessionLogs.filter(log => log.player !== playerInput);
    localStorage.setItem("sessionLogs", JSON.stringify(sessionLogs));
    chosenSessionLogs = sessionLogs;
    renderStats();

    document.getElementById("delete-player-input").value = "";
  } else {
    alert("Please enter a player name to delete.");
  }
});

document.getElementById("delete-week-btn").addEventListener("click", () => {
  const weekInput = document.getElementById("delete-week-input").value.trim();

  if (weekInput) {
    sessionLogs = sessionLogs.filter(log => log.week !== weekInput);
    localStorage.setItem("sessionLogs", JSON.stringify(sessionLogs));
    chosenSessionLogs = sessionLogs;
    renderStats();

    document.getElementById("delete-week-input").value = "";
  } else {
    alert("Please enter a week to delete.");
  }
});

document.getElementById("delete-player-week-btn").addEventListener("click", () => {
  const playerInput = document.getElementById("delete-player-input").value.trim();
  const weekInput = document.getElementById("delete-week-input").value.trim();

  if (playerInput && weekInput) {
    sessionLogs = sessionLogs.filter(log => !(log.player === playerInput && log.week === weekInput));
    localStorage.setItem("sessionLogs", JSON.stringify(sessionLogs));
    chosenSessionLogs = sessionLogs;
    renderStats();

    document.getElementById("delete-player-input").value = "";
    document.getElementById("delete-week-input").value = "";
  } else {
    alert("Please enter both a player name and a week to delete.");
  }
});

// 3. MATH: Group logs by player and sum their totals
function renderStats() {
  const grouped = {};
  for (const row of chosenSessionLogs) {
    if (!grouped[row.player]) {
      grouped[row.player] = {
        player: row.player, pos: row.pos,
        totalSessions: 0, attended: 0,
        kills: 0, err: 0, att: 0,
        aces: 0, serErr: 0
      };
    }
    const p = grouped[row.player];
    p.totalSessions += 1;
    p.attended += row.attended;
    p.kills += row.kills;
    p.err += row.err;
    p.att += row.att;
    p.aces += row.aces;
    p.serErr += row.serErr;
  }

  // 4. OUTPUT: Calculate percentages and render rows into the HTML table
  let tbody = document.getElementById("summary-body");
  tbody.innerHTML = "";
  Object.values(grouped).forEach(p => {
    const hitPct = p.att > 0 ? ((p.kills - p.err) / p.att).toFixed(3) : "0.000";
    const attPct = Math.round((p.attended / p.totalSessions) * 100);
    const hitClass = Number(hitPct) >= 0.25 ? "good" : "warn";

    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td><strong>${p.player}</strong></td>
        <td>${p.pos}</td>
        <td>${p.attended}/${p.totalSessions} (${attPct}%)</td>
        <td>${p.kills} / ${p.err} / ${p.att}</td>
        <td class="${hitClass}">${hitPct}</td>
        <td>${p.aces} / ${p.serErr}</td>
      `;
    tbody.appendChild(tr);
  });
}

renderStats();