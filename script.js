const events = [
  "Tech Conference 2026",
  "Startup Meetup",
  "AI Workshop"
];

// Register
function register() {
  const name = regName.value;
  const email = regEmail.value;
  const password = regPassword.value;

  if (!name || !email || !password) {
    alert("All fields required");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  alert("Registration successful!");
  window.location.href = "login.html";
}

// Login
function login() {
  const email = loginEmail.value;
  const password = loginPassword.value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials");
  }
}

// Dashboard
if (document.getElementById("eventList")) {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "login.html";
  }

  const user = JSON.parse(localStorage.getItem("user"));
  welcome.innerText = `Welcome, ${user.name}`;

  events.forEach(event => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h4>${event}</h4><button onclick="registerEvent('${event}')">Register</button>`;
    eventList.appendChild(div);
  });
}

// Register Event
function registerEvent(eventName) {
  let myEvents = JSON.parse(localStorage.getItem("myEvents")) || [];
  if (!myEvents.includes(eventName)) {
    myEvents.push(eventName);
    localStorage.setItem("myEvents", JSON.stringify(myEvents));
    showMyEvents();
  }
}

// Show Registered Events
function showMyEvents() {
  myEvents.innerHTML = "";
  const events = JSON.parse(localStorage.getItem("myEvents")) || [];
  events.forEach(e => {
    const li = document.createElement("li");
    li.innerText = e;
    myEvents.appendChild(li);
  });
}

showMyEvents();

// Logout
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "home.html";
}
