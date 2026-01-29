const $select = document.querySelector("#Proveedor")
const $select2 = document.querySelector("#Tcedula")
agregarProveedor()


elegirOpc()
elegirOpc2()


if (localStorage.getItem("abrir")=="si") {
  console.log(localStorage.getItem("abrir"))
  document.querySelector('#Registrar').style.display = "none"
  document.querySelector('#Actualizar').style.display = "block"
  document.querySelector('#Elim').style.display = "block"
}
if (localStorage.getItem("abrir")=="no") {
  console.log(localStorage.getItem("abrir"))
  document.querySelector('#Registrar').style.display = "block"
  document.querySelector('#Actualizar').style.display = "none"
  document.querySelector('#Elim').style.display = "none"
}


function elegirOpc2() {
  $select2.addEventListener('change',
    function () {
      var selectedOption = this.options[$select2.selectedIndex];
      if (selectedOption.value != "null") {
        localStorage.setItem("tipoCed", selectedOption.value)
      }
    });
}

function elegirOpc() {

  var tipoProveedor = document.getElementById("TProveedor");
  var nombreProveedor = document.getElementById("NProveedor");
  var direccion = document.getElementById("Dirección");
  var nombreContacto = document.getElementById("NContacto");
  var tipoCedula = document.getElementById("Tcedula");
  var cedula = document.getElementById("Cedula");
  var telefono = document.getElementById("Telefono");
  var email = document.getElementById("Email");
  var provincia = document.getElementById("Provincia");
  var canton = document.getElementById("Canton");
  var distrito = document.getElementById("Distrito");

  $select.addEventListener('change',
    function () {
      var selectedOption = this.options[$select.selectedIndex];
      if (selectedOption.value != "null") {

        var requestOptions = {
          method: 'GET',
          redirect: 'follow'
        };

        fetch(`http://localhost:3000/proveedor/${selectedOption.value}`, requestOptions)
          .then(response => response.json())
          .then(result => {
            localStorage.setItem("id",selectedOption.value)
            tipoProveedor.value = result.data[0].TipoProveedor
            nombreProveedor.value = result.data[0].Proveedor
            direccion.value = result.data[0].Direccion
            nombreContacto.value = result.data[0].Contacto
            tipoCedula.value = result.data[0].TipoCedula
            localStorage.setItem("tipoCed", result.data[0].TipoCedula)
            telefono.value = result.data[0].Telefono
            email.value = result.data[0].Correo
            cedula.value = result.data[0].Cedula
            provincia.value = result.data[0].Provincia
            localStorage.setItem("provincia", result.data[0].Provincia)
            //canton.value = result.data[0].Canton
            localStorage.setItem("canton", result.data[0].Canton)
            //distrito.value = result.data[0].Distrito
            localStorage.setItem("distrito", result.data[0].Distrito)
          })
          .catch(error => console.log('error', error));
      }
    });
}


function agregarProveedor() {
  fetch("http://localhost:3000/proveedor", autenticacion("GET"))
    .then(response => response.json())
    .then((result) => {
      console.log(result.data)
      listproveedor(result.data)
    })
    .catch(error => console.log('error', error));
}

function listproveedor(array) {
  for (let index = 0; index < array.length; index++) {
    const $option = document.createElement("option")
    $option.value = array[index].Id
    $option.innerHTML = index + 1
    $select.appendChild($option)
  }
}

function actualizar() {

  var tipoProveedor = document.getElementById("TProveedor");
  var nombreProveedor = document.getElementById("NProveedor");
  var direccion = document.getElementById("Dirección");
  var nombreContacto = document.getElementById("NContacto");
  var cedula = document.getElementById("Cedula");
  var telefono = document.getElementById("Telefono");
  var email = document.getElementById("Email");

  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  var raw = JSON.stringify({
    "TipoProveedor": tipoProveedor.value,
    "Proveedor": nombreProveedor.value,
    "Direccion": direccion.value,
    "Provincia": localStorage.getItem("provincia"),
    "Canton": localStorage.getItem("canton"),
    "Distrito": localStorage.getItem("distrito"),
    "TipoCedula": localStorage.getItem("tipoCed"),
    "Cedula": cedula.value,
    "Contacto": nombreContacto.value,
    "Telefono": telefono.value,
    "Correo": email.value
  });

  var requestOptions = {
    method: 'PUT',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/proveedor/${localStorage.getItem("id")}`, requestOptions)
    .then(response => response.text())
    .then(result => {
      console.log(result)
      window.location.href = 'tablaproveedores.html';
    })
    .catch(error => console.log('error', error));
}

function agregar() {

  var tipoProveedor = document.getElementById("TProveedor").value;
  var nombreProveedor = document.getElementById("NProveedor").value;
  var direccion = document.getElementById("Dirección").value;
  var nombreContacto = document.getElementById("NContacto").value;
  var tipoCedula = document.getElementById("Tcedula").value;
  var cedula = document.getElementById("Cedula").value;
  var telefono = document.getElementById("Telefono").value;
  var email = document.getElementById("Email").value;

  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  var raw = JSON.stringify({
    "TipoProveedor": tipoProveedor,
    "Proveedor": nombreProveedor,
    "Direccion": direccion,
    "Provincia": localStorage.getItem("provincia"),
    "Canton": localStorage.getItem("canton"),
    "Distrito": localStorage.getItem("distrito"),
    "TipoCedula": tipoCedula,
    "Cedula": cedula,
    "Contacto": nombreContacto,
    "Telefono": telefono,
    "Correo": email,
    "Estado": 1
  });

  var requestOptions = {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  fetch("http://localhost:3000/proveedor", requestOptions)
    .then(response => response.text())
    .then(result => {
      console.log(result)
      window.location.href = 'tablaproveedores.html';
    })
    .catch(error => console.log('error', error));

}

function autenticacion(tipo) {
  var requestOptions = {
    method: tipo,
    redirect: 'follow'
  };
  return requestOptions;
}