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
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}
// Script para exclusão de registros
function removerMaquina(id) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) { // Caso o array fornecido esteja vazio
        console.warn(`[AVISO] Nenhuma maquina encontrada com o ID ${id}. Nada a ser removido`)
        return false;
    }
    // Remove 1 item a partir do indice encontrado
    const [maquinaRemovida] = maquinas.splice(indice, 1); // O splice remove a maquina determinada e reorganiza as vírgulas do array original

    salvarMaquinas(maquinas); // Salva no array original a exclusão
    console.log(`[SUCESSO] Maquina '${maquinaRemovida.nome}' (ID: ${maquinaRemovida.id}) foi excluida`);
    return true

}
// Teste
console.log("Teste - Remover Maquina");
removerMaquina(5); // Remove a maquina 5
removerMaquina(999); // tenta remover um ID inexistente