// Check if browser supports JS features
if (document.querySelector && window.localStorage) {

    const form = document.getElementById("todo-form");
    const input = document.getElementById("task");
    const list = document.getElementById("task-list");
  
    // Load saved tasks
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach(text => {
      addTask(text);
    });
  
    // Enhance form with JavaScript
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // Prevent page reload
      const text = input.value.trim();
  
      if (text !== "") {
        addTask(text);
        saved.push(text);
        localStorage.setItem("tasks", JSON.stringify(saved));
        input.value = "";
      }
    });
  
    // Function to add tasks to DOM
    function addTask(text) {
      const li = document.createElement("li");
      li.textContent = text;
  
      // Enhancement: allow deleting a task
      li.addEventListener("click", () => {
        li.remove();
      });
  
      list.appendChild(li);
    }
  }