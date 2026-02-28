/* ============================================================
   IPL SCORE & WIN PREDICTOR — app.js
   Complete prediction engine with real team data & algorithms
============================================================ */

// ===================== IPL TEAM DATA =====================
const IPL_TEAMS = {
  MI:  { name: "Mumbai Indians",         short: "MI",  color: "#1E5BC6", avgScore: 178, ppAvg: 55, midAvg: 75, deathAvg: 48, winPct: 58, homeAdvantage: 1.04, recentForm: ["W","W","L","W","L"], titles: 5 },
  CSK: { name: "Chennai Super Kings",    short: "CSK", color: "#F7C00A", avgScore: 172, ppAvg: 50, midAvg: 74, deathAvg: 48, winPct: 56, homeAdvantage: 1.06, recentForm: ["W","L","W","W","W"], titles: 5 },
  RCB: { name: "Royal Challengers B'lore",short:"RCB", color: "#EC1C24", avgScore: 174, ppAvg: 54, midAvg: 72, deathAvg: 48, winPct: 46, homeAdvantage: 1.03, recentForm: ["L","W","L","W","W"], titles: 0 },
  KKR: { name: "Kolkata Knight Riders",  short: "KKR", color: "#3A225D", avgScore: 167, ppAvg: 50, midAvg: 71, deathAvg: 46, winPct: 50, homeAdvantage: 1.05, recentForm: ["W","W","W","L","W"], titles: 3 },
  DC:  { name: "Delhi Capitals",         short: "DC",  color: "#282968", avgScore: 163, ppAvg: 48, midAvg: 70, deathAvg: 45, winPct: 47, homeAdvantage: 1.02, recentForm: ["L","L","W","W","L"], titles: 0 },
  PBKS:{ name: "Punjab Kings",           short: "PBKS",color: "#AA4545", avgScore: 165, ppAvg: 52, midAvg: 68, deathAvg: 45, winPct: 44, homeAdvantage: 1.01, recentForm: ["W","L","L","W","L"], titles: 1 },
  RR:  { name: "Rajasthan Royals",       short: "RR",  color: "#EA1A85", avgScore: 169, ppAvg: 51, midAvg: 72, deathAvg: 46, winPct: 50, homeAdvantage: 1.03, recentForm: ["W","W","L","L","W"], titles: 1 },
  SRH: { name: "Sunrisers Hyderabad",    short: "SRH", color: "#F26522", avgScore: 166, ppAvg: 51, midAvg: 69, deathAvg: 46, winPct: 49, homeAdvantage: 1.02, recentForm: ["L","W","W","L","W"], titles: 1 },
  GT:  { name: "Gujarat Titans",         short: "GT",  color: "#1B2133", avgScore: 171, ppAvg: 52, midAvg: 73, deathAvg: 46, winPct: 61, homeAdvantage: 1.04, recentForm: ["W","L","W","W","L"], titles: 2 },
  LSG: { name: "Lucknow Super Giants",   short: "LSG", color: "#A72056", avgScore: 164, ppAvg: 49, midAvg: 70, deathAvg: 45, winPct: 52, homeAdvantage: 1.02, recentForm: ["L","W","W","L","W"], titles: 0 },
};

// Key players per team
const TEAM_PLAYERS = {
  MI:  ["Rohit Sharma","Hardik Pandya","Suryakumar Yadav","Jasprit Bumrah","Ishan Kishan"],
  CSK: ["MS Dhoni","Ruturaj Gaikwad","Devon Conway","Deepak Chahar","Ravindra Jadeja"],
  RCB: ["Virat Kohli","Faf du Plessis","Glenn Maxwell","Mohammed Siraj","Dinesh Karthik"],
  KKR: ["Shreyas Iyer","Andre Russell","Venkatesh Iyer","Sunil Narine","Rinku Singh"],
  DC:  ["Prithvi Shaw","David Warner","Axar Patel","Anrich Nortje","Ricky Bhui"],
  PBKS:["Shikhar Dhawan","Jonny Bairstow","Sam Curran","Arshdeep Singh","Liam Livingstone"],
  RR:  ["Sanju Samson","Jos Buttler","Shimron Hetmyer","Yuzvendra Chahal","Ravichandran Ashwin"],
  SRH: ["Aiden Markram","Travis Head","Heinrich Klaasen","Bhuvneshwar Kumar","Pat Cummins"],
  GT:  ["Hardik Pandya","Shubman Gill","Wriddhiman Saha","Mohammed Shami","Rashid Khan"],
  LSG: ["KL Rahul","Quinton de Kock","Marcus Stoinis","Avesh Khan","Deepak Hooda"],
};

