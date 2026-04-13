let contador = 1;

const boton = document.getElementById("agregarloba");
const lista = document.getElementById("lista");

// Cargar datos guardados
let lobitasGuardadas = JSON.parse(localStorage.getItem("lobitas")) || [];

lobitasGuardadas.forEach(nombre => crearLobita(nombre));

contador = lobitasGuardadas.length + 1;

boton.addEventListener("click", function() {
  const nombre = "lobita" + contador;
  crearLobita(nombre);

  lobitasGuardadas.push(nombre);
  localStorage.setItem("lobitas", JSON.stringify(lobitasGuardadas));

  contador++;
});

function crearLobita(nombre) {
  const li = document.createElement("li");
  li.textContent = nombre;

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.classList.add("delete-btn");

  btnEliminar.addEventListener("click", function() {
    lista.removeChild(li);

    lobitasGuardadas = lobitasGuardadas.filter(l => l !== nombre);
    localStorage.setItem("lobitas", JSON.stringify(lobitasGuardadas));
  });

  li.appendChild(btnEliminar);
  lista.appendChild(li);
}