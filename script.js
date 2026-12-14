//CLICK AND CROSS TO COMPLETE 

const taskElements = document.querySelectorAll("li");

taskElements.forEach(function (task) {
    task.addEventListener("click", function () {
        task.classList.toggle("completed");
    });
});

//date changing to really todays date

const dateElement = document.querySelector("#current-date");
const today = new Date();

const dateOptions = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
};

if (dateElement) {
    dateElement.textContent =
        today.toLocaleDateString("en-GB", dateOptions).toUpperCase();
}
/* for each element in taskElement do..Find all the ("li)"),
* what happens? CLick! and then the function run*/
const tasks = [];


//INSTRUCTION TO ADD TASK TO WEB-passed into funtion
function addTaskToPage(task) {

    //find where it belongs:task.category is like an address html/css

    let parent = document.querySelector(
        "#" + task.category + " .subtask-list"
    );
    //error shield in case it doesn't find it independent.
    if (!parent) {
        parent = document.querySelector(
            "#yoyo-independent");

    }

    const newTaskElement = document.createElement("li");

    newTaskElement.textContent = task.name;
    newTaskElement.classList.add("subtask");

    newTaskElement.addEventListener("click", function (event) {
        event.stopPropagation();

        task.completed = !task.completed;

        newTaskElement.classList.toggle("completed");
    });

    parent.appendChild(newTaskElement);
}

// opening window to add tasks 

const modal = document.querySelector("#task-modal");

const addButton = document.querySelector("#yoyo-add-button");

const closeButton = document.querySelector("#close-modal");

const saveButton = document.querySelector("#save-task");

const taskNameInput = document.querySelector("#task-name");

const categoryInput = document.querySelector("#task-category");

addButton.addEventListener("click", function () {
    modal.classList.add("open");
});
closeButton.addEventListener("click", function () {
    modal.classList.remove("open");
});
saveButton.addEventListener("click", function () {


    const taskName = taskNameInput.value.trim();
    const taskCategory = categoryInput.value;

    if (taskName === "") {
        return;
    }

    const newTask = {
        name: taskName,
        category: taskCategory,
        owner: "Yoyo",
        completed: false
    };

    tasks.push(newTask);

    addTaskToPage(newTask);

    taskNameInput.value = "";

    modal.classList.remove("open");
});


// NOTES POPUP: OPEN AND CLOSE

const notesMessages = document.querySelector("#notes-messages");
const notesButton = document.querySelector("#notes-button");
const notesModal = document.querySelector("#notes-modal");
const closeNotesButton = document.querySelector("#close-notes");


notesButton.addEventListener("click", function (event) {

    event.preventDefault();

    notesModal.classList.add("open");
});


closeNotesButton.addEventListener("click", function () {

    notesModal.classList.remove("open");
});
//ADD + DELETE NOTE
const noteInput = document.querySelector("#note-input");

const yoyoNoteButton = document.querySelector("#yoyo-note");
const cloeNoteButton = document.querySelector("#cloe-note");


function addNote(name, colourClass) {

    const message = noteInput.value.trim();

    if (message === "") {
        noteInput.focus();
        return;
    }

    // Create one paragraph for the complete note.
    const newNote = document.createElement("p");

    // Create the coloured Yoyo: or Cloe: name.
    const nameSpan = document.createElement("span");

    nameSpan.textContent = name + ": ";
    nameSpan.classList.add(colourClass);

    // Create the message text.
    const messageText = document.createTextNode(message);

    // Create the individual delete button.
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "×";
    deleteButton.classList.add("delete-note");

    deleteButton.addEventListener("click", function () {
        newNote.remove();
    });

    // Assemble the note.
    newNote.appendChild(nameSpan);
    newNote.appendChild(messageText);
    newNote.appendChild(deleteButton);

    // Display it inside the cloud.
    notesMessages.appendChild(newNote);

    // Prepare the box for the next message.
    noteInput.value = "";
    noteInput.focus();
}


yoyoNoteButton.addEventListener("click", function () {
    addNote("Yoyo", "yoyo-name");
});


cloeNoteButton.addEventListener("click", function () {
    addNote("Cloe", "cloe-name");
});
