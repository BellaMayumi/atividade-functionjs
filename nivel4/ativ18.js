// 18. Criar mensagem de aluno
function criarMensagem(nome, curso) {
    return `Olá, ${nome}! Você está matriculada no curso de ${curso}.`;
}

console.log(
    criarMensagem("Ana", "Desenvolvimento de Sistemas")
);