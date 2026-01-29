if(localStorage.getItem("Rol")=="Empleado"){
    rojo.style.display = "none"
}

const boton = document.querySelector('#azul');
boton.addEventListener('click', function() {
  window.location.href = 'pilas.html';
  localStorage.setItem("abrir","no")
});

const boton1 = document.querySelector('#verde');
boton1.addEventListener('click', function() {
  window.location.href = 'compras.html';
  localStorage.setItem("abrir","si")
});

var requestOptions = {
    method: 'GET',
    redirect: 'follow'
};

fetch("http://localhost:3000/pilas", requestOptions)
    .then(response => response.json())
    .then((result) => {
        mostrar(result.data)
        list2(result.data)
    })
    .catch(error => console.log('error', error));

function mostrar(users) {
    try {
        let content = ``;
        users.forEach((user, index) => {
            content += `
                <tr id="${user.Id}">
                    <td id="${user.Id}" >#${index + 1}</td>
                    <td data-label="Fecha">${user.Fecha}</td>
                    <td data-label="Encargado">${user.Encargado}</td>
                    <td data-label="Pila">${user.Pila}</td>
                    <td data-label="Disponibilidad">${user.Disponibilidad}</td>
                    <td data-label="Precio">${user.Precio}</td>
                    <td data-label="Descripcion">${user.Descripcion}</td>
                </tr>`;
        });
        document.querySelector("#tabla").innerHTML = content;
    } catch (ex) {
        alert(ex);
    }
}

const $select1 = document.getElementById('usuarios')


function User(ventana) {
    if (document.querySelector(ventana).style.display == "block") {
        document.querySelector(ventana).style.display = "none"
    } else {
        document.querySelector(ventana).style.display = "block"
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

function opciones(metodo, validar) {
    var requestOptions = {
        method: metodo,
        headers: validar,
        redirect: 'follow'
    };
    return requestOptions
}

function eliminar() {
    var requestOptions = {
        method: 'DELETE',
        redirect: 'follow'
      };

    fetch(`http://localhost:3000/pilas/${localStorage.getItem("eliminar")}`, requestOptions)
        .then(response => response.text())
        .then(result => console.log(result))
        .catch(error => console.log('error', error));
    document.querySelector("#Vent").style.display = "none"
}

function list2(array) {
    for (let index = 0; index < array.length; index++) {
        const $option = document.createElement("option")
        $option.value = array[index].Id
        $option.innerHTML = index+1
        $select1.appendChild($option)
    }
}

function salir() {
    if(localStorage.getItem("Rol")=="Empleado"){
        window.location.href = 'empleado.html';
    }else{
        window.location.href = 'barra.html';
    }
}