const busca = require('./aula1') // Requisitando o arquivo 'aula1' para novamente usar uma função exportada dele

function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===")

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`); // Conta cada objeto do array com o length e exibe junto com a mensagem

    // Aplicação de Filtro por status
    const emManutencao = maquinas.filter((m) => m.status === "em manutencao"); // Filtra os objetos em um novo array que atendem os requisitos: o status ser 'em manutencao'
    console.log(`Maquinas em manutencao (${emManutencao.length}):`); // Exibe uma mensagem com a contagem das maquinas 'em manutencao' a partir da variável acima 'emManutencao'
    emManutencao.forEach((m) => console.log (` - ID ${m.id}: ${m.nome}`)); // Por cada objeto do novo array 'emManutecao', exibir o id e nome da máquina

    // Por setor
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem'); // Filtra os objetos novamente e deixa apenas os com setor 'Usinagem'
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`); // Conta as máquinas do setor 'Usinagem' e exibe, junto com a mensagem
}

// Teste
const lista = busca.carregarDados(); // Cria a variável que busca a função 'carregarDados' no arquivo 'aula1'
gerarRelatorioStatus(lista); // Realiza as funções do function 'gerarRelatorioStatus' a partir da variável 'lista'