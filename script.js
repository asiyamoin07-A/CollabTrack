let user, role, team, project;
let data = {};

function login() {
  user = document.getElementById("username").value;
  role = document.getElementById("roleSelect").value;
  team = document.getElementById("teamInput").value;
  project = document.getElementById("projectInput").value;

  if (!user || !team || !project) {
    alert("Please fill all fields");
    return;
  }

  document.getElementById("headerInfo").innerText =
    `${project} | ${team}`;

  data = JSON.parse(localStorage.getItem(team)) || {
    project: project,
    members: {},
    reports: {}
  };

  document.getElementById("loginBox").classList.add("hidden");

  if (role === "leader") {
    document.getElementById("leaderDashboard").classList.remove("hidden");
    renderMembers();
  } else {
    document.getElementById("memberDashboard").classList.remove("hidden");
  }

  localStorage.setItem(team, JSON.stringify(data));
}

function addMember() {
  const name = document.getElementById("memberName").value;
  if (!name) return;

  data.members[name] = true;
  localStorage.setItem(team, JSON.stringify(data));
  document.getElementById("memberName").value = "";
  renderMembers();
}

function renderMembers() {
  const list = document.getElementById("memberList");
  list.innerHTML = "";

  Object.keys(data.members).forEach(name => {
    const li = document.createElement("li");
    li.innerText = name;
    li.onclick = () => showMember(name);
    list.appendChild(li);
  });
}

function submitReport() {
  const week = document.getElementById("weekSelect").value;
  const text = document.getElementById("report").value;

  if (!text) {
    alert("Write your report");
    return;
  }

  if (!data.reports[user]) data.reports[user] = {};
  if (data.reports[user][week]) {
    alert("Already submitted for this week");
    return;
  }

  data.reports[user][week] = text;
  localStorage.setItem(team, JSON.stringify(data));
  document.getElementById("report").value = "";
  alert("Report submitted successfully");
}

function showMember(name) {
  const details = document.getElementById("memberDetails");
  const reports = data.reports[name] || {};

  details.innerHTML = `<h3>${name}'s Weekly Reports</h3>`;

  let completed = Object.keys(reports).length;

  for (let w in reports) {
    details.innerHTML += `<p><b>Week ${w}:</b> ${reports[w]}</p>`;
  }

  drawChart(completed);
}

function drawChart(completedWeeks) {
  const ctx = document.getElementById("chart").getContext("2d");
  ctx.clearRect(0, 0, 300, 300);

  let angle = (completedWeeks / 4) * 2 * Math.PI;

  ctx.fillStyle = "#c97b6a";
  ctx.beginPath();
  ctx.moveTo(150, 150);
  ctx.arc(150, 150, 100, 0, angle);
  ctx.fill();

  ctx.fillStyle = "#eee";
  ctx.beginPath();
  ctx.moveTo(150, 150);
  ctx.arc(150, 150, 100, angle, 2 * Math.PI);
  ctx.fill();
}
