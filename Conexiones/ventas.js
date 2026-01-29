// Código para tener fecha actual//

var fechaActual = new Date();
// Obtener los componentes de la fecha (año, mes y día)
var año = fechaActual.getFullYear();
var mes = fechaActual.getMonth() + 1; // Los meses en JavaScript comienzan en 0
var día = fechaActual.getDate();

agregarVenta()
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
const precio = document.querySelector('#Precio');
const Encargado = document.querySelector('#Encargado');
const $select = document.getElementById('Tipo')
const $select2 = document.getElementById('PilaIngreso')
const $select3 = document.getElementById('ventas')
const $select4 = document.getElementById('TPagog')

elegirOpc1($select3)
producto()
agregarPilas()
agregarProductos()

Encargado.value = localStorage.getItem("nombre")

elegirOpc3($select2, "pila")
elegirOpc($select4, "tipoPago")

function elegirOpc(opc, local) {
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        localStorage.setItem(local, selectedOption.value)
      }
    });
}

function elegirOpc3(opc, local) {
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

function producto() {
  $select.addEventListener('change',
    function () {
      var selectedOption = this.options[$select.selectedIndex];
      if (selectedOption.value != "null") {
        var requestOptions = {
          method: 'GET',
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/productos/${selectedOption.value}`, requestOptions)
          .then(response => response.json())
          .then(result => {
            localStorage.setItem("producto", selectedOption.value)
            localStorage.setItem("precio", result.data[0].PrecioKilo)
            localStorage.setItem("IVA", result.data[0].PorcientoIVA)
            precio.value = result.data[0].PrecioKilo
          })
          .catch(error => console.log('error', error));
      } else {
        precio.value = 0
      }
    });
}

function actualizar() {
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const Fecha = document.querySelector('#Fecha').value;
  const cantidad = document.querySelector('#Cantidad').value;
  const kilos = document.querySelector('#Kilos').value;
  const Observacion = document.querySelector('#Observaciones').value;
  const precio = kilos * localStorage.getItem("precio")
  const total = precio + (precio * localStorage.getItem("IVA") / 100)

  var raw = JSON.stringify({
    "Fecha": Fecha,
    "Kilos": kilos,
    "CantidadTilapias": cantidad,
    "subtotal": precio,
    "Total": total,
    "TipoPago": localStorage.getItem("tipoPago"),
    "Observaciones": Observacion,
    "IdPersonal": localStorage.getItem("IdPersonal"),
    "IdPila": localStorage.getItem("pila"),
    "IdProducto": localStorage.getItem("producto")
  });

  var requestOptions = {
    method: 'PUT',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/ventas/${localStorage.getItem("venta")}`, requestOptions)
    .then(response => response.text())
    .then(result => {
      console.log(result)
      window.location.href = 'tablaVentas.html';
    })
    .catch(error => console.log('error', error));
}

function elegirOpc1(opc) {
  opc.addEventListener('change',
    function () {
      var selectedOption = this.options[opc.selectedIndex];
      if (selectedOption.value != "null") {
        const Fecha = document.querySelector('#Fecha');
        const cantidad = document.querySelector('#Cantidad');
        const kilos = document.querySelector('#Kilos');
        const Observacion = document.querySelector('#Observaciones');
        const Pila = document.querySelector('#PilaIngreso');
        const Producto = document.querySelector('#Tipo');
        const preciokg = document.querySelector('#Precio');
        const TPagog = document.querySelector('#TPagog');
        var requestOptions = {
          method: 'GET',
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/ventas/${selectedOption.value}`, requestOptions)
          .then(response => response.json())
          .then((result) => {
            Fecha.value = result.data[0].Fecha
            cantidad.value = result.data[0].CantidadTilapias
            kilos.value = result.data[0].Kilos
            Observacion.value = result.data[0].Observaciones
            Pila.value = result.data[0].IdPila
            Producto.value = result.data[0].IdProducto
            preciokg.value = result.data[0].PrecioKilo
            TPagog.value = result.data[0].TipoPago
            localStorage.setItem("pila", result.data[0].IdPila)
            localStorage.setItem("producto", result.data[0].IdProducto)
            localStorage.setItem("TipoPago", result.data[0].TipoPago)
            localStorage.setItem("venta", selectedOption.value)

          })
      }
    });
}

//Enviar los datos--------------------------------------------------------------------------

function guardar() {
  if (validarFormulario()) {
    const Fecha = document.querySelector('#Fecha');
    const cantidad = document.querySelector('#Cantidad');
    const kilos = document.querySelector('#Kilos');
    const Observacion = document.querySelector('#Observaciones');
    const precio = kilos.value * localStorage.getItem("precio")
    const total = precio + (precio * localStorage.getItem("IVA") / 100)

    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var raw = JSON.stringify({
      "Fecha": Fecha.value,
      "Kilos": kilos.value,
      "CantidadTilapias": cantidad.value,
      "subtotal": precio,
      "Total": total,
      "TipoPago": localStorage.getItem("tipoPago"),
      "Observaciones": Observacion.value,
      "IdPersonal": localStorage.getItem("IdPersonal"),
      "IdPila": localStorage.getItem("pila"),
      "IdProducto": localStorage.getItem("producto"),
      "Lote": localStorage.getItem("lote"),
      "Estado": 1
    });

    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: raw,
      redirect: 'follow'
    };

    if (Cantidad.value <= localStorage.getItem("cantidadTotal")) {
      fetch("http://localhost:3000/ventas", requestOptions)
        .then(response => response.text())
        .then(result => {
          console.log(result)
          window.location.href = 'tablaVentas.html';
        })
        .catch(error => console.log('error', error));
    } else {
      window.alert("La cantidad ingresada es incorrecta")
    }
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



function agregarProductos() {
  fetch("http://localhost:3000/productos", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      listProducto(result.data)
    })
    .catch(error => console.log('error', error));
}

function listProducto(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = array[index].Producto
    $select.appendChild($option)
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

function agregarVenta() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch("http://localhost:3000/ventas", requestOptions)
    .then(response => response.json())
    .then((result) => {
      listVentas(result.data)
    })
}

function listVentas(array) {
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

                    CantDisponible2.innerHTML = `${cantidad2}`
                    CantLote.innerHTML = `${localStorage.getItem("lote")}`
                    //CantDisponible.textContent = `Cantidad Disponible: ${cantidad2} Lote: ${localStorage.getItem("lote")}`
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

//-------------Validar espacios en blanco-------------------

function validarFormulario() {
  var Kilos = document.getElementById('Kilos');
  var Precio = document.getElementById('Precio');
  var Cantidad = document.getElementById('Cantidad');
  var Observaciones = document.getElementById('Observaciones');


  var contenido = Kilos.value.trimStart(); // Eliminar espacios en blanco al inicio y final
  var contenido2 = Precio.value.trim(); // 
  var contenido3 = Cantidad.value.trim(); // 
  var contenido4 = Observaciones.value.trim(); // 


  if (contenido === '') {
    Kilos.value = ''
    return false; // Detener el envío del formulario
  }

  if (contenido < 0) {
    return false;
  }

  if (contenido.indexOf(' ') !== -1) {
    return false; // Detener el envío del formulario
  }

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