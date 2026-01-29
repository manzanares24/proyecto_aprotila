// Código para tener fecha actual//

var fechaActual = new Date();
// Obtener los componentes de la fecha (año, mes y día)
var año = fechaActual.getFullYear();
var mes = fechaActual.getMonth() + 1; // Los meses en JavaScript comienzan en 0
var día = fechaActual.getDate();

const Encargado = document.querySelector('#Encargado');
Encargado.value = localStorage.getItem("nombre")

// Formatear la fecha en el formato deseado (YYYY-MM-DD)
var fechaFormateada = año + '-' + mes.toString().padStart(2, '0') + '-' + día.toString().padStart(2, '0');

// Establecer el valor del campo de entrada de fecha
document.getElementById('Fecha').value = fechaFormateada;

const text = document.getElementById("medida")
text.style.color = "#3cb83e"
text.style.fontSize = "18px"

if (localStorage.getItem("abrir") == "si") {
  console.log(localStorage.getItem("abrir"))
  document.querySelector('#Registrar').style.display = "none"
  document.querySelector('#Actualizar').style.display = "block"
  document.querySelector('#Elim').style.display = "block"
}
if (localStorage.getItem("abrir") == "no") {
  console.log(localStorage.getItem("abrir"))
  document.querySelector('#Registrar').style.display = "block"
  document.querySelector('#Actualizar').style.display = "none"
  document.querySelector('#Elim').style.display = "none"
}

agregarCantidadCompras()

const $select1 = document.getElementById('Proveedor')
const $select2 = document.getElementById('Tipo')
const $select3 = document.getElementById('compras')
elegirOpc1($select3)
agregarcompras()
agregarProveedor()
Encargado.value = localStorage.getItem("nombre")

elegirOpc($select2, "tipoCompra")

function elegirOpc(opc, local) {
  opc.addEventListener('change',
    function () {
      const text = document.getElementById("medida")
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        localStorage.setItem(local, selectedOption.value)
        validar()
      }
    });
}

elegirOpcProvedor()

function elegirOpcProvedor() {
  $select1.addEventListener('change',
    function () {
      var selectedOption = this.options[$select1.selectedIndex];
      if (selectedOption.value != "null") {
        localStorage.setItem("proveedor", selectedOption.value)
      }
    });
}


function validar() {
  if (localStorage.getItem("tipoCompra") != null) {
    const text = document.getElementById("medida")
    var requestOptions = {
      method: 'GET',
      redirect: 'follow'
    };

    fetch(`http://localhost:3000/compraProductos/${localStorage.getItem("tipoCompra")}`, requestOptions)
      .then(response => response.json())
      .then(result => {
        console.log(result.data[0].UnidadMedia)
        text.textContent = `${result.data[0].UnidadMedia}`
      })
      .catch(error => console.log('error', error));
  }

}

function ultimoRegistro() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/compras/ultima/${localStorage.getItem("tipoCompra")}`, requestOptions)
    .then(response => response.json())
    .then(result => {
      localStorage.setItem("ultimoRegistro", result.data[0].Id)
    })
    .catch(error => console.log('error', error));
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

function elegirOpc1(opc) {
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        const text = document.getElementById("medida")
        const Fecha = document.querySelector('#Fecha');
        const Cantidad = document.querySelector('#Cantidad');
        const Tipo = document.querySelector('#Tipo');
        const Proveedor = document.querySelector('#Proveedor');
        const Marca = document.querySelector('#Marca');
        const PrecioCompra = document.querySelector('#PrecioCompra');
        const Observaciones = document.querySelector('#Observaciones');
        const FechaV = document.querySelector('#FechaV');

        localStorage.setItem("comprasR", selectedOption.value)
        var requestOptions = {
          method: 'GET',
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/compras/${selectedOption.value}`, requestOptions)
          .then(response => response.json())
          .then((result) => {
            Fecha.value = result.data[0].Fecha
            FechaV.value = result.data[0].FechaVencimiento
            text.textContent = `${result.data[0].UnidadMedia}`
            Cantidad.value = result.data[0].unidadMedida
            Tipo.value = result.data[0].IdCompraProducto
            Marca.value = result.data[0].Marca
            Proveedor.value = result.data[0].IdProveedor
            PrecioCompra.value = result.data[0].PrecioTotal
            Observaciones.value = result.data[0].Observaciones
            localStorage.setItem("cantidadAnt", result.data[0].unidadMedida)
            localStorage.setItem("precioAnt", result.data[0].PrecioTotal)
            localStorage.setItem("tipoCompra", result.data[0].IdCompraProducto)
            localStorage.setItem("proveedor",result.data[0].IdProveedor)
            ultimoRegistro()
          })
      }
    });
}

