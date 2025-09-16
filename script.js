// ================== Helper functions ==================

// Get all users from localStorage
function getUsers() {
  // Parse JSON string into object OR return empty object if no users
  return JSON.parse(localStorage.getItem("users")) || {};
}

// Save all users back to localStorage
function saveUsers(users) {
  // Convert JS object into JSON string and store
  localStorage.setItem("users", JSON.stringify(users));
}

// Get the currently logged-in user
function getCurrentUser() {
  return localStorage.getItem("currentUser");
}

// Set the current user (after login)
function setCurrentUser(username) {
  localStorage.setItem("currentUser", username);
}

// Clear the current user (logout)
function clearCurrentUser() {
  localStorage.removeItem("currentUser");
}

// ================== Signup Page Logic ==================
if (document.getElementById("Sign")) {
  // Only run this code if the signup button exists on the page
  document.getElementById("Sign").addEventListener("click", function (e) {
    e.preventDefault(); // stop form from refreshing the page

    // Read values typed by user
    const username = document.getElementById("signup-username").value.trim();
    const password = document.getElementById("signup-password").value.trim();

    // If fields are empty, show warning
    if (!username || !password) {
      alert("⚠ Please fill in all fields!");
      return;
    }

    let users = getUsers(); // load existing users from localStorage

    // If username already exists, stop
    if (users[username]) {
      alert("⚠ Username already exists!");
      return;
    }

    // Create new user with password and empty notes
    users[username] = { password: password, notes: [] };

    // Save users back to localStorage
    saveUsers(users);

    // Tell user and redirect to login page
    alert("✅ Signup successful! Please login.");
    window.location.href = "login.html";
  });
}

// ================== Login Page Logic ==================
if (document.getElementById("log")) {
  // Only run this code if login button exists on the page
  document.getElementById("log").addEventListener("click", function (e) {
    e.preventDefault(); // prevent refresh

    // Read login values
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    let users = getUsers(); // load all users

    // If user exists and password matches → login success
    if (users[username] && users[username].password === password) {
      setCurrentUser(username); // save current user
      window.location.href = "index.html"; // go to notes page
    } else {
      // Otherwise show error
      alert("❌ Invalid username or password");
    }
  });
}

// ================== Notes Section Logic ==================
if (document.getElementById("note-section")) {
  const noteForm = document.getElementById("note-section"); // form for adding notes
  const notesList = document.getElementById("notes-list"); // container to show notes
  const authSection = document.getElementById("auth"); // signup area

  const currentUser = getCurrentUser(); // check who is logged in

  // Decide which section to show
  if (currentUser) {
    // If logged in → hide signup, show notes
    authSection.style.display = "none";
    noteForm.style.display = "flex";
    noteForm.style.opacity="100%";
    renderNotes(); // load and show notes
  } else {
    // If not logged in → hide notes, show signup
    noteForm.style.display = "none";
    authSection.style.display = "block";
  }

  // Handle Add Note button
  document.getElementById("add-note").addEventListener("click", function (e) {
    e.preventDefault(); // stop form refresh

    // Get note values
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();

    // If empty → stop
    if (!title || !description) {
      alert("⚠ Please fill all fields!");
      return;
    }

    // Add note to current user
    let users = getUsers();
    let user = getCurrentUser();
    users[user].notes.push({ title, description });
    saveUsers(users);

    // Reset form and refresh list
    noteForm.reset();
    renderNotes();
  });

  // Handle Cancel Note button → clears form only
  document.getElementById("cancel-note").addEventListener("click", function () {
    noteForm.reset();
  });

  // Function to show all notes
  function renderNotes() {
    let users = getUsers();
    let user = getCurrentUser();
    let notes = users[user]?.notes || []; // safely get notes
    notesList.innerHTML = ""; // clear old list

    // Loop through each note and create a card
    notes.forEach((note, index) => {
      let div = document.createElement("div");
      div.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.description}</p>
        <button onclick="deleteNote(${index})">Delete</button>
      `;
      notesList.appendChild(div);
    });

    // Add logout button at the bottom
    let logoutBtn = document.createElement("button");
    logoutBtn.textContent = "Logout";
    logoutBtn.onclick = function () {
      clearCurrentUser(); // remove current user
      window.location.href = "login.html"; // go back to login page
      
    };
    notesList.appendChild(logoutBtn);
  }

  // Delete a note
  window.deleteNote = function (index) {
    let users = getUsers();
    let user = getCurrentUser();
    users[user].notes.splice(index, 1); // remove 1 note at position index
    saveUsers(users); // save back
    renderNotes(); // refresh notes
  };
}
