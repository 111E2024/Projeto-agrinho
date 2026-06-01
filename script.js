function paginaPer(pagina) {

    window.location.href = pagina;
}
function paginaSite(pagina) {
    
    window.location.href = pagina;
}
function paginaTec(pagina) {
    
    window.location.href = pagina;
}
function paginaEco(pagina) {
    
    window.location.href = pagina;
}
function paginaSimulador(pagina) {

    window.location.href = pagina;
}
function paginaPanorama(pagina) {

    window.location.href = pagina;
}
function paginaSoluções(pagina) {

    window.location.href = pagina;
}


const perguntas = [
    {
        pergunta: "Qual prática ajuda a economizar água?",
        alternativas: [
            " Irrigação por gotejamento",
            " Desperdício de água",
            " Poluição dos rios"
        ],
        correta: 0
    },
    {
        pergunta: "Qual dessas energias é renovável?",
        alternativas: [
            " Petróleo",
            " Energia solar",
            " Carvão"
        ],
        correta: 1
    },
    {
        pergunta: "O que mais aumenta o CO2?",
        alternativas: [
            " Queimadas",
            " Reciclagem",
            " Plantio de árvores"
        ],
        correta: 0
    },
    {
        pergunta: "Qual atitude ajuda o planeta?",
        alternativas: [
            " Jogar lixo na rua",
            " Reciclar materiais",
            " Desmatar florestas"
        ],
        correta: 1
    },
    {
        pergunta: "Qual tecnologia ajuda o meio ambiente?",
        alternativas: [
            " Sensores climáticos",
            " Queimadas",
            " Desperdício industrial"
        ],
        correta: 0
    }

]

let perguntaAtual = 0

const pergunta = document.getElementById("pergunta")
const alternativas = document.querySelectorAll(".alternativa")
const resposta = document.getElementById("resposta")
const proxima = document.getElementById("proxima")
const bolinhas = document.querySelectorAll(".bolinha")

function carregarPergunta(){

    pergunta.textContent =
    perguntas[perguntaAtual].pergunta
    alternativas.forEach((botao, index) => {
        const texto =
        botao.querySelector(".texto")
        const caixa =
        botao.querySelector(".caixa")
        texto.textContent =
        perguntas[perguntaAtual]
        .alternativas[index]
        caixa.textContent = "□"
        botao.classList
        .remove("selecionada")
        botao.style.backgroundColor = ""
        botao.style.color = ""
        botao.dataset.index = index
    })
    resposta.textContent = "Marcar Resposta"
    atualizarBolinhas()
    if(perguntaAtual === perguntas.length - 1){
        proxima.disabled = true
        proxima.style.opacity = "0.5"
    } else{
        proxima.disabled = false
        proxima.style.opacity = "1"
    }
}

function atualizarBolinhas(){
    bolinhas.forEach((bolinha, index) => {
        bolinha.classList.remove("ativa")
        if(index === perguntaAtual){
            bolinha.classList.add("ativa")
        }
    })
}

carregarPergunta()

alternativas.forEach((botao) => {
    botao.addEventListener("click", () => {
        alternativas.forEach((item) => {
            item.classList
            .remove("selecionada")
            item.querySelector(".caixa")
            .textContent = "□"
        })
        botao.classList
        .add("selecionada")
        botao.querySelector(".caixa")
        .textContent = "☒"
    })
})

resposta.addEventListener("click", () => {
    const selecionada = document.querySelector(".selecionada")
    if(!selecionada){
        resposta.textContent =
        "Escolha uma opção"
        return
    }
    const respostaEscolhida =
    Number(selecionada.dataset.index)
    if(
        respostaEscolhida === perguntas[perguntaAtual].correta
    ){
        resposta.textContent = "CORRETA!"
        selecionada.style.backgroundColor =
        "#4CAF50"
        selecionada.style.color =
        "white"
    } else{
        resposta.textContent = "ERRADA!"
        selecionada.style.backgroundColor =
        "#f44336"
        selecionada.style.color =
        "white"
        alternativas[
            perguntas[perguntaAtual].correta
        ].style.backgroundColor =
        "#4CAF50"
        alternativas[
            perguntas[perguntaAtual].correta
        ].style.color =
        "white"
    }
})
proxima.addEventListener("click", () => {
    if(
        perguntaAtual <
        perguntas.length - 1
    ){
        perguntaAtual++
        carregarPergunta()
    }
})