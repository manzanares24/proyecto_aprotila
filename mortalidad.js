
var Encargado = document.querySelector("#Encargado")

Encargado.value = localStorage.getItem("nombre")
const $select2 = document.getElementById('NumPila')
const $select = document.querySelector("#alimento")
agregarPilas()
agregarMortalidad()
elegirOpc($select2, "pila")
elegirOpc8()


if (localStorage.getItem("abrir") == "si") {
    console.log(localStorage.getItem("abrir"))
    document.querySelector('#Guardar').style.display = "none"
    document.querySelector('#Actualizar').style.display = "block"
    document.querySelector('#Elim').style.display = "block"
}
if (localStorage.getItem("abrir") == "no") {
    console.log(localStorage.getItem("abrir"))
    document.querySelector('#Guardar').style.display = "block"
    document.querySelector('#Actualizar').style.display = "none"
    document.querySelector('#Elim').style.display = "none"
}

function elegirOpc8() {
    var fecha = document.querySelector("#Fecha")
    var Cantidad = document.querySelector("#Cantidad")
    var Observaciones = document.querySelector("#Observaciones")
    var pila = document.querySelector("#NumPila")
    $select.addEventListener('change',
        function () {
            var selectedOption = this.options[$select.selectedIndex];
            if (selectedOption.value != "null") {
                var requestOptions = {
                    method: 'GET',
                    redirect: 'follow'
                };

                fetch(`http://localhost:3000/mortalidad/${selectedOption.value}`, requestOptions)
                    .then(response => response.json())
                    .then(result => {
                        localStorage.setItem("id", selectedOption.value)
                        fecha.value = result.data[0].Fecha
                        Cantidad.value = result.data[0].Cantidad
                        Observaciones.value = result.data[0].Observaciones
                        pila.value = result.data[0].IdPila
                        localStorage.setItem("pila", result.data[0].IdPila)
                    })
                    .catch(error => console.log('error', error));
            }
        });

}

function agregar() {
    var fecha = document.querySelector("#Fecha")
    var Cantidad = document.querySelector("#Cantidad")
    var Observaciones = document.querySelector("#Observaciones")

    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var raw = JSON.stringify({
        "Fecha": fecha.value,
        "IdPila": localStorage.getItem("pila"),
        "Cantidad": Cantidad.value,
        "IdPersonal": localStorage.getItem("IdPersonal"),
        "Observaciones": Observaciones.value,
        "Lote": localStorage.getItem("lote"),
        "Estado": 1
    });

    var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow'
    };

    if (Cantidad.value <= localStorage.getItem("cantidadTotal")) {
        fetch("http://localhost:3000/mortalidad", requestOptions)
            .then(response => response.text())
            .then(result => {
                console.log(result)
                window.location.href = 'tablamortalidad.html';
            })
            .catch(error => console.log('error', error));
    } else {
        window.alert("La cantidad ingresada es incorrecta")
    }
}

function actualizar() {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const Fecha = document.querySelector('#Fecha');
    const Cantidad = document.querySelector('#Cantidad');
    const Observaciones = document.querySelector('#Observaciones');

    var raw = JSON.stringify({
        "Fecha": Fecha.value,
        "Cantidad": Cantidad.value,
        "Observaciones": Observaciones.value,
        "IdPila": localStorage.getItem("pila"),
        "IdPersonal": localStorage.getItem("IdPersonal"),
    });

    var requestOptions = {
        method: 'PUT',
        headers: myHeaders,
        body: raw,
        redirect: 'follow'
    };

    fetch(`http://localhost:3000/mortalidad/${localStorage.getItem("id")}`, requestOptions)
        .then(response => response.text())
        .then(result => {
            console.log(result)
            window.location.href = 'tablamortalidad.html';
        })
        .catch(error => console.log('error', error));
}

function elegirOpc(opc, local) {
    opc.addEventListener('change',
        function () {
            var selectedOption = this.options[opc.selectedIndex];
            if (selectedOption.value != "null") {
                localStorage.setItem(local, selectedOption.value)
                ultimaTrazabilidad()
                calcular()
            }
        });
}
function agregarPilas() {
    fetch("http://localhost:3000/pilas/pilas/activas", autenticacion("GET"))
        .then(response => response.json())
        .then((result) => {
            listpilas(result.data)
        })
        .catch(error => console.log('error', error));
}

