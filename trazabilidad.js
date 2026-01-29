var fechaActual = new Date();
var año = fechaActual.getFullYear();
var mes = fechaActual.getMonth() + 1;
var día = fechaActual.getDate();

const Encargado = document.querySelector('#Encargado');
Encargado.value = localStorage.getItem("nombre")
var fechaFormateada = año + '-' + mes.toString().padStart(2, '0') + '-' + día.toString().padStart(2, '0');
document.getElementById('Fecha').value = fechaFormateada;

function validarFormulario() {
  var PesoPromedio = document.getElementById('PesoPromedio');
  var Observaciones = document.getElementById('Observaciones');

  var contenido2 = PesoPromedio.value.trim(); //  
  var contenido3 = Observaciones.value.trim(); //


  //--------------------------------------------------------------
  if (contenido2 === "") {
    PesoPromedio.value = ''
    return false;
  }


  if (contenido3 === '') {
    Observaciones.value = ''
    return false;
  }


  //--------------------------OpcionesVali-----------
  var selectField = document.forms["form"]["Tipo"];
  if (selectField.value == "") {
    // alert("Por favor, selecciona una opción.");
    return false; // Evita que se envíe el formulario
  }

  return true;
}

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

const $select1 = document.getElementById('trazab')
const $select2 = document.getElementById('PilaActual')
const $select3 = document.getElementById('PilaDestino')

agregarTrazabilidadList()
agregarPilas()
agregarPilasD()
elegirOpc($select2, "pila")
elegirOpc2($select3, "pilaDest")
elegirOpc1()

function elegirOpc(opc, local) {
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        localStorage.setItem(local, selectedOption.value)
        ultimaTrazabilidad()
        calcular()
      }
    });
}

function elegirOpc1() {
  $select1.addEventListener('change',
    function () {
      var selectedOption = this.options[$select1.selectedIndex];
      if (selectedOption.value != "null") {
        const Fecha = document.querySelector('#Fecha');
        const Especie = document.querySelector('#tipoPez');
        const Cantidad = document.querySelector('#Cantidad');
        const Encargado = document.querySelector('#Encargado');
        const PilaActual = document.querySelector('#PilaActual');
        const PilaDestino = document.querySelector('#PilaDestino');

        var requestOptions = {
          method: 'GET',
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/trazabilidad/${selectedOption.value}`, requestOptions)
          .then(response => response.json())
          .then(result => {
            Fecha.value = result.data[0].Fecha
            Especie.value = result.data[0].TipoPez
            Cantidad.value = result.data[0].Cantidad
            Encargado.value = result.data[0].Encargado
            PilaActual.value = result.data[0].PilaActual
            PilaDestino.innerHTML = result.data[0].PilaDestino
            localStorage.setItem("pila", result.data[0].PilaActual)
            localStorage.setItem("pilaDest", result.data[0].PilaDestino)
            localStorage.setItem("muestreo", result.data[0].muestro)
            localStorage.setItem("lote", result.data[0].Lote)
            localStorage.setItem("trazab", selectedOption.value)
            localStorage.setItem("ultimoT", result.data[0].origen)
            PilaActual.disabled = true;
            PilaDestino.disabled = true;
            Cantidad.disabled = true;
          })
          .catch(error => console.log('error', error));
      }
    });
}

function actualizar() {
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const Fecha = document.querySelector('#Fecha');
  const Especie = document.querySelector('#tipoPez');

  var raw = JSON.stringify({
    "Fecha": Fecha.value,
    "PilaActual": localStorage.getItem("pila"),
    "PilaDestino": localStorage.getItem("pilaDest"),
    "TipoPez": Especie.value,
    "Cantidad": Cantidad.value,
    "Lote": localStorage.getItem("lote"),
    "origen": localStorage.getItem("ultimoT"),
    "muestro": localStorage.getItem("muestreo"),
    "IdPersonal": localStorage.getItem("IdPersonal"),
    "Estado": 1
  });

  var requestOptions = {
    method: 'PUT',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/trazabilidad/${localStorage.getItem("trazab")}`, requestOptions)
    .then(response => response.text())
    .then(result => {
      console.log(result)
      window.location.href = 'tablaTrazabilidad.html';
    })
    .catch(error => console.log('error', error));
}

function elegirOpc2(opc, local) {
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

function agregarPilasD() {
  fetch("http://localhost:3000/pilas", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      console.log(result.data)
      listpilasD(result.data)
    })
    .catch(error => console.log('error', error));
}


function listpilasD(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = array[index].Pila
    $select3.appendChild($option)
  }
}

function agregarTrazabilidadList() {
  fetch("http://localhost:3000/trazabilidad", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      console.log(result.data)
      listTrazabilidad(result.data)
    })
    .catch(error => console.log('error', error));
}

function listTrazabilidad(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = index + 1
    $select1.appendChild($option)
  }
}

function autenticacion(tipo) {
  var requestOptions = {
    method: tipo,
    redirect: 'follow'
  };
  return requestOptions;
}

