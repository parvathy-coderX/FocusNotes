window.onload = function() {
  showNotes();
};

// Process note
function processNote() {
  let note = document.getElementById("noteInput").value.trim();
  if (!note) {
    alert("Please write something first!");
    return;
  }

  // Highlight keywords
  let highlighted = note.replace(
    /\b(Exam|Meeting|Deadline|Project|Homework|Monday|Tuesday|Tomorrow|Next week)\b/gi,
    "<b>$&</b>"
  );

  // Smart Notes
  let output = "<h3>Smart Notes:</h3><p>" + highlighted + "</p>";

  // Suggest learning links
  output += suggestLearning(note);

  document.getElementById("smartOutput").innerHTML = output;

  saveNote(note);
  showNotes();
}

// Save note in localStorage
function saveNote(note) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Show saved notes
function showNotes() {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  let savedSection = "<h3>Saved Notes:</h3><ul>";
  notes.forEach((n, index) => {
    savedSection += `<li>${n} <button onclick="deleteNote(${index})">🗑️</button></li>`;
  });
  savedSection += "</ul>";

  document.getElementById("savedOutput").innerHTML = savedSection;
}

// Delete note
function deleteNote(index) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  showNotes();
}

// Always open Google Calendar link
function addCalendarLinkButton() {
  let note = document.getElementById("noteInput").value.trim();
  if (!note) {
    alert("Please write something first!");
    return;
  }
  let url = "https://calendar.google.com/calendar/r/eventedit?text=" + encodeURIComponent(note);
  window.open(url, "_blank");
}

// Suggest learning
function suggestLearning(note) {
  let suggestions = "";
  if (/AI project/i.test(note)) suggestions += `<p>📌 Suggested: <a href="https://www.youtube.com/results?search_query=AI+Basics" target="_blank">Learn AI Basics</a></p>`;
  if (/math/i.test(note)) suggestions += `<p>📌 Suggested: <a href="https://www.youtube.com/results?search_query=Math+Tutorial" target="_blank">Math Tutorial</a></p>`;
  if (/python/i.test(note)) suggestions += `<p>📌 Suggested: <a href="https://www.youtube.com/results?search_query=Python+Programming+Basics" target="_blank">Python Programming Basics</a></p>`;
  return suggestions;
}

// YouTube search
function findVideos() {
  let query = document.getElementById("noteInput").value.trim();
  if (!query) {
    alert("Please write something first!");
    return;
  }
  window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(query), "_blank");
}
