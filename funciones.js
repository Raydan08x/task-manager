class GestorTareas {
    constructor(taskInput, selectCategory, otherCategoryInput, mensajeError, completedCount, totalCount, taskList) {
        this.taskInput = taskInput;
        this.selectCategory = selectCategory;
        this.otherCategoryInput = otherCategoryInput;
        this.mensajeError = mensajeError;
        this.completedCount = completedCount;
        this.totalCount = totalCount;
        this.taskList = taskList;

        this.totalTasks = 0;
        this.completedTasks = 0;
    }

    mostrarError(message) {
        this.mensajeError.textContent = message;
    }

    limpiarError() {
        this.mensajeError.textContent = "";
    }

    obtenerCategoria() {
        if (this.selectCategory.value === "otra") {
            return this.otherCategoryInput.value.trim();
        }

        return this.selectCategory.options[this.selectCategory.selectedIndex].textContent;
    }

    validarTarea() {
        // value toma lo que el usuario escribio en el input.
        // trim() sirve para quitar espacios al inicio y al final, por si la persona escribe de mas.
        // Aqui vuelvo a leer el input ya validado para guardar el texto real de la tarea.
        // Uso trim() otra vez para asegurar que no se guarden espacios innecesarios.
        const taskText = this.taskInput.value.trim();

        if (taskText === "") {
            this.mostrarError("Debes escribir una tarea.");
            return false;
        }

        if (this.selectCategory.value === "otra" && this.otherCategoryInput.value.trim() === "") {
            this.mostrarError("Debes escribir la otra categoría.");
            return false;
        }

        this.limpiarError();
        return true;
    }

    actualizarContador() {
        this.completedCount.textContent = this.completedTasks;
        this.totalCount.textContent = this.totalTasks;

        console.log("Contador actualizado");
    }

    limpiarFormulario() {
        this.taskInput.value = "";
        this.selectCategory.value = "trabajo";
        this.otherCategoryInput.value = "";
        this.otherCategoryInput.style.display = "none";
    }

    agregarTarea() {
        if (this.validarTarea() === false) {
            console.log("No se agregó la tarea porque faltan datos");
            return;
        }

        const taskText = this.taskInput.value.trim();
        const category = this.obtenerCategoria();

        const taskCard = document.createElement("div");

        // classList me permite agregar o quitar clases de CSS desde JavaScript.
        // En este caso le agrego la clase de la tarjeta para que tome los estilos del CSS.
        taskCard.classList.add("tarjeta-tarea");

        const taskContent = document.createElement("p");

        // textContent sirve para poner texto dentro de un elemento HTML.
        // Aqui armo el texto que se va a mostrar en la tarea, juntando categoria y descripcion.
        taskContent.textContent = category + ": " + taskText;

        // Cree este div como una especie de cajita para guardar los botones de la tarea.
        // Segun lo que investigue, esto ayuda a tener juntas las acciones como marcar,
        // poner urgente o eliminar, en vez de dejar los botones sueltos en la tarjeta.
        const actions = document.createElement("div");

        // Esta clase sirve para que los botones queden organizados con los estilos definidos en CSS.
        actions.classList.add("acciones-tarea");

        const doneButton = document.createElement("button");

        // Con textContent le escribo al boton el texto que el usuario va a ver.
        doneButton.textContent = "Hecha";

        // addEventListener sirve para decirle al boton que este pendiente de un evento.
        // En este caso el evento es "click", entonces cuando el usuario presiona el boton,
        // se ejecuta la funcion que cambia la tarea entre hecha y no hecha.
        doneButton.addEventListener("click", () => {
            this.alternarHecha(taskCard);
        });

        const urgentButton = document.createElement("button");

        // Este texto es el que aparece dentro del boton de urgente.
        urgentButton.textContent = "Urgente";

        // Aqui tambien uso addEventListener, pero este boton cambia el estado urgente.
        // Me parece importante porque el boton no hace nada solo por existir;
        // necesita tener conectado el evento para que funcione.
        urgentButton.addEventListener("click", () => {
            this.alternarUrgente(taskCard);
        });

        const deleteButton = document.createElement("button");

        // Aqui defino el texto visible del boton para eliminar la tarea.
        deleteButton.textContent = "Eliminar";

        // Este listener conecta el boton de eliminar con la funcion que borra la tarea.
        // Le paso taskCard porque esa es la tarjeta especifica que se debe eliminar.
        deleteButton.addEventListener("click", () => {
            this.eliminarTarea(taskCard);
        });

        // appendChild agrega un elemento dentro de otro.
        // Aqui estoy metiendo los tres botones dentro del contenedor actions.
        actions.appendChild(doneButton);
        actions.appendChild(urgentButton);
        actions.appendChild(deleteButton);

        // Despues agrego el contenido de la tarea y el grupo de botones dentro de la tarjeta.
        // Asi la tarjeta queda formada por el texto arriba y sus acciones debajo.
        taskCard.appendChild(taskContent);
        taskCard.appendChild(actions);

        // Por ultimo, agrego la tarjeta completa a la lista que se ve en la pagina.
        // Esta parte es la que hace que la nueva tarea aparezca visualmente en el HTML.
        this.taskList.appendChild(taskCard);

        this.totalTasks++;
        this.actualizarContador();
        this.limpiarFormulario();

        console.log("Tarea agregada:", taskText);
    }

    alternarHecha(taskCard) {
        // Esta funcion cambia una tarea entre hecha y no hecha.
        // Recibe taskCard porque necesita modificar justo la tarjeta donde se hizo click.
        if (taskCard.classList.contains("tarea-hecha")) {
            // contains revisa si la tarjeta ya tiene esa clase.
            // Si la tiene, entiendo que la tarea ya estaba marcada como completada.
            taskCard.classList.remove("tarea-hecha");

            // remove quita la clase del CSS, entonces deja de verse como tarea hecha.
            // Tambien resto una tarea completada del contador.
            this.completedTasks--;
        } else {
            // Si no tenia la clase, add la agrega para marcarla como completada.
            taskCard.classList.add("tarea-hecha");

            // Como ahora si esta hecha, aumento el contador de tareas completadas.
            this.completedTasks++;
        }

        // Actualizo el contador despues del cambio para que la pantalla no quede desactualizada.
        this.actualizarContador();

        console.log("Estado de tarea cambiado");
    }

    alternarUrgente(taskCard) {
        // toggle funciona como un interruptor con la clase.
        // Si la tarea no es urgente, le agrega la clase; si ya era urgente, se la quita.
        taskCard.classList.toggle("tarea-urgente");

        console.log("Estado urgente cambiado");
    }

    eliminarTarea(taskCard) {
        // confirm muestra una ventana de confirmacion antes de borrar la tarea.
        // Si el usuario acepta devuelve true, y si cancela devuelve false.
        const confirmation = confirm("¿Seguro que deseas eliminar esta tarea?");

        if (confirmation === true) {
            // Antes de borrar reviso si la tarea estaba completada.
            // Si estaba hecha, tambien debo bajar el contador de completadas.
            if (taskCard.classList.contains("tarea-hecha")) {
                this.completedTasks--;
            }

            // Resto una tarea del total porque se va a eliminar de la lista.
            this.totalTasks--;

            // remove borra la tarjeta completa del HTML.
            taskCard.remove();

            // Despues de borrar actualizo los numeros visibles en la pagina.
            this.actualizarContador();

            console.log("Tarea eliminada");
        } else {
            console.log("El usuario canceló la eliminación");
        }
    }
}