function ultimoMuestreo() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/muestreo/ultimo/${localStorage.getItem("pila")}`, requestOptions)
    .then(response => response.json())
    .then(result => {
      console.log(result)
      if (result.data[0].Aprobación == null) {
        localStorage.setItem("Aprobación", 0)
      } else {
        localStorage.setItem("ultimoM", result.data[0].Id)
        localStorage.setItem("Aprobación", result.data[0].Aprobación)
      }
    })
    .catch(error => console.log('error', error));
}

function trazabilidad() {
  const Fecha = document.querySelector('#Fecha');
  const Especie = document.querySelector('#tipoPez');
  const Cantidad = document.querySelector('#Cantidad');

  var requestOptions2 = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/muestreo/ultimo/${localStorage.getItem("pila")}`, requestOptions2)
    .then(response => response.json())
    .then(result => {
      console.log(result)
      if (result.data[0].Aprobación == 1) {

        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
          "Fecha": Fecha.value,
          "PilaActual": localStorage.getItem("pila"),
          "PilaDestino": localStorage.getItem("pilaDest"),
          "TipoPez": Especie.value,
          "Cantidad": Cantidad.value,
          "Lote": localStorage.getItem("lote"),
          "origen": localStorage.getItem("ultimoT"),
          "muestro": result.data[0].Id,
          "IdPersonal": localStorage.getItem("IdPersonal"),
          "Estado": 1
        });

        var requestOptions = {
          method: 'POST',
          headers: myHeaders,
          body: raw,
          redirect: 'follow'
        };

        if (Cantidad.value <= localStorage.getItem("cantidadTotal")) {
          fetch("http://localhost:3000/trazabilidad", requestOptions)
            .then(response => response.text())
            .then(result => {
              console.log(result)
              const cant = localStorage.getItem("cantidadTotal") - Cantidad.value
              if (cant == 0) {
                actualizarPila2()
              }
              window.location.href = 'tablaTrazabilidad.html';
            })
            .catch(error => console.log('error', error));
          actualizarPila()
        } else {
          window.alert("La cantidad ingresada es incorrecta")
        }

      } else {
        window.alert("No se encuentra aprobada la trazabilidad")
      }
    })
    .catch(error => {
      window.alert("Serequiere un muetreo")
    });
}

function ultimaTrazabilidad() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/trazabilidad/ultimo/${localStorage.getItem("pila")}`, requestOptions)
    .then(response => response.json())
    .then(result => {
      localStorage.setItem("ultimoT", result.data[0].Id)
      localStorage.setItem("lote", result.data[0].Lote)
    })
    .catch(error => console.log('error', error));
}

function calcular() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/trazabilidad/ultimo/${localStorage.getItem("pila")}`, requestOptions)
    .then(response => response.json())
    .then(result => {
      const cantidadN = result.data[0].Cantidad

      var requestOptions3 = {
        method: 'GET',
        redirect: 'follow'
      };

      fetch(`http://localhost:3000/trazabilidad/cantidad/total/${localStorage.getItem("pila")}`, requestOptions3)
        .then(response => response.json())
        .then(result => {
          console.log(result)
          const cantidad = cantidadN - result.data[0].cantTotal

          var requestOptions3 = {
            method: 'GET',
            redirect: 'follow'
          };

          fetch(`http://localhost:3000/ventas/cantidad/${localStorage.getItem("pila")}/${localStorage.getItem("lote")}`, requestOptions3)
            .then(response => response.json())
            .then(result => {
              console.log(result)
              const cantidad3 = cantidad - result.data[0].cantTotal

              var requestOptions2 = {
                method: 'GET',
                redirect: 'follow'
              };

              fetch(`http://localhost:3000/mortalidad/${localStorage.getItem("pila")}/${localStorage.getItem("lote")}`, requestOptions2)
                .then(response => response.json())
                .then(result => {
                  console.log(result)
                  const cantidad2 = cantidad3 - result.data[0].Cantidad
                  localStorage.setItem("cantidadTotal", cantidad2)
                  if (cantidad2 == 0) {
                    actualizarPila2()
                    window.location.href = 'trazabilidad.html';
                  }
                  if (cantidad != 0) {
                    const CantDisponible = document.querySelector("#CantDisponible")
                    CantDisponible.style.display = "block"

                    const CantDisponible2 = document.querySelector("#CantDisponible2")
                    const CantLote = document.querySelector("#CantLote")
                    //CantDisponible.textContent = `Cantidad Disponible ${cantidad2} Lote: ${localStorage.getItem("lote")}`
                    CantDisponible2.innerHTML = `${cantidad2}`
                    CantLote.innerHTML = `${localStorage.getItem("lote")}`
                  } else {
                    const CantDisponible = document.querySelector("#CantDisponible")
                    CantDisponible.style.display = "block"

                    const CantDisponible2 = document.querySelector("#CantDisponible2")
                    const CantLote = document.querySelector("#CantLote")

                    CantDisponible2.innerHTML = `${cantidadN}`
                    CantLote.innerHTML = ` ${localStorage.getItem("lote")}`
                    //CantDisponible.textContent = `Cantidad Disponible ${cantidadN} Lote: ${localStorage.getItem("lote")}`
                  }
                })
                .catch(error => console.log('error', error));
            })
            .catch(error => console.log('error', error));
        })
        .catch(error => console.log('error', error));
    })
    .catch(error => console.log('error', error));

}

function actualizarPila() {
  var requestOptions = {
    method: 'PUT',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/pilas/1/${localStorage.getItem("pilaDest")}`, requestOptions)
    .then(response => response.text())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}

function actualizarPila2() {
  var requestOptions = {
    method: 'PUT',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/pilas/0/${localStorage.getItem("pila")}`, requestOptions)
    .then(response => response.text())
    .then(result => console.log(result))
    .catch(error => console.log('error', error));
}