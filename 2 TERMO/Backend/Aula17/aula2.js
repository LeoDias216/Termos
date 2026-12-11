const busca = require('./aula1') // Variável que armazena o arquivo 'aula1'

function buscarPorId(maquinas, id) {
    const encontrada = maquinas.find((m) => m.id === id); // Variável que armazena os objetos do array, uma vez que eu os chame pelo mesmo id registrado
    return encontrada ?? null; // Ou ele retorna a variável 'encontrada', ou não encontra nada e retorna nulo
    // ?? = Ou melhorado
}

const lista = busca.carregarDados(); // Utiliza a função 'carregardados' da 'aula1' e a armazena na variável 'lista'

const busca1 = buscarPorId(lista, 2); // Variável que armazena uma busca na lista a partir do id 2
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada."); // Exibe a mensagem e retorna, a partir do comando busca, ou o nome do objeto da lista, ou 'maquina não encontrada'

const busca2 = buscarPorId(lista, 99);
console.log("Busca ID 99:", busca2 ? busca2.nome : "Maquina nao encontrada.");