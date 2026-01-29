
var requestOptions = {
    method: 'GET',
    redirect: 'follow'
};

fetch("http://localhost:3000/productoVenta", requestOptions)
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
                    <td data-label="Producto">${user.Producto}</td>
                    <td data-label="Porciento IVA">${user.PorcientoIVA}</td>
                    <td data-label="Precio x Kilo">${user.PrecioKilo}</td>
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
       
    fetch(`http://localhost:3000/productoVenta/${localStorage.getItem("eliminar")}`,requestOptions)
        .then(response => response.text())
        .then(result => {
            console.log(result)
            window.location.href = 'tablaProductosVenta.html';
        })
        .catch(error => console.log('error', error));
    document.querySelector("#Vent").style.display = "none"
}

function registrar() {
    try {

        const nomProducto = document.querySelector("#nomProducto")
        const porIVA = document.querySelector("#porIVA")
        const Kilos = document.querySelector("#Kilos")

        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
            "Producto": nomProducto.value,
            "PorcientoIVA": porIVA.value,
            "PrecioKilo": Kilos.value,
            "Estado": 1
        });

        var requestOptions = {
            method: 'POST',
            headers: myHeaders,
            body: raw,
            redirect: 'follow'
        };

        fetch("http://localhost:3000/productoVenta", requestOptions)
            .then(response => response.text())
            .then(result => {
                console.log(result)
                window.location.href = 'tablaProductosVenta.html';
            })
            .catch(error => console.log('error', error));
    } catch (error) {
        window.alert("La persona ya posee una cuenta.")
    }
}


elegirOpc2($select2)

function elegirOpc2(opc) {
    const nomProducto = document.querySelector("#nomProducto2")
    const porIVA = document.querySelector("#porIVA2")
    const Kilos = document.querySelector("#Kilos2")

    opc.addEventListener('change',
        function () {
            var selectedOption = this.options[opc.selectedIndex];
            if (selectedOption.value != "null") {
                var requestOptions = {
                    method: 'GET',
                    redirect: 'follow'
                };

                fetch(`http://localhost:3000/productoVenta/${selectedOption.value}`, requestOptions)
                    .then(response => response.json())
                    .then((result) => {
                        nomProducto.value = result.data.Producto
                        porIVA.value = result.data.PorcientoIVA
                        Kilos.value = result.data.PrecioKilo
                        localStorage.setItem("valor", selectedOption.value)
                    })
                    .catch(error => console.log('error', error));
            }
        });
}

function actualiza() {
    const nomProducto = document.querySelector("#nomProducto2")
    const porIVA = document.querySelector("#porIVA2")
    const Kilos = document.querySelector("#Kilos2")

    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var raw = JSON.stringify({
        "Producto": nomProducto.value,
        "PorcientoIVA": porIVA.value,
        "PrecioKilo": Kilos.value,
        "Estado": 1
    });
    var requestOptions = {
        method: 'PUT',
        headers: myHeaders,
        body: raw,
        redirect: 'follow'
    };
    fetch(`http://localhost:3000/productoVenta/${localStorage.getItem("valor")}`, requestOptions)
        .then(response => response.text())
        .then(result => {
            console.log(result)
            window.location.href = 'tablaProductosVenta.html';
        })
        .catch(error => console.log('error', error));
    document.querySelector("#Vent2").style.display = "none"
}

function list(array) {
    for (let index = 0; index < array.length; index++) {
        const $option = document.createElement("option")
        $option.value = array[index].Id
        $option.innerHTML = array[index].Producto
        const $option2 = document.createElement("option")
        $option2.value = array[index].Id
        $option2.innerHTML = array[index].Producto
        $select2.appendChild($option2)
        $select1.appendChild($option)
    }
}

function salir() {
    window.location.href = 'barra.html';
}