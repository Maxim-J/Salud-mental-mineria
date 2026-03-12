//lección 5

console.log("main.js cargado correctamente");

const btnIrArriba = document.getElementById("btnIrArriba");
const estadoJs = document.getElementById("estadoJs");

if (btnIrArriba && estadoJs) {
  estadoJs.textContent = "Agradecemos su interes en este programa";
  
  btnIrArriba.style.display = "block";
  btnIrArriba.style.margin = "0 auto";
  
  btnIrArriba.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
} else {
  console.error("No se encontraron los elementos 'btnIrArriba' o 'estadoJs'.");
}