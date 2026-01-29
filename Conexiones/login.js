/*Dos variables*/
// const Usuario = document.querySelector('#Usuario').value;
// const Contraseña = document.querySelector('#Contraseña').value;
/* Extraer el boton para ejecutar el fetch o axius*/

/*Localstorage con el token del login*/
function validarCedula() {
  const cedula = document.getElementById("Usuario").value;

  if (cedula.length !== 9) {
    alert("La cédula debe tener 9 dígitos.");
    return false;
  }

  if (!/^\d+$/.test(cedula)) {
    alert("La cédula solo puede contener números.");
    return false;
  }
  return true;
}

function validarCampos() {
  var user = document.getElementById("Usuario").value;
  var pass = document.getElementById("Contraseña").value;

  if (user === "" || pass === "") {
    alert("Por favor, completa todos los campos.");
    return false;
  }
  return true;
}

const loginButton = document.querySelector('#Registrar')

loginButton.addEventListener('click', async (e) => {
  e.preventDefault();
  const Usuario = document.querySelector('#Usuario').value;
  const Contraseña = document.querySelector('#Contraseña').value;
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  var raw = JSON.stringify({
    "usuario": Usuario,
    "contraseña": Contraseña
  });

  var requestOptions = {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow'
  };

  fetch("http://localhost:3000/login", requestOptions)
    .then(response => response.json())
    .then((result) => {
      console.log()
      if (result.data && result.success == true) {
        localStorage.setItem('token', result.token);
        localStorage.setItem("Rol", result.data[0].Rol)
        if (result.data[0].Rol == 'Administrador') {
          fetch(`http://localhost:3000/user/${Usuario}`, autenticacion('GET'))
            .then(response => response.json())
            .then((result) => {
              localStorage.setItem("nombre", result.data.Nombre)
              localStorage.setItem("nombrevalidar", result.data.NombreB)
              personalID()
            })
            .catch(error => console.log('error', error));
          window.location.href = 'barra.html'
        } else if (result.data[0].Rol == 'Empleado') {
          fetch(`http://localhost:3000/user/${Usuario}`, autenticacion('GET'))
            .then(response => response.json())
            .then((result) => {
              localStorage.setItem("nombre", result.data.Nombre)
              localStorage.setItem("nombrevalidar", result.data.NombreB)
              personalID()
            })
            .catch(error => console.log('error', error));
          window.location.href = 'empleado.html'
        } else {
          alert('No tienes los permisos necesarios');
        }
      } else {
        alert('Sus credenciales son incorrectas');
      }
    })
    .catch(error => console.log('error', error));
});

function autenticacion(tipo) {
  var myHeaders = new Headers();
  myHeaders.append("Authorization", localStorage.getItem("token"));

  var requestOptions = {
    method: tipo,
    headers: myHeaders,
    redirect: 'follow'
  };
  return requestOptions;
}

function personalID() {
  var requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  fetch(`http://localhost:3000/personal/${localStorage.getItem("nombrevalidar")}`, requestOptions)
    .then(response => response.json())
    .then((result) =>
      localStorage.setItem("IdPersonal", result.data.Id)
    )
    .catch(error => console.log('error', error));
}