const Encargado = document.querySelector("#Encargado");
Encargado.value = localStorage.getItem("nombre")

const text = document.getElementById("medida")
text.style.color = "#3cb83e"
text.style.fontSize = "18px"

const $select2 = document.getElementById('NumPila')
const $select1 = document.getElementById('alimento')
const $select = document.getElementById('tipoConsumo')
const $select3 = document.getElementById('sinPila')

agregarcompras()
agregarPilas()
agregarAlimento()
agregarConsumo()


elegirOpc($select2, "pila")
elegirOpc1($select1)
elegirOpc3($select3)

if (localStorage.getItem("abrir") == "si") {
  console.log(localStorage.getItem("abrir"))
  document.querySelector('#Guardar').style.display = "none"
  document.querySelector('#Actualizar').style.display = "block"
  document.querySelector('#Elim').style.display = "block"
  document.querySelector('#Actualizar2').style.display = "none"
}
if (localStorage.getItem("abrir") == "siNo") {
  console.log(localStorage.getItem("abrir"))
  document.querySelector('#Guardar').style.display = "none"
  document.querySelector('#Actualizar').style.display = "none"
  document.querySelector('#Elim').style.display = "none"
  document.querySelector('#Actualizar2').style.display = "block"
  document.querySelector('#consumosSp').style.display = "block"
}
if (localStorage.getItem("abrir") == "no") {
  console.log(localStorage.getItem("abrir"))
  document.querySelector('#Guardar').style.display = "block"
  document.querySelector('#Actualizar').style.display = "none"
  document.querySelector('#Elim').style.display = "none"
  document.querySelector('#Actualizar2').style.display = "none"
}

elegirOpc2($select, "tipoCompra")

function elegirOpc2(opc, local) {
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        localStorage.setItem(local, selectedOption.value)
        localStorage.setItem("valor", "")
        validar()
      }
    });
}

function elegirOpc(opc, local) {
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        localStorage.setItem(local, selectedOption.value)
      }
    });
}

function elegirOpc3(opc) {
  const Fecha = document.querySelector('#Fecha');
  const Cantidad = document.querySelector("#Cantidad");
  const TipoConcentrado = document.querySelector("#tipoConsumo");
  const Observaciones = document.querySelector("#Observaciones");

  const text = document.getElementById("medida")
  const pilas = document.getElementById("pilas")
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        var requestOptions = {
          method: 'GET',
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/consumos/${selectedOption.value}`, requestOptions)
          .then(response => response.json())
          .then((result) => {
            Fecha.value = result.data[0].Fecha
            TipoConcentrado.value = result.data[0].IdCompraProducto
            text.textContent = `${result.data[0].UnidadMedia}`
            if (result.data[0].UnidadMedia == "KG") {
              pilas.style.display = "block"
            }
            if (result.data[0].UnidadMedia == "UND" || result.data[0].UnidadMedia == "L"  || result.data[0].UnidadMedia == "M") {
              pilas.style.display = "none"
            }
            Cantidad.value = result.data[0].Cantidad
            Observaciones.value = result.data[0].Observaciones
            localStorage.setItem("tipoCompra", result.data[0].IdCompraProducto)
            localStorage.setItem("idConsumoss", selectedOption.value)
            localStorage.setItem("cantidadAnt", result.data[0].Cantidad)
          })
      }
    });
}

function elegirOpc1(opc) {
  const Fecha = document.querySelector('#Fecha');
  const Pila = document.querySelector("#NumPila");
  const Cantidad = document.querySelector("#Cantidad");
  const TipoConcentrado = document.querySelector("#tipoConsumo");
  const Observaciones = document.querySelector("#Observaciones");

  const text = document.getElementById("medida")
  const pilas = document.getElementById("pilas")
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        var requestOptions = {
          method: 'GET',
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/alimento/${selectedOption.value}`, requestOptions)
          .then(response => response.json())
          .then((result) => {
            Fecha.value = result.data[0].Fecha
            TipoConcentrado.value = result.data[0].IdCompraProducto
            text.textContent = `${result.data[0].UnidadMedia}`
            if (result.data[0].UnidadMedia == "KG") {
              pilas.style.display = "block"
            }
            if (result.data[0].UnidadMedia == "UND" || result.data[0].UnidadMedia == "L" || result.data[0].UnidadMedia == "M") {
              pilas.style.display = "none"
            }
            Cantidad.value = result.data[0].CantidadAlimento
            Observaciones.value = result.data[0].Observaciones
            Pila.value = result.data[0].IdPil
            localStorage.setItem("pila", result.data[0].IdPil)
            localStorage.setItem("tipoCompra", result.data[0].IdCompraProducto)
            localStorage.setItem("idAlimento", selectedOption.value)
            localStorage.setItem("cantidadAnt", result.data[0].CantidadAlimento)
          })
      }
    });
}

