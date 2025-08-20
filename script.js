// Get elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Function to create a new task
function createTask(taskText) {
    const li = document.createElement("li");
    
    const text = document.createElement("span");
    text.innerText = taskText;
    li.appendChild(text);
    
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");
    li.appendChild(deleteBtn);
    
    // Toggle task completion
    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });
    
    // Delete task
    deleteBtn.addEventListener("click", function(event) {
        event.stopPropagation(); // Prevent triggering the toggle on click
        taskList.removeChild(li);
    });
    
    taskList.appendChild(li);
}

// Add task when button is clicked
addButton.addEventListener("click", function() {
    const taskText = taskInput.value.trim();
    
    if (taskText) {
        createTask(taskText);
        taskInput.value = ""; // Clear input field
    } else {
        alert("Please enter a task.");
    }
});

// Add task when pressing Enter key
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addButton.click();
    }
});