// H2H records [team1_wins, team2_wins, last5] (last5: W=team1 win, L=team2 win)
const H2H = {
  "MI-CSK":  [20, 19, ["W","L","W","W","L"]],
  "MI-RCB":  [18, 14, ["W","W","L","W","W"]],
  "MI-KKR":  [16, 13, ["L","W","L","W","W"]],
  "MI-DC":   [17, 10, ["W","W","W","L","W"]],
  "MI-PBKS": [14, 10, ["W","L","W","W","L"]],
  "MI-RR":   [15, 12, ["L","W","W","L","W"]],
  "MI-SRH":  [14, 10, ["W","W","L","W","W"]],
  "MI-GT":   [4, 5, ["L","L","W","L","W"]],
  "MI-LSG":  [3, 4, ["L","W","L","L","W"]],
  "CSK-RCB": [22, 13, ["W","W","L","W","W"]],
  "CSK-KKR": [15, 18, ["L","L","W","L","W"]],
  "CSK-DC":  [14, 11, ["W","L","W","W","L"]],
  "CSK-PBKS":[ 12, 9,["W","W","W","L","W"]],
  "CSK-RR":  [14, 13, ["L","W","W","L","W"]],
  "CSK-SRH": [12, 11, ["W","L","W","W","L"]],
  "CSK-GT":  [4, 3, ["W","L","W","L","L"]],
  "CSK-LSG": [5, 2, ["W","W","L","W","W"]],
  "RCB-KKR": [12, 16, ["L","L","W","L","L"]],
  "RCB-DC":  [15, 12, ["W","L","W","W","L"]],
  "RCB-PBKS":[13, 9, ["W","L","W","L","W"]],
  "RCB-RR":  [11, 14, ["L","W","L","L","W"]],
  "RCB-SRH": [11, 12, ["W","W","L","L","W"]],
  "RCB-GT":  [2, 5, ["L","L","L","W","L"]],
  "RCB-LSG": [3, 4, ["L","W","L","W","L"]],
  "KKR-DC":  [14, 12, ["W","W","L","W","W"]],
  "KKR-PBKS":[15, 11, ["W","L","W","W","W"]],
  "KKR-RR":  [12, 11, ["W","L","L","W","W"]],
  "KKR-SRH": [11, 10, ["L","W","W","W","L"]],
  "KKR-GT":  [2, 3, ["L","L","W","L","W"]],
  "KKR-LSG": [5, 3, ["W","W","W","L","W"]],
  "DC-PBKS": [10, 10, ["L","W","W","L","W"]],
  "DC-RR":   [10, 12, ["L","L","W","L","W"]],
  "DC-SRH":  [10, 11, ["W","L","L","W","L"]],
  "DC-GT":   [2, 4, ["L","L","L","W","L"]],
  "DC-LSG":  [3, 4, ["W","L","L","W","L"]],
  "PBKS-RR": [10, 12, ["L","W","L","L","W"]],
  "PBKS-SRH":[10, 10, ["W","W","L","W","L"]],
  "PBKS-GT": [1, 3, ["L","L","L","W","L"]],
  "PBKS-LSG":[4, 3, ["W","L","W","W","L"]],
  "RR-SRH":  [11, 12, ["W","L","L","L","W"]],
  "RR-GT":   [3, 3, ["W","L","W","L","W"]],
  "RR-LSG":  [4, 3, ["W","L","W","W","L"]],
  "SRH-GT":  [3, 3, ["L","W","L","W","W"]],
  "SRH-LSG": [4, 2, ["W","W","L","W","L"]],
  "GT-LSG":  [4, 3, ["W","L","W","W","L"]],
};