function validar() {
  if (localStorage.getItem("tipoCompra") != null) {
    const text = document.getElementById("medida")
    const pilas = document.getElementById("pilas")
    const btn = document.getElementById("Guardar2")
    const btn1 = document.getElementById("Guardar")
    var requestOptions = {
      method: 'GET',
      redirect: 'follow'
    };

    fetch(`http://localhost:3000/compraProductos/${localStorage.getItem("tipoCompra")}`, requestOptions)
      .then(response => response.json())
      .then(result => {
        text.textContent = `${result.data[0].UnidadMedia}`
        if (result.data[0].UnidadMedia == "UND" || result.data[0].UnidadMedia == "L" || result.data[0].UnidadMedia == "M") {
          pilas.style.display = "none"
          btn.style.display = "block"
          btn1.style.display = "none"
        }
        if (result.data[0].UnidadMedia == "KG") {
          pilas.style.display = "block"
          btn.style.display = "none"
          btn1.style.display = "block"
        }
      })
      .catch(error => console.log('error', error));
  }

}

function agregarcompras() {
  fetch("http://localhost:3000/compraProductos", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      listCompra(result.data)
    })
    .catch(error => console.log('error', error));
}


function listCompra(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = array[index].Producto
    $select.appendChild($option)
  }
}


function agregarPilas() {
  fetch("http://localhost:3000/pilas/pilas/activas", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      listpilas(result.data)
    })
    .catch(error => console.log('error', error));
}

function agregarAlimento() {
  fetch("http://localhost:3000/alimento", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      listAlimento(result.data)
    })
    .catch(error => console.log('error', error));
}

function listAlimento(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = index + 1
    $select1.appendChild($option)
  }
}

function agregarConsumo() {
  fetch("http://localhost:3000/consumos", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      listConsumo(result.data)
    })
    .catch(error => console.log('error', error));
}

function listConsumo(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = index + 1
    $select3.appendChild($option)
  }
}

function listpilas(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = array[index].Pila
    $select2.appendChild($option)
  }
}

function autenticacion(tipo) {
  var requestOptions = {
    method: tipo,
    redirect: 'follow'
  };
  return requestOptions;
}

function ultimaCompraRegistrada() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/inventario/producto/${localStorage.getItem("tipoCompra")}`, requestOptions)
    .then(response => response.json())
    .then(result => {
      console.log(result)
      localStorage.setItem("cantidadDisp", result.data[0].CantidadDisponible)
    })
    .catch(error => console.log('error', error));
}

function agregar() {
  const Fecha = document.querySelector('#Fecha');
  const Cantidad = document.querySelector("#Cantidad");
  const Observaciones = document.querySelector("#Observaciones");

  var requestOptions2 = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/inventario/producto/${localStorage.getItem("tipoCompra")}`, requestOptions2)
    .then(response => response.json())
    .then(result => {
      if (result.data[0].CantidadDisponible >= Cantidad.value) {
        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
          "Fecha": Fecha.value,
          "CantidadAlimento": Cantidad.value,
          "Observaciones": Observaciones.value,
          "IdCompraProducto": localStorage.getItem("tipoCompra"),
          "IdPersonal": localStorage.getItem("IdPersonal"),
          "IdPila": localStorage.getItem("pila"),
          "PrecioPromedio": result.data[0].PrecioPromedio,
          "Estado": 1
        });

        var requestOptions = {
          method: 'POST',
          headers: myHeaders,
          body: raw,
          redirect: 'follow'
        };

        fetch("http://localhost:3000/alimento", requestOptions)
          .then(response => response.text())
          .then(result => {
            console.log(result)
            InventarioSalidas(localStorage.getItem("tipoCompra"), Cantidad.value)
            window.location.href = 'tablasAlimento.html'
          })
          .catch(error => console.log('error', error));
      } else {
        window.alert("No se puede registrar el consumo")
      }
    })
    .catch(error => {
      console.log('error', error)
      window.alert("El producto no se encontro en el inventario")
    });
}

