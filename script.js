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

//week diary
//find the element from html
const weekButton = document.querySelector("#week-button");
const weekModal = document.querySelector("#week-modal");
const closeWeekButton = document.querySelector("#close-week");
const weekBody = document.querySelector("#week-body");
const diaryWriter = document.querySelector("#diary-writer");
const dayNames = ["Monday", "Tuesday", "Wednesday", " Thursday", "Friday", "Saturday", "Sunday"];

//close button when clicking
closeWeekButton.addEventListener("click", function () {
    weekModal.classList.remove("open");
});
//read diary or start empty
function loadDiary() {
    try {
        return JSON.parse(localStorage.getItem("weekDiary")) || {};
    } catch (error) { };
}

// save diary to browser
function saveDiary(diary) {
    try {
        localStorage.setItem("weekDiary", JSON.stringify(diary));
    } catch (error) {
        //if no storage entry does not stay
    }
}
//find the monday of this week. 
function getMonday(date) {
    const monday = new Date(date);
    const day = monday.getDay();  //0= Sunday, 1= Monday...
    const diff = (day === 0) ? -6 : 1 - day;
    monday.setDate(monday.getDate() + diff);
    return monday
}
//turn date into label saved as key
function dateKey(date) {

    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return day + "/" + month + "/" + date.getFullYear();
}
//build the rows
function buildWeek() {

    const diary = loadDiary();
    const monday = getMonday(new Date());
    const todayKey = dateKey(new Date());

    weekBody.innerHTML = "";

    for (let i = 0; i < 7; i++) {
        const day = new Date(monday);
        day.setDate(monday.getDate() + i);

        const key = dateKey(day);
        const entries = diary[key] || [];

        const row = document.createElement("tr");
        if (key === todayKey) {
            row.classList.add("today-row");
        }
        //left cell
        const nameCell = document.createElement("td");
        nameCell.classList.add("day-name");
        nameCell.textContent = dayNames[i] + " " + day.getDate();

        //right cell
        const entryCell = document.createElement("td");

        entries.forEach(function (entry, index) {
            const p = document.createElement("p");
            p.classList.add("diary-entry");
            const nameSpan = document.createElement("span");
            nameSpan.textContent = entry.name + ":";
            nameSpan.classList.add(entry.name === "yoyo" ? "yoyo-name" : "cloe-name");

            const deleteButton = document.createElement("Button");
            deleteButton.textContent = "x";
            deleteButton.classList.add("delete-note");
            deleteButton.addEventListener("click", function () {
                entries.splice(index, 1); //remove comment
                diary[key] = entries;
                saveDiary(diary);
                buildWeek(); //redo table
            });
            p.appendChild(nameSpan);
            p.appendChild(document.createTextNode(entry.text));
            p.appendChild(deleteButton);
            entryCell.appendChild(p);
        });
        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = "write something ";
        input.classList.add("diary-input");

        const addButton = document.createElement("button");
        addButton.textContent = "Add";
        addButton.classList.add("diary-add");
        addButton.addEventListener("click", function () {
            const text = input.value.trim();
            if (text === "") {
                return;
            }
            entries.push({ name: diaryWriter.value, text: text });
            diary[key] = entries;
            saveDiary(diary);
            buildWeek();
        })
        entryCell.appendChild(input);
        entryCell.appendChild(addButton);
        row.appendChild(nameCell);
        row.appendChild(entryCell);
        weekBody.appendChild(row);
    }
}
//open and close pop up
weekButton.addEventListener("click", function (event) {
    event.preventDefault(); //stops "#"link to jump to the top
    buildWeek();
    weekModal.classList.add("open");

});
