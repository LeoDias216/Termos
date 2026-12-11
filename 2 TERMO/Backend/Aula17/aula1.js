const fs = require('node:fs'); // Biblioteca de edição de arquivos
const path = require("node:path"); // Biblioteca de ajuste de endereço de pastas

const CAMINHO_ARQUIVO = path.join(__dirname,'maquinas.json'); // Variável que armazena nossa lista de máquinas, puxando ela com o path.join

function carregarDados() { // Função para conferir que a lista foi exportada com sucesso
    try { // Tente isso:
        if(!fs.existsSync(CAMINHO_ARQUIVO)){ // Se o array das máquinas, apelidado de CAMINHO_ARQUIVO, não existir:
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia."); // Mostre esse texto de aviso
            return []; // Retorne um array vazio no lugar
        }
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8'); // Variável chamada 'texto' que vai ler o array das máquinas 'CAMINHO_ARQUIVO' na normalização utf-8, considerando que o if de cima seja falso

        //Tesoura corta-espaços
        if(!texto.trim())  { // Se não for possível cortar os espaços da lista
            return []; // Retorne um array vazio
        }
        return JSON.parse(texto); // Vai retornar o 'texto' em utf-8 que está em string para linguagem Javascript, permitindo ser utilizado para cálculos e outras funções, tudo isso a partir do JSON.parse
    } catch (erro) { // Vai tentar captar um erro
        console.error("Erro critico ao carregar dados:", erro.message); // A mensagem de erro que será exibida
        return []; // Por fim, retorna um array vazio
    }
}

const dados = carregarDados(); // Cria uma função que executa o function 'carregarDados'
console.log("Maquinas carregadas com sucesso:", dados.length); // Exibe a mensagem de máquinas carregadas com sucesso e a quantidade de itens no array, uma vez que o length conte quantos tem dentro de dados(array das máquinas)

module.exports = { // Exporte os seguintes arquivos:
    carregarDados // Função a ser exportada
}