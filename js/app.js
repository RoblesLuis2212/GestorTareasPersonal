//Seleccionar elementos del DOM
const inputTarea = document.getElementById("inputTarea");
const formTarea = document.getElementById("formTarea");
const tareas = JSON.parse(localStorage.getItem("tareaKey")) || [];
const tbody = document.getElementById("tablaTareas");
const modalEditarTarea = new bootstrap.Modal(
  document.getElementById("modalEditar")
);
const inputModificar = document.querySelector(".inputModificarTarea");
const formEdicionTarea = document.querySelector(".formEditarTarea");
let idTarea = null;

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
    ultima_actualizacion: obtenerFechayHoraActual(),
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
                <td>${itemTarea.ultima_actualizacion}</td>
                <td>
                  <button class="btn btn-success"
                  onclick = "tareaCompletada('${itemTarea.id}')"
                  >
                    <i class="bi bi-check-all"></i>
                  </button>
                  <button class="btn btn-primary"
                  onclick = "prepararTarea('${itemTarea.id}')"
                  >
                    <i class="bi bi-pencil-square"></i>
                  </button>
                  <button class="btn btn-danger"
                  onclick="borrarTarea('${itemTarea.id}')"
                  >
                    <i class="bi bi-trash-fill"></i>
                  </button>
                </td>
              </tr>
  `;
};

const guardarLocalStorage = () => {
  localStorage.setItem("tareaKey", JSON.stringify(tareas));
};
//Funcion para eliminar tareas de la tabla
window.borrarTarea = (id) => {
  Swal.fire({
    title: "¿Estas seguro de eliminar la tarea?",
    text: "Esta accion no se puede revertir!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Eliminar",
    cancelButtonText: "Cancelar",
  }).then((result) => {
    if (result.isConfirmed) {
      //Aqui se agrega la logica para borrar
      //Buscar en que posicion esta el elemento
      const indiceTarea = tareas.findIndex((tarea) => tarea.id == id);
      //Borrar el elemento con splice
      tareas.splice(indiceTarea, 1);
      //Actualizar local storage
      guardarLocalStorage();
      //Actualizar la tabla
      tbody.children[indiceTarea].remove();
      //Actualizar los elementos del array
      Swal.fire({
        title: "Proceso completado",
        text: "La tarea fue eliminado corractamente.",
        icon: "success",
      });
    }
  });
};
window.prepararTarea = (id) => {
  //Modificar el titulo del formulario
  //Cargar input con los datos del formulario
  const tareaSeleccionada = tareas.find((tarea) => tarea.id == id);
  inputModificar.value = tareaSeleccionada.descripcion;
  idTarea = id;
  modalEditarTarea.show();
};
const editarTarea = (e) => {
  e.preventDefault(); //Evitamos que el formulario se cargue por defecto
  const selectEstado = document.getElementById("opciones");
  const opcionSeleccionada = selectEstado.value;
  console.log(opcionSeleccionada);
  //Obtenemos el indice del contacto
  const indiceTarea = tareas.findIndex((tarea) => tarea.id == idTarea);
  console.log(indiceTarea);
  //Modificar el contacto
  tareas[indiceTarea].descripcion = inputModificar.value;
  tareas[indiceTarea].ultima_actualizacion = obtenerFechayHoraActual();
  if (opcionSeleccionada === "Por defecto") {
    tareas[indiceTarea].estado = "creada";
  } else {
    tareas[indiceTarea].estado = opcionSeleccionada;
  }
  //Actualizamos el local storage
  guardarLocalStorage();
  Swal.fire({
    title: "Tarea actualizada correctamente!",
    icon: "success",
    draggable: true,
  });
  tbody.innerHTML = "";
  mostrarTareas();
  modalEditarTarea.hide();
};

window.tareaCompletada = (id) => {
  const indiceTarea = tareas.findIndex((tarea) => tarea.id == id);
  tareas[indiceTarea].estado = "completada";
  tbody.innerHTML = "";
  mostrarTareas();
  guardarLocalStorage();
};

//Agregamos manejadores de eventos
formTarea.addEventListener("submit", crearTarea);
mostrarTareas();

formEdicionTarea.addEventListener("submit", editarTarea);

console.log(tareas);
