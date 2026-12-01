
const fatores = [
  "aluno", "alunos",
  "aula", "aulas",
  "professor", "professores",
  "materia", "materias",
  "ano", "anos",
  "matricula",
  "escola",
  "estudante", "estudantes",
  "formatura", "formaturas",
  "evento", "eventos",
  "prova", "provas",
  "avalia",
  "sala", "salas",
  "tecnologia", "tecnologias",
  "diretor", "diretores",
  "coordenacao",
  "secretaria", "secretarias",
  "endereco",
  "contato",
  "horario", "horarios",
  "biblioteca", "bibliotecas",
  "livro", "livros",
  "aprovacao",
  "tarefa", "tarefas",
  "quadra", "quadras",
  "refeitorio", "refeitorios",
  "comida", "comidas",
  "lanche", "lanches",
  "cardapio", "cardapios",
  "acessibilidade",
  "olimpiada", "olimpiadas",
  "bullying",
  "sugestao", "sugestoes",
  "pai", "pais",
  "responsavel", "responsaveis",
  "familia", "familias",
  "passeio", "passeios",
  "esporte", "esportes",
  "diploma", "diplomas",
  "aluna", "alunas",
  "estudar", "estudo",
  "estudos","professora",
  "professoras", "docente",
  "docentes","disciplina",
  "disciplinas", "conteudo", 
  "conteudos","serie", 
  "series", "turma", 
  "turmas","matricular", 
  "matriculado", "matriculada",
  "matriculados","matriculadas", 
  "matriculas","escolas",
  "escolar", "escolares",
  "estudantil","formar",
  "formado", "formada", 
  "formandos", "formandas",
  "acontecimento", "acontecimentos",
  "avaliacao", "avaliacoes", 
  "teste", "testes",
  "exame", "exames",
  "avaliar", "avaliado", 
  "avaliada", "avaliados",
  "avaliadas","tecnologico",
  "tecnologica", "tecnologicos",
  "tecnologicas","diretora",
  "diretoras", "direcao",
  "coordenar", "coordenador",
  "coordenadora","coordenadores",
  "coordenadoras", "secretario",
  "enderecos", "localizacao",
  "localizar","contatos",
  "telefone", "telefones",
  "email", "e-mail",
  "funcionamento", "bibliotecario",
  "bibliotecaria","leitura",
  "leituras", "ler",
  "aprovado", "aprovada",
  "aprovados", "aprovadas",
  "aprovar","atividade",
  "atividades", "exercicio",
  "exercicios","esportiva",
  "esportivas", "educacao",
  "fisica","alimentacao",
  "refeicao", "refeicoes",
  "merenda","acessivel",
  "acessiveis", "competicao",
  "competicoes","intimidacao",
  "agressao", "agressoes",
  "sugerir","mae",
  "maes", "responsavellegal",
  "familiar","excursao",
  "viagem", "viagens",
  "esportivo", "esportivos",
  "certificado", "certificados",
  "certificacao"
];


// Variável global para armazenar o JSON carregado da escola
let bigdata = [];
let jsoncarregado = false

// Carrega o JSON assim que o script é lido (ou você pode chamar isso na inicialização da página)
fetch("data.json")
    .then(resposta => resposta.json())
    .then(dados => {
        bigdata = dados;
        jsoncarregado = true
        console.log("JSON carregado e pronto para uso!");
    })
    .catch(erro => console.error("Erro ao carregar o JSON:", erro));

// 2. Processa a pergunta do usuário
function message_process(question) {
    question = question.toLowerCase();
    question = question.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // Tira acentos
    question = question.replace(/[!?.,]/g, " "); // Tira pontuação
    return question.trim().split(/\s+/); // Retorna array de palavras
}

// 3. Verifica na lista de fatores e busca no JSON
function message_output(questionText) {
    if(!jsoncarregado){
        console.warn("Json nao carregado")
        return []
    }

    let messageWords = message_process(questionText);
    let result = "";
    
    for (let i = 0; i < messageWords.length; i++) {
        let word = messageWords[i];
        
        // Verifica se a palavra está na lista de fatores
        if (fatores.includes(word)) {
            // Se estiver, procura o objeto correspondente no JSON carregado
            let encontrado = bigdata.find(item => item.fator === word);
            
            if (encontrado && !result.includes(encontrado)) {
                result = encontrado.mensagem;
                break
            }
        }
    }
    if (result === "") {
        result = "Desculpe, Você pode reformular a pergunta?";
    }
    return result;
}

let botao = document.getElementById("trigger")
let response = document.getElementById("response")

botao.addEventListener("click", function(){
    input = document.getElementById("question").value
    console.log("Trigger!")
    console.log(input)
    
    response.textContent=message_output(input)

})
