if(localStorage.getItem("Rol")=="Empleado"){
    rojo.style.display = "none"
}

const boton = document.querySelector('#azul');
boton.addEventListener('click', function() {
  window.location.href = 'proveedores.html';
  localStorage.setItem("abrir","no")
});

const boton1 = document.querySelector('#verde');
boton1.addEventListener('click', function() {
  window.location.href = 'proveedores.html';
  localStorage.setItem("abrir","si")
});

var requestOptions = {
    method: 'GET',
    redirect: 'follow'
};

fetch("http://localhost:3000/proveedor", requestOptions)
    .then(response => response.json())
    .then((result) => {
        console.log(result.data)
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
                <td id="${user.Id}">${formatoNumeros(index)}</td>
                    <td data-label="Tipo Proveedor">${user.TipoProveedor}</td>
                    <td data-label="Proveedor">${user.Proveedor}</td>
                    <td data-label="Direccion">${user.Direccion}</td>
                    <td data-label="Provincia">${user.Provincia}</td>
                    <td data-label="Cantón">${user.Canton}</td>
                    <td data-label="Distrito">${user.Distrito}</td>
                    <td data-label="Contacto">${user.Contacto}</td>
                    <td data-label="Tipo Cedula">${user.TipoCedula}</td>
                    <td data-label="Cedula">${user.Cedula}</td>
                    <td data-label="Telefono">${user.Telefono}</td>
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
                console.log(selectedOption.value)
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

    fetch(`http://localhost:3000/proveedor/${localStorage.getItem("eliminar")}`, requestOptions)
        .then(response => response.text())
        .then(result => {
            console.log(result)
            window.location.href = 'tablaproveedores.html';
          })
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

//Hacer excel
function exportarTabla() {
    // Obtener la tabla por su ID
    var tabla = document.getElementById('miTabla');
    
    // Crear un libro de trabajo de Excel
    var libro = XLSX.utils.table_to_book(tabla, { sheet: "Sheet 1" });
    
    // Convertir el libro de trabajo a un archivo binario de Excel
    var archivoExcel = XLSX.write(libro, { bookType: 'xlsx', type: 'binary' });
    
    // Crear un objeto Blob a partir del archivo binario de Excel
    var blob = new Blob([s2ab(archivoExcel)], { type: 'application/octet-stream' });
    
    // Generar un nombre de archivo para el archivo Excel
    var fechaActual = new Date();
    var nombreArchivo = 'tabla_' + fechaActual.getTime() + '.xlsx';
    
    // Crear un enlace de descarga y simular el clic en él
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = nombreArchivo;
    link.click();
}
  
// Función auxiliar para convertir una cadena en un ArrayBuffer
function s2ab(s) {
var buf = new ArrayBuffer(s.length);
var view = new Uint8Array(buf);
for (var i = 0; i < s.length; i++) {
    view[i] = s.charCodeAt(i) & 0xFF;
}
return buf;
}