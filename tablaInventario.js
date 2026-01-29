
var requestOptions = {
    method: 'GET',
    redirect: 'follow'
};

fetch("http://localhost:3000/inventario", requestOptions)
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
                    <td data-label="Fecha Compra">${MostrarFecha(user.Fecha)}</td>
                    <td data-label="Fecha Modificación">${MostrarFechaVencimiento(user.FechaModificacion)}</td>
                    <td data-label="Producto">${user.Producto}</td>
                    <td data-label="Entradas">${user.Entradas}</td>
                    <td data-label="Cantidad Disponible">${user.CantidadDisponible} ${user.UnidadMedia}</td>
                    <td data-label="Salidas">${user.Salidas}</td>
                    <td data-label="Precio Actual">${user.PrecioActual}</td>
                    <td data-label="Presio Anterior">${user.PresioAnt}</td>
                    <td data-label="Precio Promedio">${user.PrecioPromedio}</td>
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


function MostrarFechaVencimiento(FechaVencimiento) {
    const dateParts = FechaVencimiento.split("-");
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