// Venues
const VENUES = [
  "Wankhede Stadium, Mumbai",
  "M. Chinnaswamy Stadium, Bengaluru",
  "MA Chidambaram Stadium, Chennai",
  "Eden Gardens, Kolkata",
  "Arun Jaitley Stadium, Delhi",
  "Punjab Cricket Association Stadium, Mohali",
  "Sawai Mansingh Stadium, Jaipur",
  "Rajiv Gandhi International Stadium, Hyderabad",
  "Narendra Modi Stadium, Ahmedabad",
  "BRSABV Ekana Cricket Stadium, Lucknow",
  "Dr DY Patil Sports Academy, Mumbai",
  "Brabourne Stadium, Mumbai",
  "Dubai International Stadium",
  "Abu Dhabi Cricket Stadium",
  "Sheikh Zayed Cricket Stadium",
];

// Venue difficulty (batting friendliness factor)
const VENUE_FACTOR = {
  "Wankhede Stadium, Mumbai": 1.06,
  "M. Chinnaswamy Stadium, Bengaluru": 1.08,
  "MA Chidambaram Stadium, Chennai": 0.95,
  "Eden Gardens, Kolkata": 1.01,
  "Arun Jaitley Stadium, Delhi": 1.03,
  "Punjab Cricket Association Stadium, Mohali": 1.04,
  "Sawai Mansingh Stadium, Jaipur": 1.02,
  "Rajiv Gandhi International Stadium, Hyderabad": 1.00,
  "Narendra Modi Stadium, Ahmedabad": 1.02,
  "BRSABV Ekana Cricket Stadium, Lucknow": 0.98,
  "Dr DY Patil Sports Academy, Mumbai": 1.04,
  "Brabourne Stadium, Mumbai": 1.02,
  "Dubai International Stadium": 0.97,
  "Abu Dhabi Cricket Stadium": 0.95,
  "Sheikh Zayed Cricket Stadium": 0.96,
};

// Team home venues
const HOME_VENUES = {
  MI: "Wankhede Stadium, Mumbai",
  CSK: "MA Chidambaram Stadium, Chennai",
  RCB: "M. Chinnaswamy Stadium, Bengaluru",
  KKR: "Eden Gardens, Kolkata",
  DC: "Arun Jaitley Stadium, Delhi",
  PBKS: "Punjab Cricket Association Stadium, Mohali",
  RR: "Sawai Mansingh Stadium, Jaipur",
  SRH: "Rajiv Gandhi International Stadium, Hyderabad",
  GT: "Narendra Modi Stadium, Ahmedabad",
  LSG: "BRSABV Ekana Cricket Stadium, Lucknow",
};

// ===================== INIT =====================
function init() {
  populateDropdowns();
  createParticles();
  populateTeamStats();
  animateHero();
}

function populateDropdowns() {
  const teamKeys = Object.keys(IPL_TEAMS);
  const dropdowns = ["batting-team","bowling-team","win-team1","win-team2","h2h-team1","h2h-team2","toss-winner"];

  dropdowns.forEach(id => {
    const sel = document.getElementById(id);
    teamKeys.forEach(k => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = IPL_TEAMS[k].name;
      sel.appendChild(opt);
    });
  });

  VENUES.forEach(v => {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    document.getElementById("venue").appendChild(opt);
  });

  // Listeners
  document.getElementById("batting-team").addEventListener("change", function() {
    updateBadge("bat-badge", this.value);
    updatePlayerChips(this.value);
  });
  document.getElementById("bowling-team").addEventListener("change", function() {
    updateBadge("bowl-badge", this.value);
  });
}

function updateBadge(badgeId, teamKey) {
  const badge = document.getElementById(badgeId);
  if (teamKey && IPL_TEAMS[teamKey]) {
    badge.textContent = teamKey;
    badge.style.background = `linear-gradient(135deg, ${IPL_TEAMS[teamKey].color}, #000)`;
    badge.style.color = '#fff';
  } else {
    badge.textContent = "?";
    badge.style.background = "";
    badge.style.color = "#000";
  }
}

function updatePlayerChips(teamKey) {
  const container = document.getElementById("player-chips");
  container.innerHTML = "";
  if (!teamKey || !TEAM_PLAYERS[teamKey]) return;
  TEAM_PLAYERS[teamKey].forEach(player => {
    const chip = document.createElement("div");
    chip.className = "player-chip active";
    chip.textContent = player;
    chip.onclick = () => chip.classList.toggle("active");
    container.appendChild(chip);
  });
}

