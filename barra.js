var Encargado = document.querySelector("#Encargado")
var Encarga = document.querySelector("#Encarga")
Encarga.value = localStorage.getItem("nombre")
Encargado.value = localStorage.getItem("nombre")

window.onload = function(){
    const sidebar = document.querySelector(".sidebar");
    const closeBtn = document.querySelector("#btn");
    const searchBtn = document.querySelector(".bx-search")
    const botoncarta = document.querySelector(".botonverde1");

    closeBtn.addEventListener("click",function(){
        sidebar.classList.toggle("open")
        menuBtnChange()
    })

    searchBtn.addEventListener("click",function(){
        sidebar.classList.toggle("open")
        menuBtnChange()
    })

    function menuBtnChange(){
        if(sidebar.classList.contains("open")){
            closeBtn.classList.replace("bx-menu","bx-menu-alt-right")
        }else{
            closeBtn.classList.replace("bx-menu-alt-right","bx-menu")
        }
    }

}

function salir() {
    window.location.href = 'principal.html';
}

