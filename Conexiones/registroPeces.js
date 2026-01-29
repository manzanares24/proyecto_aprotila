// Código para tener fecha actual//

var fechaActual = new Date();
// Obtener los componentes de la fecha (año, mes y día)
var año = fechaActual.getFullYear();
var mes = fechaActual.getMonth() + 1; // Los meses en JavaScript comienzan en 0
var día = fechaActual.getDate();

agregarPeces()

// Formatear la fecha en el formato deseado (YYYY-MM-DD)
var fechaFormateada = año + '-' + mes.toString().padStart(2, '0') + '-' + día.toString().padStart(2, '0');

// Establecer el valor del campo de entrada de fecha
document.getElementById('Fecha').value = fechaFormateada;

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

const Encargado = document.querySelector('#Encargado');
const $select1 = document.getElementById('NombreProveedor')
const $select2 = document.getElementById('PilaIngreso')
const $select3 = document.getElementById('peces')
elegirOpc1($select3)
agregarProveedor()
agregarPilas()
Encargado.value = localStorage.getItem("nombre")

elegirOpc($select1, "proveedor")
elegirOpc($select2, "pila")

function elegirOpc(opc, local) {
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        localStorage.setItem(local, selectedOption.value)
      }
    });
}
function actualizar() {
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const Fecha = document.querySelector('#Fecha');
  const Lote = document.querySelector('#Lote');
  const LoteProveedor = document.querySelector('#LoteProveedor');
  const PilaProveedor = document.querySelector('#PilaProveedor');
  const Especie = document.querySelector('#Especie');
  const Cantidad = document.querySelector('#Cantidad');

  var raw = JSON.stringify({
    "FechaIngreso": Fecha.value,
    "Especie": Especie.value,
    "Cantidad": Cantidad.value,
    "Lote": Lote.value,
    "LoteProveedor": LoteProveedor.value,
    "PilaProveedor": PilaProveedor.value,
    "IdPila": localStorage.getItem("pila"),
    "IdPersonal": localStorage.getItem("IdPersonal"),
    "IdProveedor": localStorage.getItem("proveedor")
  });

  var requestOptions = {
    method: 'PUT',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/peces/${localStorage.getItem("idPez")}`, requestOptions)
    .then(response => response.text())
    .then(result => {
      console.log(result)
      window.location.href = 'tablasRegistroPeces.html';
    })
    .catch(error => console.log('error', error));
}

function elegirOpc1(opc) {
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        const Fecha = document.querySelector('#Fecha');
        const Lote = document.querySelector('#Lote');
        const LoteProveedor = document.querySelector('#LoteProveedor');
        const PilaProveedor = document.querySelector('#PilaProveedor');
        const Especie = document.querySelector('#Especie');
        const Cantidad = document.querySelector('#Cantidad');
        const Pila = document.querySelector('#PilaIngreso');
        const Proveedor = document.querySelector('#NombreProveedor');

        var requestOptions = {
          method: 'GET',
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/peces/${selectedOption.value}`, requestOptions)
          .then(response => response.json())
          .then((result) => {
            console.log(result.data)
            Fecha.value = result.data[0].FechaIngreso
            Lote.value = result.data[0].Lote
            LoteProveedor.value = result.data[0].LoteProveedor
            Cantidad.value = result.data[0].Cantidad
            PilaProveedor.value = result.data[0].PilaProveedor
            localStorage.setItem("pila", result.data[0].IdP)
            Proveedor.value = result.data[0].IdProveedor
            localStorage.setItem("proveedor", result.data[0].IdProveedor)
            Especie.value = result.data[0].Especie
            localStorage.setItem("idPez", selectedOption.value)
            Pila.disabled = true;
            Lote.disabled = true;
            Cantidad.disabled = true;
          })
      }
    });
}

//Enviar los datos--------------------------------------------------------------------------
const RePeForm = document.querySelector('#form');
const RePeButton = document.querySelector('#Registrar');

