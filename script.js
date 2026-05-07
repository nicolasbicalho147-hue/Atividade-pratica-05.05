let lista = [];

function adicionar(nome, preco, imagem, descricao) {
    const produtoExistente = lista.find(function(produto) {
        return produto.nome === nome;
    });

    if (produtoExistente) {
        produtoExistente.quantidade++;
        atualizar();
        return;
    }

    const produto = {
        nome: nome,
        preco: preco,
        imagem: imagem,
        descricao: descricao,
        quantidade: 1
    };

    lista.push(produto);
    atualizar();
}

function remover(index) {
    if (!lista[index]) {
        return;
    }

    lista[index].quantidade--;

    if (lista[index].quantidade === 0) {
        lista.splice(index, 1);
    }

    atualizar();
}

function limpar() {
    lista = [];
    atualizar();
}

function finalizarCompra() {
    if (lista.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Compra finalizada com sucesso!");
    limpar();
}

function atualizar() {
    const carrinho = document.getElementById("carrinho");
    carrinho.innerHTML = "";

    lista.forEach(function(produto, index) {
        carrinho.innerHTML += `
            <div class="card">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <p>${formatarMoeda(produto.preco)}</p>
                <p>Quantidade: ${produto.quantidade}</p>
                <button type="button" onclick="remover(${index})">Remover</button>
            </div>
        `;
    });

    const total = lista.reduce(function(soma, produto) {
        return soma + produto.preco * produto.quantidade;
    }, 0);

    const quantidadeTotal = lista.reduce(function(soma, produto) {
        return soma + produto.quantidade;
    }, 0);

    document.getElementById("quantidade").innerText = quantidadeTotal;
    document.getElementById("total").innerText = formatarMoeda(total).replace("R$ ", "");
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