function actualizarEntrada(valor, cantidad, precio) {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/entrada/${valor}/${cantidad}/${precio}`, requestOptions)
    .then(response => response.text())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}

function actualizarEntFrom(valor, cantidad, cantidad2, precio) {

  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/actualizaInv/1/${valor}/${cantidad}/${cantidad2}/${precio}`, requestOptions)
    .then(response => response.json())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}

function agregarProveedor() {

  fetch("http://localhost:3000/proveedor", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      console.log(result.data)
      list(result.data)
    })
    .catch(error => console.log('error', error));
}

function list(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = array[index].Proveedor
    $select1.appendChild($option)
  }
}

//Enviar los datos--------------------------------------------------------------------------

function registrar() {

  const Fecha = document.querySelector('#Fecha');
  const FechaV = document.querySelector('#FechaV');
  const Cantidad = document.querySelector('#Cantidad');
  const PrecioCompra = document.querySelector('#PrecioCompra');
  const Marca = document.querySelector('#Marca');
  const Observaciones = document.querySelector('#Observaciones');
  const precio = (PrecioCompra.value / Cantidad.value).toFixed(2)

  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  var raw = JSON.stringify({
    "Fecha": Fecha.value,
    "FechaVencimiento": FechaV.value,
    "unidadMedida": Cantidad.value,
    "PrecioTotal": PrecioCompra.value,
    "Marca": Marca.value,
    "Observaciones": Observaciones.value,
    "IdPersonal": localStorage.getItem("IdPersonal"),
    "IdCompraProducto": localStorage.getItem("tipoCompra"),
    "IdProveedor": localStorage.getItem("proveedor"),
    "Estado": 1
  });

  var requestOptions = {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  fetch("http://localhost:3000/compras", requestOptions)
    .then(response => response.text())
    .then(result => {
      console.log(result)
      actualizarEntrada(localStorage.getItem("tipoCompra"), Cantidad.value, precio)
      window.location.href = 'tablacompras.html'
    })
    .catch(error => console.log('error', error));
}

function actualizar() {
  const Fecha = document.querySelector('#Fecha');
  const FechaV = document.querySelector('#FechaV');
  const Cantidad = document.querySelector('#Cantidad');
  const PrecioCompra = document.querySelector('#PrecioCompra');
  const Marca = document.querySelector('#Marca');
  const Observaciones = document.querySelector('#Observaciones');
  const precio = (PrecioCompra.value / Cantidad.value).toFixed(2)

  ultimaCompraRegistrada()

  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  var raw = JSON.stringify({
    "Fecha": Fecha.value,
    "FechaVencimiento": FechaV.value,
    "unidadMedida": Cantidad.value,
    "PrecioTotal": PrecioCompra.value,
    "Marca": Marca.value,
    "Observaciones": Observaciones.value,
    "IdPersonal": localStorage.getItem("IdPersonal"),
    "IdCompraProducto": localStorage.getItem("tipoCompra"),
    "IdProveedor": localStorage.getItem("proveedor")
  });

  var requestOptions = {
    method: 'PUT',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  if (localStorage.getItem("ultimoRegistro") == localStorage.getItem("comprasR") && localStorage.getItem("cantidadDisp") >= localStorage.getItem("cantidadAnt") && Cantidad.value != localStorage.getItem("cantidadAnt") || localStorage.getItem("ultimoRegistro") == localStorage.getItem("comprasR") && PrecioCompra.value != localStorage.getItem("precioAnt") && localStorage.getItem("cantidadDisp") >= localStorage.getItem("cantidadAnt")) {
    fetch(`http://localhost:3000/compras/${localStorage.getItem("comprasR")}`, requestOptions)
      .then(response => response.text())
      .then(result => {
        console.log(result)
        actualizarEntFrom(localStorage.getItem("tipoCompra"), localStorage.getItem("cantidadAnt"), Cantidad.value, precio)
        window.location.href = 'tablacompras.html'
      })
      .catch(error => console.log('error', error));
  } else {
    window.alert("No se puede modificar la compra.")
  }
}




function agregarcompras() {
  fetch("http://localhost:3000/compraProductos", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      console.log(result.data)
      listCompra(result.data)
    })
    .catch(error => console.log('error', error));
}


function listCompra(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = array[index].Producto
    $select2.appendChild($option)
  }
}