// ===================== SCORE PREDICTOR =====================
function predictScore() {
  const btn = document.getElementById("score-predict-btn");
  const batTeam = document.getElementById("batting-team").value;
  const bowlTeam = document.getElementById("bowling-team").value;
  const venue = document.getElementById("venue").value;
  const tossWinner = document.getElementById("toss-winner").value;
  const tossDecision = document.getElementById("toss-decision").value;
  const pitch = document.getElementById("pitch-type").value;
  const weather = document.getElementById("weather").value;
  const stage = document.getElementById("match-stage").value;

  if (!batTeam || !bowlTeam) {
    shakeButton(btn);
    showToast("Please select both teams!");
    return;
  }
  if (batTeam === bowlTeam) {
    showToast("Teams must be different!");
    return;
  }

  // Loading state
  btn.classList.add("loading");
  btn.querySelector("span:nth-child(2)").textContent = "Predicting...";

  setTimeout(() => {
    const result = computeScore(batTeam, bowlTeam, venue, tossWinner, tossDecision, pitch, weather, stage);
    displayScoreResult(batTeam, result);
    btn.classList.remove("loading");
    btn.querySelector("span:nth-child(2)").textContent = "Predict Score";
  }, 1500);
}

function computeScore(batTeam, bowlTeam, venue, tossWinner, tossDecision, pitch, weather, stage) {
  const bat = IPL_TEAMS[batTeam];
  const bowl = IPL_TEAMS[bowlTeam];

  // Base score from batting team average
  let base = bat.avgScore;

  // Bowl team bowling strength modifier (inverse of their win%)
  const bowlMod = 1 - ((bowl.winPct - 44) / 200); // slight negative from strong bowling teams

  // Venue factor
  const vFactor = venue ? (VENUE_FACTOR[venue] || 1.0) : 1.0;

  // Pitch
  const pitchMod = { batting: 1.06, balanced: 1.0, bowling: 0.93 }[pitch] || 1.0;

  // Weather
  const weatherMod = { clear: 1.02, cloudy: 0.97, humid: 1.04, windy: 0.98 }[weather] || 1.0;

  // Toss advantage
  let tossMod = 1.0;
  if (tossWinner === batTeam) {
    tossMod = tossDecision === 'bat' ? 1.03 : 0.98;
  } else if (tossWinner === bowlTeam) {
    tossMod = tossDecision === 'field' ? 1.04 : 0.97; // chase side chose field = advantage
  }

  // Home advantage
  let homeMod = 1.0;
  if (venue && HOME_VENUES[batTeam] === venue) homeMod = bat.homeAdvantage;

  // Stage pressure
  const stageMod = { league: 1.0, playoff: 1.02, final: 1.04 }[stage] || 1.0;

  // Active players bonus
  const chips = document.querySelectorAll(".player-chip.active");
  const totalPlayers = document.querySelectorAll(".player-chip").length || 5;
  const activeRatio = chips.length / totalPlayers;
  const playerMod = 0.92 + (activeRatio * 0.1);

  // Final computation
  const finalBase = base * bowlMod * vFactor * pitchMod * weatherMod * tossMod * homeMod * stageMod * playerMod;

  const low  = Math.round(finalBase - 8);
  const high = Math.round(finalBase + 8);

  // Phase breakdown based on team profile
  const ppFactor  = vFactor * pitchMod * weatherMod;
  const ppLow  = Math.round(bat.ppAvg  * ppFactor * playerMod - 3);
  const ppHigh = Math.round(bat.ppAvg  * ppFactor * playerMod + 3);
  const midLow  = Math.round(bat.midAvg * bowlMod * playerMod - 4);
  const midHigh = Math.round(bat.midAvg * bowlMod * playerMod + 4);
  const deathLow  = Math.round(bat.deathAvg * stageMod * playerMod - 4);
  const deathHigh = Math.round(bat.deathAvg * stageMod * playerMod + 4);

  // Build key factors
  const factors = [];
  if (vFactor > 1.03) factors.push({ text: "High-scoring venue 🏟️", type: "pos" });
  else if (vFactor < 0.97) factors.push({ text: "Bowling-friendly venue 🎳", type: "neg" });
  if (pitchMod > 1.0) factors.push({ text: "Batting-friendly pitch ✅", type: "pos" });
  else if (pitchMod < 1.0) factors.push({ text: "Difficult pitch surface ⚠️", type: "neg" });
  if (weatherMod > 1.0) factors.push({ text: "Dew expected tonight 💧", type: "pos" });
  else if (weatherMod < 1.0) factors.push({ text: "Overcast helps swing 🌥️", type: "neg" });
  if (tossMod > 1.02) factors.push({ text: "Toss advantage to batting side 🪙", type: "pos" });
  else if (tossMod < 0.98) factors.push({ text: "Toss disadvantage for batting", type: "neg" });
  if (homeMod > 1.0) factors.push({ text: "Home ground advantage 🏠", type: "pos" });
  if (stageMod > 1.0) factors.push({ text: "High-stakes match pressure 🔥", type: "pos" });
  factors.push({ text: `${bowl.name} win%: ${bowl.winPct}%`, type: "neu" });
  factors.push({ text: `${bat.name} avg: ${bat.avgScore}`, type: "neu" });
  if (activeRatio < 0.6) factors.push({ text: "Key players missing ☠️", type: "neg" });

  return { low, high, ppLow, ppHigh, midLow, midHigh, deathLow, deathHigh, factors };
}

