const fs = require('node:fs');
const path = require('node:path');
// const { salvarMaquinas } = require('./aula4');

const lista = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    if (!fs.existsSync(lista)) { // Se não existir o array de máquinas:
        return [] // Retorne um array vazio
    }
    const texto = fs.readFileSync(lista, 'utf-8');
    if (!texto.trim()) { // Se não for possível recortar os espaços vazios:
        return []; // Retorne um array vazio
    }
    return JSON.parse(texto); // Se os 'if' acima forem falsos, retorne a lista em formato do Javascript

    function salvarMaquinas(maquinas) {
        fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8'); // Cria uma função que salva os dados da lista 'maquinas.json' no utf-8
    }
}

function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregarDados();

    // Verificar se existe o mesmo ID:
    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id); // Verifica se o id inserido já existe em maquinas

    if (idJaExiste) { // Se o id já existir:
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}.`) // Retorna uma mensagem de erro
        return false; // E retorna a operação como 'false', não sendo realizada
    }
    maquinas.push(novaMaquina); // Se o id não existir, coloca ele na lista maquinas
    salvarMaquinas(maquinas); // Salva a nova máquina na lista original
    console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`); // Retorna a mensagem de sucesso
    return true; // Retorna a operação como 'true', que foi realizada

}

// Teste de gravação
adicionarMaquinaComValidacao({ id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"}); // Deve Falhar
adicionarMaquinaComValidacao({ id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional"}) // Deve salvar