RePeButton.addEventListener('click', (event) => {

  var requestOptions2 = {
    method: 'PUT',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/pilas/${localStorage.getItem("pila")}`, requestOptions2)
    .then(response => response.text())
    .then(result => {
      console.log(result)
      registroPez()
    })
    .catch(error => console.log('error', error));
});

function registroPez() {
  if (validarFormulario()) {
    const Fecha = document.querySelector('#Fecha').value;
    const Lote = document.querySelector('#Lote');
    const LoteProveedor = document.querySelector('#LoteProveedor');
    const PilaProveedor = document.querySelector('#PilaProveedor').value;
    const Especie = document.querySelector('#Especie').value;
    const Cantidad = document.querySelector('#Cantidad').value;

    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var raw = JSON.stringify({
      "FechaIngreso": Fecha,
      "Especie": Especie,
      "Cantidad": Cantidad,
      "Lote": Lote.value,
      "LoteProveedor": LoteProveedor.value,
      "PilaProveedor": PilaProveedor,
      "IdPersonal": localStorage.getItem("IdPersonal"),
      "IdProveedor": localStorage.getItem("proveedor"),
      "IdPila": localStorage.getItem("pila"),
      "Estado": 1
    });

    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: raw,
      redirect: 'follow'
    };

    fetch("http://localhost:3000/peces", requestOptions)
      .then(response => response.text())
      .then(result => {
        agregarTrazabilidad()
        actualizarPila()
        window.location.href = 'tablasRegistroPeces.html';
      })
      .catch(error => window.alert("El Lote existe"));
  }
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

function agregarPilas() {
  fetch("http://localhost:3000/pilas", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      console.log(result.data)
      listpilas(result.data)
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

function listpilas(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = array[index].Pila
    $select2.appendChild($option)
  }
}

function agregarPeces() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch("http://localhost:3000/peces", requestOptions)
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

function agregarTrazabilidad() {
  const Fecha = document.querySelector('#Fecha');
  const Lote = document.querySelector('#Lote');
  const Especie = document.querySelector('#Especie');
  const Cantidad = document.querySelector('#Cantidad');

  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  var raw = JSON.stringify({
    "Fecha": Fecha.value,
    "PilaActual": localStorage.getItem("pila"),
    "PilaDestino": 0,
    "TipoPez": Especie.value,
    "Cantidad": Cantidad.value,
    "Lote": Lote.value,
    "origen": 0,
    "muestro": 0,
    "IdPersonal": localStorage.getItem("IdPersonal"),
    "Estado": 1
  });

  var requestOptions = {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  fetch("http://localhost:3000/trazabilidad", requestOptions)
    .then(response => response.text())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}

function actualizarPila() {

  var requestOptions = {
    method: 'PUT',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/pilas/1/${localStorage.getItem("pila")}`, requestOptions)
    .then(response => response.text())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}

function agregarRelacion() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch("http://localhost:3000/registrarRelacion", requestOptions)
    .then(response => response.text())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}


function validarLote(lote) {
  var requestOptions4 = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch("http://localhost:3000/peces/lotes/ingresados", requestOptions4)
    .then(response => response.json())
    .then(result => {
      for (let index = 0; index < result.data.length; index++) {
        if (result.data[index].Lote == lote) {
          return false
        } else {
          return true
        }
      }
    })
    .catch(error => console.log('error', error));
}

//-------------Validar espacios en blanco-------------------

function validarFormulario() {
  var LoteProveedor = document.getElementById('LoteProveedor');
  var PilaProveedor = document.getElementById('PilaProveedor');
  var Especie = document.getElementById('Especie');
  var Cantidad = document.getElementById('Cantidad');
  // var NombreProveedor = document.getElementById("NombreProveedor").value;
  // var PilaIngreso = document.getElementById("PilaIngreso").value;


  var contenido = LoteProveedor.value.trimStart(); // Eliminar espacios en blanco al inicio y final
  var contenido2 = PilaProveedor.value.trim(); // 
  var contenido3 = Especie.value.trim(); // 
  var contenido4 = Cantidad.value.trim(); // 


  if (contenido === '') {
    LoteProveedor.value = ''
    return false; // Detener el envío del formulario
  }

  if (contenido.indexOf(' ') !== -1) {
    return false; // Detener el envío del formulario
  }

  //--------------------------------------------------------------
  if (contenido2 === "") {
    PilaProveedor.value = ''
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
    Especie.value = ''
    return false; // Detener el envío del formulario
  }

  if (contenido3.indexOf(' ') !== -1) {
    return false; // Detener el envío del formulario
  }

  //---------------------------------------------------------------
  if (contenido4 === '') {
    Cantidad.value = ''
    return false; // Detener el envío del formulario
  }

  if (contenido4 < 0) {
    return false;
  }

  if (contenido4.indexOf(' ') !== -1) {
    return false; // Detener el envío del formulario
  }

  //---------------------------Validacion selects---------------------------------
  // if (NombreProveedor === "") {
  //   alert("Por favor, selecciona una opción de proveedor.");
  //   return false; // Evita el envío del formulario
  // }

  // if (PilaIngreso === "null") {
  //   alert("Por favor, selecciona una opción de PilaIngreso.");
  //   return false; // Evita el envío del formulario
  // }

  return true; // Permitir el envío del formulario
}