function displayScoreResult(batTeam, r) {
  const resultDiv = document.getElementById("score-result");
  resultDiv.style.display = "block";
  resultDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });

  document.getElementById("res-batting-team").textContent = IPL_TEAMS[batTeam].name;
  document.getElementById("pred-score").textContent = `${r.low} – ${r.high}`;
  document.getElementById("pp-score").textContent = `${r.ppLow}–${r.ppHigh}`;
  document.getElementById("mid-score").textContent = `${r.midLow}–${r.midHigh}`;
  document.getElementById("death-score").textContent = `${r.deathLow}–${r.deathHigh}`;

  const kfList = document.getElementById("kf-list");
  kfList.innerHTML = "";
  r.factors.forEach(f => {
    const tag = document.createElement("span");
    tag.className = `kf-tag kf-${f.type}`;
    tag.textContent = f.text;
    kfList.appendChild(tag);
  });
}

// ===================== WIN PREDICTOR =====================
let currentTab = "batting";

function switchTab(tab) {
  currentTab = tab;
  document.getElementById("tab-batting").classList.toggle("active", tab === "batting");
  document.getElementById("tab-chasing").classList.toggle("active", tab === "chasing");
  document.getElementById("tab-batting-content").style.display = tab === "batting" ? "block" : "none";
  document.getElementById("tab-chasing-content").style.display = tab === "chasing" ? "block" : "none";
}

function predictWin() {
  const btn = document.getElementById("win-predict-btn");
  const t1 = document.getElementById("win-team1").value;
  const t2 = document.getElementById("win-team2").value;

  if (!t1 || !t2) { shakeButton(btn); showToast("Please select both teams!"); return; }
  if (t1 === t2) { showToast("Teams must be different!"); return; }

  btn.classList.add("loading");
  btn.querySelector("span:nth-child(2)").textContent = "Calculating...";

  setTimeout(() => {
    const result = computeWinProb(t1, t2);
    displayWinResult(t1, t2, result);
    btn.classList.remove("loading");
    btn.querySelector("span:nth-child(2)").textContent = "Calculate Win Probability";
  }, 1400);
}

