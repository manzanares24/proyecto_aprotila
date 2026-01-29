if (localStorage.getItem("Rol") == "Empleado") {
    rojo.style.display = "none"
    excel.style.display = "none"
}

const boton = document.querySelector('#azul');
boton.addEventListener('click', function () {
    window.location.href = 'trazabilidad.html';
    localStorage.setItem("abrir", "no")
});

const boton1 = document.querySelector('#verde');
boton1.addEventListener('click', function () {
    window.location.href = 'trazabilidad.html';
    localStorage.setItem("abrir", "si")
});

var requestOptions = {
    method: 'GET',
    redirect: 'follow'
};

fetch("http://localhost:3000/trazabilidad", requestOptions)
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
                <td id="${user.Id}">${formatoNumeros(index)}</td>
                    <td data-label="Fecha">${MostrarFecha(user.Fecha)}</td>
                    <td data-label="Encargado">${user.Encargado}</td>
                    <td data-label="Lote">${user.Lote}</td>
                    <td data-label="Pila Actual">${user.PilaActual}</td>
                    <td data-label="Pila Destino">${user.PilaDestino}</td>
                    <td data-label="Tipo Pez">${user.TipoPez}</td>
                    <td data-label="Cantidad">${user.Cantidad}</td>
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

function MostrarFecha(Fecha) {
    const dateParts = Fecha.split("-");
    if (dateParts.length === 3) {
        const year = parseInt(dateParts[0]);
        const month = parseInt(dateParts[1]);
        const day = parseInt(dateParts[2]);
        const formattedDate = new Date(year, month - 1, day);
        const formattedDay = formattedDate.getDate().toString().padStart(2, "0");
        const formattedMonth = (formattedDate.getMonth() + 1).toString().padStart(2, "0");
        const formattedYear = formattedDate.getFullYear();
        return `${formattedDay}/${formattedMonth}/${formattedYear}`;
    }
    return Fecha;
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
    var requestOptions3 = {
        method: 'GET',
        redirect: 'follow'
    };

    fetch(`http://localhost:3000/trazabilidad/${localStorage.getItem("eliminar")}`, requestOptions3)
        .then(response => response.json())
        .then(result => {
            var requestOptions2 = {
                method: 'GET',
                redirect: 'follow'
            };
        
            fetch(`http://localhost:3000/trazabilidad/validar/no/eliminar/${result.data[0].PilaActual}`, requestOptions2)
                .then(response => response.json())
                .then(result => {
                    if (result.data[0].cant == 1) {
                        var requestOptions = {
                            method: 'DELETE',
                            redirect: 'follow'
                        };
        
                        fetch(`http://localhost:3000/trazabilidad/${localStorage.getItem("eliminar")}`, requestOptions)
                            .then(response => response.text())
                            .then(result => {
                                console.log(result)
                                window.location.href = 'tablaTrazabilidad.html';
                            })
                            .catch(error => console.log('error', error));
                    }else{
                        window.alert("No se puede eliminar la trazabilidad")
                    }
                })
                .catch(error => console.log('error', error));
        })
        .catch(error => console.log('error', error));
    document.querySelector("#Vent").style.display = "none"
}

function list2(array) {
    for (let index = 0; index < array.length; index++) {
        const $option = document.createElement("option")
        $option.value = array[index].Id
        $option.innerHTML = index + 1
        $select1.appendChild($option)
    }
}

function salir() {
    if (localStorage.getItem("Rol") == "Empleado") {
        window.location.href = 'empleado.html';
    } else {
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