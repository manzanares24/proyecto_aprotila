var myHeaders = new Headers();
myHeaders.append("Authorization", localStorage.getItem("token"));

fetch("http://localhost:3000/personal", opciones("GET", myHeaders))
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
                    <td data-label="Cedula">${user.Cedula}</td>
                    <td data-label="Empleado">${user.Nombre}</td>
                    <td data-label="Teléfono">${user.Teléfono}</td>
                    <td data-label="Correo">${user.Correo}</td>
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
    var requestOptions = {
        method: 'DELETE',
        redirect: 'follow'
    };
    fetch(`http://localhost:3000/personal/${localStorage.getItem("eliminar")}`, requestOptions)
        .then(response => response.text())
        .then(result => {
            console.log(result)
            window.location.href = 'tablaPersonal.html';
        })
        .catch(error => console.log('error', error));
    document.querySelector("#Vent").style.display = "none"
}

function registrar() {

    try {

        const Cedula = document.querySelector("#Cedula")
        const Nombre = document.querySelector("#Nombre")
        const Apellidos = document.querySelector("#Apellidos")
        const Telefóno = document.querySelector("#Telefóno")
        const Correo = document.querySelector("#Correo")

        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
            "Cedula": Cedula.value,
            "Nombre": Nombre.value,
            "Apellidos": Apellidos.value,
            "Teléfono": Telefóno.value,
            "Correo": Correo.value,
        });

        var requestOptions = {
            method: 'POST',
            headers: myHeaders,
            body: raw,
            redirect: 'follow'
        };

        fetch("http://localhost:3000/personal", requestOptions)
            .then(response => response.json())
            .then((result) => {
                console.log(result)
                if (result.success == true) {
                    window.alert("Usuario Registrado.")
                } else {
                    window.alert("La persona posee una cuenta.")
                }
                window.location.href = 'tablaPersonal.html';
            })
            .catch(error => console.log(error));

    } catch (error) {
        window.alert("La persona ya posee una cuenta.")
    }


}


elegirOpc2($select2)

function elegirOpc2(opc) {
    const Cedula = document.querySelector("#Cedula1")
    const Nombre = document.querySelector("#Nombre1")
    const Apellidos = document.querySelector("#Apellidos1")
    const Telefóno = document.querySelector("#Teléfono1")
    const Correo = document.querySelector("#Correo1")
    opc.addEventListener('change',
        function () {
            var selectedOption = this.options[opc.selectedIndex];
            if (selectedOption.value != "null") {
                fetch(`http://localhost:3000/personal/ID/${selectedOption.value}`, opciones("GET", myHeaders))
                    .then(response => response.json())
                    .then((result) => {
                        Cedula.value = result.data.Cedula
                        Nombre.value = result.data.Nombre
                        Apellidos.value = result.data.Apellidos
                        Telefóno.value = result.data.Teléfono
                        Correo.value = result.data.Correo
                        localStorage.setItem("valor", selectedOption.value)
                    })
                    .catch(error => console.log('error', error));
            }
        });
}

function actualiza() {
    const Cedula = document.querySelector("#Cedula1")
    const Nombre = document.querySelector("#Nombre1")
    const Apellidos = document.querySelector("#Apellidos1")
    const Telefóno = document.querySelector("#Teléfono1")
    const Correo = document.querySelector("#Correo1")
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var raw = JSON.stringify({
        "Cedula": Cedula.value,
        "Nombre": Nombre.value,
        "Apellidos": Apellidos.value,
        "Teléfono": Telefóno.value,
        "Correo": Correo.value,
    });
    var requestOptions = {
        method: 'PUT',
        headers: myHeaders,
        body: raw,
        redirect: 'follow'
    };
    fetch(`http://localhost:3000/personal/${localStorage.getItem("valor")}`, requestOptions)
        .then(response => response.text())
        .then(result => {
            console.log(result)
            window.location.href = 'tablaPersonal.html';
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
        $option.value = array[index].Id
        $option.innerHTML = array[index].Nombre
        const $option2 = document.createElement("option")
        $option2.value = array[index].Id
        $option2.innerHTML = array[index].Nombre
        $select2.appendChild($option2)
        $select1.appendChild($option)
    }
}

function salir() {
    window.location.href = 'barra.html';
}