function computeWinProb(t1Key, t2Key) {
  const t1 = IPL_TEAMS[t1Key];
  const t2 = IPL_TEAMS[t2Key];

  let t1Prob, rrr, crr, ballsLeft, verdict, momentum;
  let rpoVal = "—", crrVal = "—", ballsVal = "—";

  if (currentTab === "batting") {
    // 1st innings — predict if team 1's current total will be defendable
    const currScore = parseFloat(document.getElementById("curr-score").value) || 0;
    const currWickets = parseInt(document.getElementById("curr-wickets").value) || 0;
    const currOvers = parseFloat(document.getElementById("curr-overs").value) || 0;

    if (currScore === 0 && currOvers === 0) {
      // Pre-match prediction based purely on team stats
      const h2hKey = getH2HKey(t1Key, t2Key);
      const h2hData = H2H[h2hKey];
      let h2hBias = 0;
      if (h2hData) {
        const totalH2H = h2hData[0] + h2hData[1];
        const t1H2H = (h2hKey.startsWith(t1Key)) ? h2hData[0] : h2hData[1];
        h2hBias = (t1H2H / totalH2H - 0.5) * 10;
      }
      t1Prob = 50 + (t1.winPct - t2.winPct) / 2 + h2hBias + formScore(t1) - formScore(t2);
      verdict = `Pre-match estimate — ${t1.name} slight ${t1Prob > 50 ? 'favourite' : 'underdog'}`;
    } else {
      const oversCompleted = Math.floor(currOvers) + (currOvers % 1) / 0.6;
      crr = oversCompleted > 0 ? (currScore / oversCompleted) : 0;
      crrVal = crr.toFixed(2);

      // Projected total
      const projTotal = currScore + estimateRemainingRuns(currScore, currWickets, oversCompleted, t1);
      ballsLeft = Math.round((20 - oversCompleted) * 6);
      ballsVal = ballsLeft.toString();

      // Win prob: based on projected score vs avg chasing team
      const avgChaseTarget = t2.avgScore;
      const projAdvantage = projTotal - avgChaseTarget;
      t1Prob = 50 + (projAdvantage / 2) - (currWickets * 2.5) + (crr - 8) * 3;
      t1Prob = clamp(t1Prob, 5, 95);
      verdict = `${t1.name} on track for ${Math.round(projTotal)} — ${t1Prob > 60 ? 'Strong' : t1Prob > 45 ? 'Competitive' : 'Below par'} total`;
    }

    momentum = t1Prob;
  } else {
    // Chasing — classic win probability
    const target = parseInt(document.getElementById("target-score").value) || 0;
    const chaseScore = parseInt(document.getElementById("chase-score").value) || 0;
    const chaseWickets = parseInt(document.getElementById("chase-wickets").value) || 0;
    const chaseOvers = parseFloat(document.getElementById("chase-overs").value) || 0;

    if (!target) { showToast("Please enter a target score!"); return null; }

    const oversCompleted = Math.floor(chaseOvers) + (chaseOvers % 1) / 0.6;
    const oversRemaining = 20 - oversCompleted;
    const ballsRemaining = Math.round(oversRemaining * 6);
    const required = target - chaseScore;

    rrr = oversRemaining > 0 ? required / oversRemaining : 999;
    crr = oversCompleted > 0 ? chaseScore / oversCompleted : 0;
    crrVal = crr.toFixed(2);
    rpoVal = rrr.toFixed(2);
    ballsVal = ballsRemaining.toString();
    ballsLeft = ballsRemaining;

    // Win probability for chaser (t2 is chasing)
    const wicketsRemaining = 10 - chaseWickets;
    const rrrDiff = rrr - crr;

    // Base probability
    let chasePct = 50;
    chasePct -= rrrDiff * 4; // harder chase = lower prob
    chasePct += (wicketsRemaining - 5) * 3; // more wickets = higher prob
    chasePct += (t2.winPct - 50) * 0.3; // team quality
    // Form factor
    chasePct += formScore(t2) - formScore(t1);
    chasePct = clamp(chasePct, 3, 97);

    const t2Prob = chasePct;
    t1Prob = 100 - t2Prob; // t1 defending

    if (rrr > 15) verdict = "Target looks beyond reach — ${t1.name} in command";
    else if (rrr > 12) verdict = `Stiff chase! ${t2.name} need something special`;
    else if (rrr > 10) verdict = `${t2.name} need above-average death hitting`;
    else if (rrr <= crr) verdict = `${t2.name} ahead of required rate! Comfortable chase`;
    else verdict = `Competitive chase — ${rrr.toFixed(1)} RRR, ${wicketsRemaining} wickets left`;

    // Replace ${ in verdict (template literal bug check)
    verdict = verdict.replace("${t1.name}", t1.name).replace("${t2.name}", t2.name);

    momentum = t1Prob; // t1 defending → t1Prob is defender's probability
  }

  return { t1Prob, t2Prob: 100 - t1Prob, rrr: rpoVal, crr: crrVal, balls: ballsVal, verdict, momentum };
}

function estimateRemainingRuns(currScore, wickets, oversCompleted, team) {
  const oversRemaining = 20 - oversCompleted;
  const wicketsRemaining = 10 - wickets;
  const wicketFactor = wicketsRemaining / 10;
  const phaseBoost = oversCompleted > 15 ? 1.1 : 1.0;
  return oversRemaining * (team.avgScore / 20) * wicketFactor * phaseBoost;
}

function formScore(team) {
  let score = 0;
  team.recentForm.forEach(r => { score += (r === "W" ? 2 : -1); });
  return score;
}

