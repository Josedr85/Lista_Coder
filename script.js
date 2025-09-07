// Programa: Lista de compras

// Función para mostrar el array de compras
function mostrarLista(lista) {
  alert("Tu lista de compras:");
  for (let i = 0; i < lista.length; i++) {
    alert(i + 1 + ". " + lista[i]);
  }
}

// Función para agregar un producto
function agregarProducto(lista, producto) {
  if (producto.trim() !== "") {
    lista.push(producto);
    alert("Producto agregado: " + producto);
  } else {
    alert("No ingresaste un producto válido.");
  }
}

// Función para eliminar un producto por nombre
function eliminarProducto(lista, producto) {
  let indice = lista.indexOf(producto);
  if (indice !== -1) {
    lista.splice(indice, 1);
    alert("Producto eliminado: " + producto);
  } else {
    alert("El producto no está en la lista.");
  }
}

// Programa principal
function iniciarPrograma() {
  const listaCompras = [];
  let opcion = "";

  while (opcion !== "salir") {
    opcion = prompt(
      "Elige una opción:\n1. Agregar producto\n2. Eliminar producto\n3. Ver lista\nEscribe 'salir' para terminar."
    );

    if (opcion === "1") {
      let producto = prompt("Ingresa el nombre del producto:");
      agregarProducto(listaCompras, producto);
    } else if (opcion === "2") {
      let producto = prompt("Ingresa el producto a eliminar:");
      eliminarProducto(listaCompras, producto);
    } else if (opcion === "3") {
      mostrarLista(listaCompras);
    } else if (opcion !== "salir") {
      alert("Opción no válida, intenta de nuevo.");
    }
  }

  alert("Programa finalizado. ¡Hasta luego!");
}

iniciarPrograma();
