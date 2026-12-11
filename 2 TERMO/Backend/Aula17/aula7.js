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

// Ativar a trava de segurança do ID
function atualizarMaquina(id, dadosAtualizados) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) { // Se a lista estiver vazia(indice):
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`); // Exiba um aviso
        return false; // E retorna como falso
    }
    // Trava:
    if ('id' in dadosAtualizados && dadosAtualizados.id !== id) { // Se o id inserido não for o atual da máquina, a mudança de id é bloqueada
        console.warn("[SEGURANCA] Tentativa de alterar o ID bloqueada. O ID original foi mantido.");
        delete dadosAtualizados.id; // Deleta o id inserido para mudança
    }
    // Mesclar dados atualizados com antigos
    maquinas[indice] = {
        ...maquinas[indice], // Spread usado para mostrar que a mudança se aplica apenas no id, removendo a necessidade de escrever um 'if' para cada característica do objeto
        ...dadosAtualizados
    };
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso`), maquinas[indice];
    return true;
}
console.log("teste de atualizacao seguro") // Realiza um teste onde as mudanças são salvas no id 3, mas o id 3 não é mudado para 888
atualizarMaquina(3, {
    setor: "Estampagem Pesada",
    status: "manutencao",
    id: 888
});