function displayWinResult(t1Key, t2Key, r) {
  if (!r) return;
  const t1 = IPL_TEAMS[t1Key];
  const t2 = IPL_TEAMS[t2Key];
  const resultDiv = document.getElementById("win-result");
  resultDiv.style.display = "block";
  resultDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });

  document.getElementById("win-logo-1").textContent = t1.short;
  document.getElementById("win-logo-1").style.background = `linear-gradient(135deg, ${t1.color}, #222)`;
  document.getElementById("win-logo-1").style.color = "#fff";
  document.getElementById("win-name-1").textContent = t1.name;
  document.getElementById("win-prob-1").textContent = Math.round(r.t1Prob) + "%";

  document.getElementById("win-logo-2").textContent = t2.short;
  document.getElementById("win-logo-2").style.background = `linear-gradient(135deg, ${t2.color}, #222)`;
  document.getElementById("win-logo-2").style.color = "#fff";
  document.getElementById("win-name-2").textContent = t2.name;
  document.getElementById("win-prob-2").textContent = Math.round(r.t2Prob) + "%";

  // Animate bar
  setTimeout(() => {
    document.getElementById("wm-fill").style.width = r.t1Prob + "%";
  }, 100);
  document.getElementById("wml-1").textContent = Math.round(r.t1Prob) + "%";
  document.getElementById("wml-2").textContent = Math.round(r.t2Prob) + "%";

  // Insights
  document.getElementById("ins-rpo-val").textContent = r.rrr;
  document.getElementById("ins-crr-val").textContent = r.crr;
  document.getElementById("ins-balls-val").textContent = r.balls;
  document.getElementById("ins-verdict-val").textContent = r.verdict;

  // Momentum bar
  setTimeout(() => {
    document.getElementById("mb-fill").style.width = r.momentum + "%";
  }, 200);
  document.getElementById("mb-t1").textContent = t1.short;
  document.getElementById("mb-t2").textContent = t2.short;
}

// ===================== TEAM STATS CARDS =====================
function populateTeamStats() {
  const grid = document.getElementById("stats-grid");
  Object.keys(IPL_TEAMS).forEach(key => {
    const team = IPL_TEAMS[key];
    const card = document.createElement("div");
    card.className = "team-stat-card";

    const formDots = team.recentForm.map(r => `<div class="fd ${r}"></div>`).join("");
    const winW = Math.round(team.winPct);

    card.innerHTML = `
      <div class="tsc-top">
        <div class="tsc-logo" style="background:linear-gradient(135deg,${team.color},#222);color:#fff;">
          ${team.short}
        </div>
        <div>
          <div class="tsc-name">${team.name}</div>
          <div class="tsc-city">${team.titles} IPL Title${team.titles !== 1 ? "s" : ""}</div>
        </div>
      </div>
      <div class="tsc-metrics">
        <div class="tsc-metric">
          <div class="tsc-mval" style="color:var(--accent-gold)">${team.avgScore}</div>
          <div class="tsc-mlabel">Avg Score</div>
        </div>
        <div class="tsc-metric">
          <div class="tsc-mval" style="color:var(--accent-green)">${winW}%</div>
          <div class="tsc-mlabel">Win Rate</div>
        </div>
        <div class="tsc-metric">
          <div class="tsc-mval" style="color:var(--accent-blue)">${team.ppAvg}</div>
          <div class="tsc-mlabel">PP Avg</div>
        </div>
      </div>
      <div class="form-dots">${formDots}</div>
    `;
    grid.appendChild(card);
  });
}

