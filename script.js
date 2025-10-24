// Task 0
// prints my name and group 
console.log("Name: Amina Urazbekova");
console.log("Group: MT-2406");

// alert message
alert("Hello, JavaScript World!");



// Task 1
// variables of different data types
let name = "Amina";
let age = 19;
let iscorrect = true;

// arithmetic operations
let x = 8;
let y = 4;

console.log("Addition:", x + y);
console.log("Subtraction:", x - y);
console.log("Multiplication:", x * y);
console.log("Division:", x / y);

let message = "My name is " + name + ", I'm " + age + " years old.";
console.log(message);

console.log("Am I 19? " + iscorrect);



// Task 2
// gets the elements from html file
const paragraph = document.getElementById("myParagraph");
const button = document.getElementById("changeTextBtn");

// change the paragraph text 
button.addEventListener("click", function() {
  paragraph.textContent = "I'm nineteen years old.";
});



// Task 3
// gets the elements
const colorBox = document.getElementById("colorBox");
const bgColorBtn = document.getElementById("bgColorBtn");
const fontSizeBtn = document.getElementById("fontSizeBtn");

// change background color when clicked
bgColorBtn.addEventListener("click", function() {
  colorBox.style.backgroundColor = "lightgreen";
});

// change font size 
fontSizeBtn.addEventListener("click", function() {
  colorBox.style.fontSize = "24px";
});



// Task 4
const itemList = document.getElementById("fruitList");
const addItemBtn = document.getElementById("addItemBtn");
const removeItemBtn = document.getElementById("removeItemBtn");

// new item
addItemBtn.addEventListener("click", function() {
  const newItem = document.createElement("li"); // create a new list item
  newItem.textContent = "Peach";             // set its text
  itemList.appendChild(newItem);                // add it to the list
});

// remove 
removeItemBtn.addEventListener("click", function() {
  const lastItem = fruitList.lastElementChild;   // find the last item
  if (lastItem) {
    fruitList.removeChild(lastItem);             // remove it
  }
});



// Task 5
const hoverBox = document.getElementById("hoverBox");

// change color 
hoverBox.addEventListener("mouseover", function() {
  hoverBox.style.backgroundColor = "lightblue";
  hoverBox.textContent = "I'm blue!";
});

// restore color
hoverBox.addEventListener("mouseout", function() {
  hoverBox.style.backgroundColor = "lightpink";
  hoverBox.textContent = "I'm pink!";
});


// Task 6
const textInput = document.getElementById("textInput");
const displayText = document.getElementById("displayText");

// update the paragraph 
textInput.addEventListener("keyup", function() {
  displayText.textContent = "You typed: " + textInput.value;
});



// Task 7
const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

// form submission
form.addEventListener("submit", function(event) {
  // clear previous error
  errorMessage.textContent = "";

  // check if any field is empty
  if (nameInput.value === "" || emailInput.value === "" || passwordInput.value === "") {
    event.preventDefault();  // stop the form from submitting
    errorMessage.textContent = "Please fill in all fields!";
  } else {
    alert("Form submitted successfully!");
  }
});



//Task 8
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// temporary storage for tasks
let tasks = [];

// add new task
addTaskBtn.addEventListener("click", function() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // create new 
  const li = document.createElement("li");
  li.textContent = taskText;

  // add "complete" 
  li.addEventListener("click", function() {
    li.classList.toggle("completed");
  });

  // create "delete" 
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.style.marginLeft = "10px";

  deleteBtn.addEventListener("click", function() {
    taskList.removeChild(li);
    tasks = tasks.filter(task => task !== taskText);
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // add to array
  tasks.push(taskText);

  // clear input
  taskInput.value = "";
});

// style for completed tasks
const style = document.createElement("style");
style.textContent = `
  .completed {
    text-decoration: line-through;
  }
`;
document.head.appendChild(style);






