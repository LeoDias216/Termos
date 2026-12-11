const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');
function carregarDados() {
    // Trecho base para carregamento do array json ↓
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return [];
    return JSON.parse(texto);
}
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8'); // Daqui para cima, traz a lista e garante que ela não esteja vazia e que esteja na linguagem do Javascript
}
// Trecho de atualização  (update) ↓
function atualizarStatus (id, novoStatus) {
    const maquinas = carregarDados();

    const maquina = maquinas.find((m) => m.id === id) // Analisa se o id inserido equivale com os ids das máquinas

    if (!maquina) { // Se o id inserido não existir:
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada`); // Exibe uma mensagem de aviso
        return false; // E retorna falso
    }
    const statusAnterior = maquina.status;
    maquina.status = novoStatus; // faz a alteração em memória

    salvarMaquinas(maquinas); // Grava no disco
    console.log(`[SUCESSO] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`);
    return true;
}

// Teste
console.log("=== Teste exercício 6: Atualizar status ===");
atualizarStatus(5, "operacional"); // Atualiza a máquina ID 2
atualizarStatus(1, "manutencao"); // Testa um ID não existente