// ===================== H2H =====================
function updateH2H() {
  const t1 = document.getElementById("h2h-team1").value;
  const t2 = document.getElementById("h2h-team2").value;
  if (!t1 || !t2 || t1 === t2) { document.getElementById("h2h-result").style.display = "none"; return; }

  const key = getH2HKey(t1, t2);
  const data = H2H[key];
  if (!data) { document.getElementById("h2h-result").style.display = "none"; return; }

  const t1IsFirst = key.startsWith(t1);
  const t1Wins = t1IsFirst ? data[0] : data[1];
  const t2Wins = t1IsFirst ? data[1] : data[0];
  const last5  = t1IsFirst ? data[2] : data[2].map(r => r === "W" ? "L" : "W");
  const total  = t1Wins + t2Wins;
  const t1Fill = Math.round((t1Wins / total) * 100);

  const resultDiv = document.getElementById("h2h-result");
  resultDiv.style.display = "block";

  const team1 = IPL_TEAMS[t1];
  const team2 = IPL_TEAMS[t2];

  document.getElementById("h2h-logo1").textContent = team1.short;
  document.getElementById("h2h-logo1").style.cssText = `background:linear-gradient(135deg,${team1.color},#222);color:#fff;width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:800;margin:0 auto 0.5rem;font-family:var(--font-main);`;
  document.getElementById("h2h-name1").textContent = team1.name;
  document.getElementById("h2h-wins1").textContent = t1Wins;

  document.getElementById("h2h-logo2").textContent = team2.short;
  document.getElementById("h2h-logo2").style.cssText = `background:linear-gradient(135deg,${team2.color},#222);color:#fff;width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:800;margin:0 auto 0.5rem;font-family:var(--font-main);`;
  document.getElementById("h2h-name2").textContent = team2.name;
  document.getElementById("h2h-wins2").textContent = t2Wins;

  document.getElementById("h2h-total").textContent = `${total} Matches Played`;
  setTimeout(() => {
    document.getElementById("h2h-fill1").style.width = t1Fill + "%";
  }, 100);

  // Last 5
  const recentEl = document.getElementById("h2h-recent");
  recentEl.innerHTML = last5.map(r =>
    `<span class="h2h-result-chip ${r === "W" ? "T1" : "T2"}">${r === "W" ? team1.short : team2.short} Won</span>`
  ).join("");
}

function getH2HKey(t1, t2) {
  const teams = Object.keys(IPL_TEAMS);
  const i1 = teams.indexOf(t1);
  const i2 = teams.indexOf(t2);
  if (i1 < i2) return `${t1}-${t2}`;
  return `${t2}-${t1}`;
}

// ===================== PARTICLES =====================
function createParticles() {
  const container = document.getElementById("particles");
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = (5 + Math.random() * 10) + "s";
    p.style.animationDelay = (-Math.random() * 10) + "s";
    p.style.width = p.style.height = (1 + Math.random() * 3) + "px";
    p.style.opacity = (0.2 + Math.random() * 0.5).toString();
    container.appendChild(p);
  }
}

// ===================== HERO ANIMATION =====================
function animateHero() {
  const scores = ["186/4","172/6","198/3","163/7","181/4","205/3","158/8"];
  const probs  = [68, 42, 74, 31, 55, 81, 28];
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % scores.length;
    const scoreEl = document.getElementById("hero-score");
    const fillEl  = document.getElementById("hero-fill");
    scoreEl.style.opacity = "0";
    setTimeout(() => {
      scoreEl.textContent = scores[idx];
      scoreEl.style.opacity = "1";
      scoreEl.style.transition = "opacity 0.5s";
    }, 300);
    fillEl.style.width = probs[idx] + "%";
    fillEl.textContent = probs[idx] + "%";
  }, 3000);
}

// ===================== UTILITIES =====================
function clamp(val, min, max) { return Math.min(Math.max(val, min), max); }

function shakeButton(btn) {
  btn.style.animation = "shake 0.4s ease";
  setTimeout(() => btn.style.animation = "", 400);
}

function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.style.cssText = `
      position:fixed;bottom:30px;left:50%;transform:translateX(-50%);
      background:rgba(252,129,129,0.15);border:1px solid rgba(252,129,129,0.4);
      color:#fc8181;padding:12px 24px;border-radius:12px;font-size:0.9rem;
      font-weight:600;z-index:1000;backdrop-filter:blur(10px);
      animation:fadeSlideUp 0.3s ease;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => { toast.style.display = "none"; }, 3000);
}

// Shake keyframe via JS (since we can't inject @keyframes dynamically easily)
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-6px)}
    40%{transform:translateX(6px)}
    60%{transform:translateX(-4px)}
    80%{transform:translateX(4px)}
  }
`;
document.head.appendChild(shakeStyle);

// ===================== SMOOTH NAV =====================
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", function(e) {
    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});

// Handle Intersection Observer for nav active state
const sections = document.querySelectorAll(".section");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      document.querySelectorAll(".nav-link").forEach(l => {
        l.classList.toggle("active", l.getAttribute("href") === "#" + id);
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

// ===================== BOOT =====================
window.addEventListener("DOMContentLoaded", init);