function agregarCantidadCompras() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch("http://localhost:3000/compras", requestOptions)
    .then(response => response.json())
    .then((result) => {
      listPeces(result.data)
    })
}

function listPeces(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = index + 1
    $select3.appendChild($option)
  }
}

function autenticacion(tipo) {
  var requestOptions = {
    method: tipo,
    redirect: 'follow'
  };
  return requestOptions;
}

//Función para que Fecha de Vencimiento no permita agregar un dia, mes o año menor a la fecha actual
function setupPage() {
  // Función para obtener la fecha actual en formato "yyyy-mm-dd"
  function getCurrentDate() {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const day = String(today.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
  }

  // Configurar fecha mínima para un input de fecha
  const fechaInput = document.getElementById("FechaV");
  fechaInput.min = getCurrentDate();
  setInterval(() => {
      fechaInput.min = getCurrentDate();
  }, 86400000);

  // Formatear fecha en "yyyy-mm-dd" y establecer en un campo de entrada
  const fecha = new Date();
  const año = fecha.getFullYear();
  const mes = fecha.getMonth() + 1;
  const día = fecha.getDate();
  const fechaFormateada = `${año}-${mes.toString().padStart(2, '0')}-${día.toString().padStart(2, '0')}`;
  document.getElementById('Fecha').value = fechaFormateada;

  // Modificar estilos de un elemento
  const text = document.getElementById("medida");
  text.style.color = "#3cb83e";
  text.style.fontSize = "18px";
}

// Llamar a la función cuando la página cargue
window.onload = setupPage;

//-------------Validar espacios en blanco-------------------

function validarFormulario() {
  var PrecioCompra = document.getElementById('PrecioCompra');
  var Cantidad = document.getElementById('Cantidad');
  var Observaciones = document.getElementById('Observaciones');

  var contenido2 = PrecioCompra.value.trim(); // 
  var contenido3 = Cantidad.value.trim(); // 
  var contenido4 = Observaciones.value.trim(); //


  //--------------------------------------------------------------
  if (contenido2 === "") {
    Precio.value = ''
    return false; // Detener el envío del formulario
  }

  if (contenido2 < 0) {
    return false;
  }

  if (contenido2.indexOf(' ') !== -1) {
    return false; // Detener el envío del formulario
  }

  //---------------------------------------------------------------
  if (contenido3 === '') {
    Cantidad.value = ''
    return false; // Detener el envío del formulario
  }

  if (contenido3 < 0) {
    return false;
  }

  if (contenido3.indexOf(' ') !== -1) {
    return false; // Detener el envío del formulario
  }

  //---------------------------------------------------------------
  if (contenido4 === '') {
    Observaciones.value = ''
    return false; // Detener el envío del formulario
  }

  //--------------------------OpcionesVali-----------
  var selectField = document.forms["form"]["Tipo"];
  if (selectField.value == "") {
    // alert("Por favor, selecciona una opción.");
    return false; // Evita que se envíe el formulario
  }

  return true; // Permitir el envío del formulario
}