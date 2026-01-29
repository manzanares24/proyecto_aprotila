// Código para tener fecha actual//

var fechaActual = new Date();
// Obtener los componentes de la fecha (año, mes y día)
var año = fechaActual.getFullYear();
var mes = fechaActual.getMonth() + 1; // Los meses en JavaScript comienzan en 0
var día = fechaActual.getDate();


// Formatear la fecha en el formato deseado (YYYY-MM-DD)
var fechaFormateada = año + '-' + mes.toString().padStart(2, '0') + '-' + día.toString().padStart(2, '0');

// Establecer el valor del campo de entrada de fecha
document.getElementById('Fecha').value = fechaFormateada;
//-------------Validar espacios en blanco-------------------

function validarFormulario() {
    var Disponibilidad = document.getElementById('Disponibilidad');
    var Descripción = document.getElementById('Descripcion');
  
  
    var contenido = Disponibilidad.value.trimStart(); // Eliminar espacios en blanco al inicio y final
    var contenido2 = Descripción.value.trim(); // 
  
  
    if (contenido === '') {
      Disponibilidad.value = ''
      return false; // Detener el envío del formulario
    }
  
    if (contenido.indexOf(' ') !== -1) {
      return false; // Detener el envío del formulario
    }
  
    //--------------------------------------------------------------
    if (contenido2 === "") {
      Descripción.value = ''
      return false; // Detener el envío del formulario
    }
  
    if (contenido2.indexOf(' ') !== -1) {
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