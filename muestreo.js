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

/-------------Validar espacios en blanco-------------------/

function validarFormulario() {
  var PesoPromedio = document.getElementById('PesoPromedio');
  var Observaciones = document.getElementById('Observaciones');

  var contenido2 = PesoPromedio.value.trim(); //  
  var contenido3 = Observaciones.value.trim(); //


  //--------------------------------------------------------------
  if (contenido2 === "") {
    PesoPromedio.value = ''
    return false; // Detener el envío del formulario
  }


  if (contenido3 === '') {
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

const $select2 = document.getElementById('NombreProveedor')
const $select3 = document.getElementById('PilaIngreso')
agregarPilas()
elegirOpc($select2, "pila")
elegirOpc($select3, "estado")

function agregar() {
  const fecha = document.getElementById('Fecha')
  const PesoPromedio = document.getElementById('PesoPromedio')
  const Observaciones = document.getElementById('Observaciones')
  const Cantidad= document.getElementById('Cantidad')

  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  var raw = JSON.stringify({
    "Fecha": fecha.value,
    "Cantidad": Cantidad.value,
    "PesoPromedio": PesoPromedio.value,
    "Aprobación": localStorage.getItem("estado"),
    "Observaciones": Observaciones.value,
    "IdPila": localStorage.getItem("pila"),
    "IdPersonal": localStorage.getItem("IdPersonal"),
    "Estado": 1
  });

  var requestOptions = {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  fetch("http://localhost:3000/muestreo", requestOptions)
    .then(response => response.text())
    .then(result => {
      console.log(result)
      window.location.href = 'tablaMuestreo.html';
    })
    .catch(error => console.log('error', error));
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

function agregarPilas() {
  fetch("http://localhost:3000/pilas/pilas/activas", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      listpilas(result.data)
    })
    .catch(error => console.log('error', error));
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