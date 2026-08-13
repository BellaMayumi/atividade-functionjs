// Calcula o subtotal
function calcularSubtotal(preco, quantidade) {
    return preco * quantidade;
}

// Calcula o valor final depois do desconto
function calcularDesconto(valor, percentual) {
    return valor - (valor * percentual / 100);
}

// Calcula o total
function calcularTotal(subtotal, desconto) {
    return subtotal - desconto;
}

let subtotal = calcularSubtotal(50, 3);

// Valor do desconto: 10% de 150 = 15
let valorComDesconto = calcularDesconto(subtotal, 10);

// Para calcularTotal, precisamos passar o valor do desconto
let desconto = subtotal - valorComDesconto;

let total = calcularTotal(subtotal, desconto);

console.log("Subtotal:", subtotal);
console.log("Desconto:", desconto);
console.log("Total:", total);