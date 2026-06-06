const taskInput = document.getElementById("task-input");
const selectCategory = document.getElementById("select-category");
const otherCategoryInput = document.getElementById("other-category-input");
const mensajeError = document.getElementById("mensaje-error");
const completedCount = document.getElementById("completed-count");
const totalCount = document.getElementById("total-count");
const taskList = document.getElementById("task-list");

window.taskManager = new GestorTareas(
    taskInput,
    selectCategory,
    otherCategoryInput,
    mensajeError,
    completedCount,
    totalCount,
    taskList
);

selectCategory.addEventListener("change", function () {
    if (selectCategory.value === "otra") {
        otherCategoryInput.style.display = "block";
        console.log("Se mostró el campo de otra categoría");
    } else {
        otherCategoryInput.style.display = "none";
        otherCategoryInput.value = "";
        console.log("Se ocultó el campo de otra categoría");
    }
});