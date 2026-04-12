let cart = [];
let total = 0;

function addItem(nome, preco) {

    let item = cart.find(p => p.nome === nome);

    if (item) {

        item.qtd++;

    } else {

        cart.push({
            nome: nome,
            preco: preco,
            qtd: 1
        });

    }

    total += preco;

    atualizarCarrinho();

}



function atualizarCarrinho() {

    let container =
        document.getElementById("cart-items");

    container.innerHTML = "";

    cart.forEach(item => {

        let div = document.createElement("div");

        div.innerHTML =
            `${item.nome} (${item.qtd}) - R$ ${item.preco * item.qtd}`;

        container.appendChild(div);

    });

    document.getElementById("total").innerText =
        "Total: R$ " + total;

}