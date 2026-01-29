var myHeaders = new Headers();
myHeaders.append("Authorization", localStorage.getItem("token"));
cargarList()
fetch("http://localhost:3000/user", opciones("GET", myHeaders))
    .then(response => response.json())
    .then((result) => {
        mostrar(result.data)
        list(result.data)
    })
    .catch(error => console.log('error', error));

function mostrar(users) {
    try {
        let content = ``;
        users.forEach((user, index) => {
            content += `
                <tr id="${index + 1}">
                <td id="${user.Id}">${formatoNumeros(index)}</td>
                    <td data-label="Usuario">${user.Usuario}</td>
                    <td data-label="Contraseña"><input type="password" id="contra" value="${user.Contraseña}" readonly></td>
                    <td data-label="Rol">${user.Rol}</td>
                </tr>`;
        });
        document.querySelector("#tabla").innerHTML = content;
    } catch (ex) {
        alert(ex);
    }
}
function formatoNumeros(index) {
    if (index + 1 < 10) {
        return `00${index + 1}`;
    } else if (index + 1 < 100) {
        return `0${index + 1}`;
    } else {
        return `${index + 1}`;
    }
}
const $select1 = document.getElementById('usuarios')
const $select2 = document.getElementById('usuarios1')
const $select3 = document.getElementById('personal')

function User(ventana, ventana2, ventana3) {
    if (document.querySelector(ventana).style.display == "block") {
        document.querySelector(ventana).style.display = "none"
    } else {
        document.querySelector(ventana).style.display = "block"
        document.querySelector(ventana2).style.display = "none"
        document.querySelector(ventana3).style.display = "none"
    }
}
elegirOpc($select1)

function elegirOpc(opc) {
    opc.addEventListener('change',
        function () {
            var selectedOption = this.options[opc.selectedIndex];
            if (selectedOption.value != "null") {
                localStorage.setItem("eliminar", selectedOption.value)
            }
        });
}

function eliminarUser() {
    fetch(`http://localhost:3000/user/${localStorage.getItem("eliminar")}`, opciones("DELETE", myHeaders))
        .then(response => response.text())
        .then(result => {
            console.log(result)
            window.location.href = 'tablausuarios.html';
        })
        .catch(error => console.log('error', error));
    document.querySelector("#Vent").style.display = "none"
}

function registrar() {

    try {

        const usuario = document.querySelector("#Usuario1")
        const contraseña = document.querySelector("#Contraseña1")
        const rol = document.querySelector("#Rol1")
        var myHeaders = new Headers();
        myHeaders.append("Authorization", localStorage.getItem("token"));

        myHeaders.append("Content-Type", "application/json");
        var raw = JSON.stringify({
            "Usuario": usuario.value,
            "Contraseña": contraseña.value,
            "Rol": rol.value,
            "IdPersonal": localStorage.getItem("personasID")
        });

        var requestOptions = {
            method: 'POST',
            headers: myHeaders,
            body: raw,
            redirect: 'follow'
        };

        fetch("http://localhost:3000/user", requestOptions)
            .then(response => response.json())
            .then((result) => {
                console.log(result.success)
                if (result.success == true) {
                    window.alert("Usuario Registrado.")
                } else {
                    window.alert("La persona posee una cuenta.")
                }
                window.location.href = 'tablausuarios.html';

            })
            .catch(error => console.log(error));
    } catch (error) {
        window.alert("La persona ya posee una cuenta.")
    }


}


elegirOpc2($select2)

function elegirOpc2(opc) {
    const contraseña = document.querySelector("#Contraseña")
    const rol = document.querySelector("#Rol")
    opc.addEventListener('change',
        function () {
            var selectedOption = this.options[opc.selectedIndex];
            if (selectedOption.value != "null") {
                fetch(`http://localhost:3000/user/${selectedOption.value}`, opciones("GET", myHeaders))
                    .then(response => response.json())
                    .then((result) => {
                        contraseña.value = result.data.Contraseña
                        rol.value = result.data.Rol
                        localStorage.setItem("valor", selectedOption.value)
                    })
                    .catch(error => console.log('error', error));
            }
        });
}

elegirOpc3($select3)

function elegirOpc3(opc) {
    var requestOptions = {
        method: 'GET',
        redirect: 'follow'
    };
    opc.addEventListener('change',
        function () {
            var selectedOption = this.options[opc.selectedIndex];
            if (selectedOption.value != "null") {
                fetch(`http://localhost:3000/personal/${selectedOption.value}`, requestOptions)
                    .then(response => response.json())
                    .then((result) => {
                        localStorage.setItem("personasID", result.data.Id)
                    })
                    .catch(error => console.log('error', error));
            }
        });
}

function actualiza() {
    const contraseña = document.querySelector("#Contraseña")
    const rol = document.querySelector("#Rol")
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", localStorage.getItem("token"));
    var raw = JSON.stringify({
        "Contraseña": contraseña.value,
        "Rol": rol.value
    });
    var requestOptions = {
        method: 'PUT',
        headers: myHeaders,
        body: raw,
        redirect: 'follow'
    };
    fetch(`http://localhost:3000/user/${localStorage.getItem("valor")}`, requestOptions)
        .then(response => response.text())
        .then(result => {
            console.log(result)
            window.location.href = 'tablausuarios.html';
        })
        .catch(error => console.log('error', error));
    document.querySelector("#Vent2").style.display = "none"
}

function opciones(metodo, validar) {
    var requestOptions = {
        method: metodo,
        headers: validar,
        redirect: 'follow'
    };
    return requestOptions
}

function list(array) {
    for (let index = 0; index < array.length; index++) {
        const $option = document.createElement("option")
        $option.value = array[index].Usuario
        $option.innerHTML = array[index].Usuario
        const $option2 = document.createElement("option")
        $option2.value = array[index].Usuario
        $option2.innerHTML = array[index].Usuario
        $select2.appendChild($option2)
        $select1.appendChild($option)
    }
}


function cargarList() {
    var requestOptions = {
        method: 'GET',
        redirect: 'follow'
    };

    fetch("http://localhost:3000/personal", requestOptions)
        .then(response => response.json())
        .then((result) => {
            list2(result.data)
        })
        .catch(error => console.log('error', error));
}

function list2(array) {
    for (let index = 0; index < array.length; index++) {
        const $option = document.createElement("option")
        $option.value = array[index].NombreV
        $option.innerHTML = array[index].Nombre
        $select3.appendChild($option)
    }
}

function salir() {
    window.location.href = 'barra.html';
}