//Seleccionar elementos del DOM
const inputTarea = document.getElementById("inputTarea");
const formTarea = document.getElementById("formTarea");
const tareas = JSON.parse(localStorage.getItem("tareaKey")) || [];
const tbody = document.getElementById("tablaTareas");

//Funciones
const obtenerFechayHoraActual = () => {
  const ahora = new Date();
  const opciones = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };

  return ahora.toLocaleDateString("es-AR", opciones);
};

const mostrarTareas = () => {
  if (tareas.length !== 0) {
    tareas.map((tarea, indice) => agregarTarea(tarea, indice + 1));
  }
};

const crearTarea = (e) => {
  e.preventDefault();

  const descripcion = inputTarea.value.trim();
  if (descripcion === "") {
    return alert("Por favor ingrese una tarea");
  }

  const Nuevatarea = {
    id: Date.now(),
    descripcion: descripcion,
    estado: "creada",
    fecha: obtenerFechayHoraActual(),
  };
  tareas.push(Nuevatarea);
  guardarLocalStorage();
  formTarea.reset();

  agregarTarea(Nuevatarea, tareas.length);
  console.log(Nuevatarea);
};

const agregarTarea = (itemTarea, fila) => {
  let claseEstado = "";
  switch (itemTarea.estado) {
    case "creada":
      claseEstado = "state-create";
      break;
    case "en progreso":
      claseEstado = "state-inProgress";
      break;
    case "completada":
      claseEstado = "state-Completed";
      break;
  }

  tbody.innerHTML += `
  <tr>
                <th scope="row">${fila}</th>
                <td>${itemTarea.descripcion}</td>
                <td>
                  ${itemTarea.estado}
                  <div class="state ${claseEstado}"></div>
                </td>
                <td>${itemTarea.fecha}</td>
                <td>${itemTarea.fecha}</td>
                <td>
                  <button class="btn btn-success">
                    <i class="bi bi-check-all"></i>
                  </button>
                  <button class="btn btn-primary">
                    <i class="bi bi-pencil-square"></i>
                  </button>
                  <button class="btn btn-danger">
                    <i class="bi bi-trash-fill"></i>
                  </button>
                </td>
              </tr>
  `;
};

const guardarLocalStorage = () => {
  localStorage.setItem("tareaKey", JSON.stringify(tareas));
};
//Agregamos manejadores de eventos
formTarea.addEventListener("submit", crearTarea);
mostrarTareas();
