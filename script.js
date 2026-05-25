// NAVIGATION
function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.style.display = "none";
    });
    document.getElementById(sectionId).style.display = "block";
}

// ================= TASKS =================

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") return;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({ text: input.value, done: false });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    displayTasks();
}

function displayTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach((t, i) => {
        let p = document.createElement("p");
        p.innerText = t.text;

        let doneBtn = document.createElement("button");
        doneBtn.innerText = t.done ? "Undo" : "Done";
        doneBtn.onclick = () => {
            t.done = !t.done;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            displayTasks();
        };

        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.onclick = () => {
            let newText = prompt("Edit task:", t.text);
            if (newText) {
                t.text = newText;
                localStorage.setItem("tasks", JSON.stringify(tasks));
                displayTasks();
            }
        };

        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";
        delBtn.onclick = () => {
            tasks.splice(i, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            displayTasks();
        };

        p.append(doneBtn, editBtn, delBtn);
        list.appendChild(p);
    });

    updateDashboard();
}

// SEARCH TASK
function searchTask() {
    let input = document.getElementById("searchTask").value.toLowerCase();
    let tasks = document.querySelectorAll("#taskList p");

    tasks.forEach(task => {
        let text = task.innerText.toLowerCase();
        task.style.display = text.includes(input) ? "flex" : "none";
    });
}

// ================= LIBRARY =================

function addBook() {
    let title = document.getElementById("bookTitle").value;
    let author = document.getElementById("bookAuthor").value;

    if (title === "" || author === "") return;

    let books = JSON.parse(localStorage.getItem("books")) || [];

    books.push({ title, author, available: true });

    localStorage.setItem("books", JSON.stringify(books));

    document.getElementById("bookTitle").value = "";
    document.getElementById("bookAuthor").value = "";

    displayBooks();
}

function displayBooks() {
    let books = JSON.parse(localStorage.getItem("books")) || [];
    let list = document.getElementById("bookList");

    list.innerHTML = "";

    books.forEach((b, i) => {
        let p = document.createElement("p");
        p.innerText = `${b.title} - ${b.author}`;

        let toggleBtn = document.createElement("button");
        toggleBtn.innerText = b.available ? "Available" : "Borrowed";
        toggleBtn.onclick = () => {
            b.available = !b.available;
            localStorage.setItem("books", JSON.stringify(books));
            displayBooks();
        };

        list.append(toggleBtn);
        list.appendChild(p);
    });

    updateDashboard();
}

// ================= NOTES =================

function addNote() {
    let input = document.getElementById("noteInput");

    if (input.value.trim() === "") return;

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.push(input.value);

    localStorage.setItem("notes", JSON.stringify(notes));

    input.value = "";

    displayNotes();
}

function displayNotes() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    let list = document.getElementById("noteList");

    list.innerHTML = "";

    notes.forEach((n, i) => {
        let p = document.createElement("p");
        p.innerText = n;

        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";
        delBtn.onclick = () => {
            notes.splice(i, 1);
            localStorage.setItem("notes", JSON.stringify(notes));
            displayNotes();
        };

        p.appendChild(delBtn);
        list.appendChild(p);
    });
}

// ================= DASHBOARD =================

function updateDashboard() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let books = JSON.parse(localStorage.getItem("books")) || [];

    document.getElementById("totalTasks").innerText = tasks.length;
    document.getElementById("completedTasks").innerText =
        tasks.filter(t => t.done).length;
    document.getElementById("totalBooks").innerText = books.length;
}

// LOAD DATA
window.onload = function () {
    displayTasks();
    displayBooks();
    displayNotes();
    updateDashboard();
};