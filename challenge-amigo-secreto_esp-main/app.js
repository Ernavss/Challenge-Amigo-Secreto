let listaAmigos = [];
let listaAmigosSorteados = [];
condicionesIniciales();

function asignarTexto(Elemento, texto) {
  let TituloHTML = document.querySelector(Elemento);
  TituloHTML.innerHTML = texto;
  return;
}
function condicionesIniciales() {
  asignarTexto("h1", "Amigo Secreto");
  asignarTexto("h2", "Digite el nombre de sus amigos");
}
function agregarAmigo() {
  let nombreAmigo = document.getElementById("amigo").value.trim();
  if (nombreAmigo == "") {
    alert("Pon un nombre válido");
    return;
  } else {
    if (listaAmigos.includes(nombreAmigo)) {
      alert("Ese amigo ya está en la lista");
    } else {
      listaAmigos.push(nombreAmigo);
      let ul = document.getElementById("listaAmigos");
      let li = document.createElement("li");
      li.textContent = nombreAmigo;
      ul.appendChild(li);
      return limpiarCaja();
    }
  }
}
function sortearAmigo() {
  if (listaAmigosSorteados.length == listaAmigos.length) {
    alert("Ya se sortearon todos tus amigos");
    reiniciarSorteo();
    limpiarLista();
  } else {
    let numeroRandom = Math.floor(Math.random() * listaAmigos.length);
    let amigoSorteado = listaAmigos[numeroRandom];
    if (listaAmigosSorteados.includes(amigoSorteado)) {
      return sortearAmigo();
    } else {
      listaAmigosSorteados.push(amigoSorteado);
      let lista = document.getElementById("resultado");
      let listaHTML = document.createElement("li");
      listaHTML.textContent = amigoSorteado;
      lista.appendChild(listaHTML);
      let ulAmigos = document.getElementById("listaAmigos");
      let lis = ulAmigos.getElementsByTagName("li"); 
      for (let i = 0; i < lis.length; i++) {
      if (lis[i].textContent === amigoSorteado) { 
        ulAmigos.removeChild(lis[i]);
        break;
        }
      }
    }
  }
}    
    function limpiarCaja() {
  document.querySelector("#amigo").value = "";
}
function limpiarLista() {
  document.querySelector("#listaAmigos").innerHTML = "";

}
function reiniciarSorteo() {
  listaAmigosSorteados =[];
  listaAmigos =[];
  condicionesIniciales();
  document.querySelector("#resultado").innerHTML ="";
  document.querySelector("#listaAmigos").innerHTML ="";
}
