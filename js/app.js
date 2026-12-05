//Recuperando os elementos 
function comprar() {
    let tipo = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);

    //Limitando a quantidade de compra
    if (isNaN(quantidade) || quantidade < 1 || quantidade > 10) {
        alert('Informe uma quantidade entre 1 e 10.');
        return;
    }

    // Conferindo a quantidade de estoque
    let estoque = document.getElementById(`qtd-${tipo}`);
    let disponivel = parseInt(estoque.textContent);

    if (quantidade > disponivel) {
        alert('Quantidade indisponível em estoque!');
        return;
    }

    //Diminuindo a quantidade de estoque
    estoque.textContent = disponivel - quantidade;

    alert('Compra realizada com sucesso!');

    document.getElementById("qtd").value = "";
}
