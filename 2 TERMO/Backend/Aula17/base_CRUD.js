let alunos = [];

// CREATE
function criarAluno(id, nome, idade) {
    alunos.push({ id, nome, idade });
}

// READ
function listarAlunos() {
    console.log(alunos);
}

// UPDATE
function atualizarAluno(id, novoNome) {
    let aluno = alunos.find(a => a.id === id);

    if (aluno) {
        aluno.nome = novoNome;
    }
}

// DELETE
function excluirAluno(id) {
    alunos = alunos.filter(a => a.id !== id);
}

// TESTANDO
criarAluno(1, "Leonardo", 17);
criarAluno(2, "Pedro", 18);

listarAlunos();

atualizarAluno(1, "Lucas");

excluirAluno(2);

listarAlunos();