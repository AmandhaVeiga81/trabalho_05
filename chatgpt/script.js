
let carrinho = [];


/* CARRINHO */

document.getElementById("cartBtn").onclick = () => {
document.getElementById("cart").style.display = "block";
};

function fecharCarrinho() {
document.getElementById("cart").style.display = "none";
}



/* CHAT */

document.getElementById("chatBtn").onclick = () => {
document.getElementById("chat").style.display = "block";
};

function fecharChat() {
document.getElementById("chat").style.display = "none";
}

function enviarMensagem() {

let input = document.getElementById("msgInput");
let chatBox = document.getElementById("chatBox");

if(input.value !== "") {

let msg = document.createElement("p");
msg.textContent = "Cliente: " + input.value;

chatBox.appendChild(msg);

input.value = "";

chatBox.scrollTop = chatBox.scrollHeight;

}

}



/* ABRIR MENUS */

function abrirAcompanhamentos() {

alert("Abrindo Acompanhamentos:\nBatata frita\nOnion rings\nMolhos");

adicionarCarrinho("Batata frita");

}

function abrirMenu() {

alert("Abrindo Menu:\nHambúrguer clássico\nX-Bacon\nDuplo cheddar");

adicionarCarrinho("Hambúrguer");

}

function abrirBebidas() {

alert("Abrindo Bebidas:\nRefrigerante\nSuco\nMilkshake");

adicionarCarrinho("Refrigerante");

}

function abrirPromocoes() {

alert("Promoção do dia:\nCombo Burger + Batata + Refri");

adicionarCarrinho("Combo promoção");

}



/* CARRINHO */

function adicionarCarrinho(item) {

carrinho.push(item);

let lista = document.getElementById("cartItems");

lista.innerHTML = "";

carrinho.forEach(prod => {

let li = document.createElement("li");

li.textContent = prod;

lista.appendChild(li);

});

}



/* AVALIAÇÃO */

function avaliar(nota) {

document.getElementById("resultado").textContent =
"Você avaliou com " + nota + " estrelas ⭐";

}