function agregarMortalidad() {
    fetch("http://localhost:3000/mortalidad", autenticacion("GET"))
        .then(response => response.json())
        .then((result) => {
            listMortalidad(result.data)
        })
        .catch(error => console.log('error', error));
}

function listMortalidad(array) {
    for (let index = 0; index < array.length; index++) {
        const $option = document.createElement("option")
        $option.value = array[index].Id
        $option.innerHTML = index + 1
        $select.appendChild($option)
    }
}

function listpilas(array) {
    for (let index = 0; index < array.length; index++) {
        const $option = document.createElement("option")
        $option.value = array[index].Id
        $option.innerHTML = array[index].Pila
        $select2.appendChild($option)
    }
}
function autenticacion(tipo) {
    var requestOptions = {
        method: tipo,
        redirect: 'follow'
    };
    return requestOptions;
}

function ultimaTrazabilidad() {
    var requestOptions = {
        method: 'GET',
        redirect: 'follow'
    };

    fetch(`http://localhost:3000/trazabilidad/ultimo/${localStorage.getItem("pila")}`, requestOptions)
        .then(response => response.json())
        .then(result => {
            localStorage.setItem("ultimoT", result.data[0].Id)
            localStorage.setItem("lote", result.data[0].Lote)
        })
        .catch(error => console.log('error', error));
}

function calcular() {
    var requestOptions = {
        method: 'GET',
        redirect: 'follow'
    };

    fetch(`http://localhost:3000/trazabilidad/ultimo/${localStorage.getItem("pila")}`, requestOptions)
        .then(response => response.json())
        .then(result => {
            const cantidadN = result.data[0].Cantidad

            var requestOptions3 = {
                method: 'GET',
                redirect: 'follow'
            };

            fetch(`http://localhost:3000/trazabilidad/cantidad/total/${localStorage.getItem("pila")}`, requestOptions3)
                .then(response => response.json())
                .then(result => {
                    console.log(result)
                    const cantidad = cantidadN - result.data[0].cantTotal

                    var requestOptions3 = {
                        method: 'GET',
                        redirect: 'follow'
                    };

                    fetch(`http://localhost:3000/ventas/cantidad/${localStorage.getItem("pila")}/${localStorage.getItem("lote")}`, requestOptions3)
                        .then(response => response.json())
                        .then(result => {
                            console.log(result)
                            const cantidad3 = cantidad - result.data[0].cantTotal

                            var requestOptions2 = {
                                method: 'GET',
                                redirect: 'follow'
                            };

                            fetch(`http://localhost:3000/mortalidad/${localStorage.getItem("pila")}/${localStorage.getItem("lote")}`, requestOptions2)
                                .then(response => response.json())
                                .then(result => {
                                    console.log(result)
                                    const cantidad2 = cantidad3 - result.data[0].Cantidad
                                    localStorage.setItem("cantidadTotal", cantidad2)
                                    if (cantidad2 == 0) {
                                        actualizarPila2()
                                        window.location.href = 'trazabilidad.html';
                                    }
                                    if (cantidad != 0) {
                                        const CantDisponible = document.querySelector("#CantDisponible")
                                        CantDisponible.style.display = "block"

                                        const CantDisponible2 = document.querySelector("#CantDisponible2")
                                        const CantLote = document.querySelector("#CantLote")

                                        CantDisponible2.innerHTML = `${cantidad2}`
                                        CantLote.innerHTML = `${localStorage.getItem("lote")}`
                                        //CantDisponible.textContent = `Cantidad Disponible: ${cantidad2} Lote: ${localStorage.getItem("lote")}`
                                    } else {
                                        const CantDisponible = document.querySelector("#CantDisponible")
                                        CantDisponible.style.display = "block"

                                        const CantDisponible2 = document.querySelector("#CantDisponible2")
                                        const CantLote = document.querySelector("#CantLote")

                                        CantDisponible2.innerHTML = `${cantidadN}`
                                        CantLote.innerHTML = ` ${localStorage.getItem("lote")}`
                                        //CantDisponible.textContent = `Cantidad Disponible ${cantidadN} Lote: ${localStorage.getItem("lote")}`
                                    }
                                })
                                .catch(error => console.log('error', error));
                        })
                        .catch(error => console.log('error', error));
                })
                .catch(error => console.log('error', error));
        })
        .catch(error => console.log('error', error));
}