function agregar2() {
  const Fecha = document.querySelector('#Fecha');
  const Cantidad = document.querySelector("#Cantidad");
  const Observaciones = document.querySelector("#Observaciones");

  var requestOptions2 = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/inventario/producto/${localStorage.getItem("tipoCompra")}`, requestOptions2)
    .then(response => response.json())
    .then(result => {
      if (result.data[0].CantidadDisponible >= Cantidad.value) {
        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
          "Fecha": Fecha.value,
          "Cantidad": Cantidad.value,
          "Observaciones": Observaciones.value,
          "IdPersona": localStorage.getItem("IdPersonal"),
          "IdCompraProducto": localStorage.getItem("tipoCompra"),
          "PrecioPromedio": result.data[0].PrecioPromedio,
          "Estado": 1
        });

        var requestOptions = {
          method: 'POST',
          headers: myHeaders,
          body: raw,
          redirect: 'follow'
        };

        fetch("http://localhost:3000/consumos", requestOptions)
          .then(response => response.text())
          .then(result => {
            console.log(result)
            InventarioSalidas(localStorage.getItem("tipoCompra"), Cantidad.value)
            window.location.href = 'tablaConsumos.html'
          })
          .catch(error => console.log('error', error));
      } else {
        window.alert("No se puede registrar el consumo")
      }
    })
    .catch(error => {
      console.log('error', error)
      window.alert("El producto no se encontro en el inventario")
    });
}

function actualizar() {
  const Fecha = document.querySelector("#Fecha");
  const Cantidad = document.querySelector("#Cantidad");
  const Observaciones = document.querySelector("#Observaciones");

  var requestOptions2 = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/inventario/producto/${localStorage.getItem("tipoCompra")}`, requestOptions2)
    .then(response => response.json())
    .then(result => {
      if (result.data[0].CantidadDisponible >= Cantidad.value) {
        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
          "Fecha": Fecha.value,
          "CantidadAlimento": Cantidad.value,
          "Observaciones": Observaciones.value,
          "IdCompraProducto": localStorage.getItem("tipoCompra"),
          "IdPersonal": localStorage.getItem("IdPersonal"),
          "IdPila": localStorage.getItem("pila"),
        });

        var requestOptions = {
          method: 'PUT',
          headers: myHeaders,
          body: raw,
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/alimento/${localStorage.getItem("idAlimento")}`, requestOptions)
          .then(response => response.text())
          .then(result => {
            console.log(result)
            if (Cantidad.value != localStorage.getItem("cantidadAnt")) {
              actualizarEntFrom(localStorage.getItem("tipoCompra"), localStorage.getItem("cantidadAnt"), Cantidad.value, 0)
            }
            window.location.href = 'tablasAlimento.html'
          })
          .catch(error => console.log('error', error));
      } else {
        window.alert("No se puede registrar el consumo")
      }
    })
    .catch(error => {
      console.log('error', error)
      window.alert("El producto no se encontro en el inventario")
    });

}

function actualizar2() {
  const Fecha = document.querySelector("#Fecha");
  const Cantidad = document.querySelector("#Cantidad");
  const Observaciones = document.querySelector("#Observaciones");

  var requestOptions2 = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/inventario/producto/${localStorage.getItem("tipoCompra")}`, requestOptions2)
    .then(response => response.json())
    .then(result => {
      if (result.data[0].CantidadDisponible >= Cantidad.value) {
        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
          "Fecha": Fecha.value,
          "Cantidad": Cantidad.value,
          "Observaciones": Observaciones.value,
          "IdPersona": localStorage.getItem("IdPersonal"),
          "IdCompraProducto": localStorage.getItem("tipoCompra")
        });

        var requestOptions = {
          method: 'PUT',
          headers: myHeaders,
          body: raw,
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/consumos/${localStorage.getItem("idConsumoss")}`, requestOptions)
          .then(response => response.text())
          .then(result => {
            console.log(result)
            if (Cantidad.value != localStorage.getItem("cantidadAnt")) {
              actualizarEntFrom(localStorage.getItem("tipoCompra"), localStorage.getItem("cantidadAnt"), Cantidad.value, 0)
            }
            window.location.href = 'tablaConsumos.html'
          })
          .catch(error => console.log('error', error));
      } else {
        window.alert("No se puede registrar el consumo")
      }
    })
    .catch(error => {
      console.log('error', error)
      window.alert("El producto no se encontro en el inventario")
    });
}

function InventarioSalidas(valor, cantidad) {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/salida/${valor}/${cantidad}`, requestOptions)
    .then(response => response.text())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}

function actualizarEntFrom(valor, cantidad, cantidad2, precio) {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/actualizaInv/2/${valor}/${cantidad}/${cantidad2}/${precio}`, requestOptions)
    .then(response => response.text())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}

// Código para tener fecha actual//

var fechaActual = new Date();
// Obtener los componentes de la fecha (año, mes y día)
var año = fechaActual.getFullYear();
var mes = fechaActual.getMonth() + 1; // Los meses en JavaScript comienzan en 0
var día = fechaActual.getDate();


// Formatear la fecha en el formato deseado (YYYY-MM-DD)
var fechaFormateada = año + '-' + mes.toString().padStart(2, '0') + '-' + día.toString().padStart(2, '0');

// Establecer el valor del campo de entrada de fecha
document.getElementById('Fecha').value = fechaFormateada;
//-------------Validar espacios en blanco-------------------

function validarFormulario() {
  var Cantidad = document.getElementById('Cantidad');
  var TConcentrado = document.getElementById('TConcentrado');
  var Observaciones = document.getElementById('Observaciones');
  var Cantidad = document.getElementById('Cantidad');
  // var NombreProveedor = document.getElementById("NombreProveedor").value;
  // var PilaIngreso = document.getElementById("PilaIngreso").value;


  var contenido = Cantidad.value.trimStart(); // Eliminar espacios en blanco al inicio y final
  var contenido2 = TConcentrado.value.trim(); // 
  var contenido3 = Observaciones.value.trim(); // 
  // var contenido4 = Cantidad.value.trim(); // 


  if (contenido === '') {
    Cantidad.value = ''
    return false; // Detener el envío del formulario
  }

  if (Cantidad < 0) {
    return false;
  }

  if (contenido.indexOf(' ') !== -1) {
    return false; // Detener el envío del formulario
  }

  //--------------------------------------------------------------
  if (contenido2 === "") {
    TConcentrado.value = ''
    return false; // Detener el envío del formulario
  }

  if (contenido2.indexOf(' ') !== -1) {
    return false; // Detener el envío del formulario
  }

  //---------------------------------------------------------------
  if (contenido3 === '') {
    Observaciones.value = ''
    return false; // Detener el envío del formulario
  }

  var selectField = document.forms["form"]["Tipo"];
  if (selectField.value == "") {
    // alert("Por favor, selecciona una opción.");
    return false; // Evita que se envíe el formulario
  }

  //---------------------------------------------------------------
  /*  if (contenido4 === '') {
     Cantidad.value = ''
     return false; // Detener el envío del formulario
   }
 
   if (contenido4.indexOf(' ') !== -1) {
     return false; // Detener el envío del formulario
   } */

  return true; // Permitir el envío del formulario
}



