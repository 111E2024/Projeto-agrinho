function calcularImpacto(){
    let producao = parseInt(document.getElementById("producao").value);
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let energia = parseInt(document.getElementById("energia").value);
    let agua = parseInt(document.getElementById("agua").value);
    let transporte = parseInt(document.getElementById("transporte").value);
    let agrotoxico = parseInt(document.getElementById("agrotoxico").value);
    let impacto = 0;
    impacto += producao;
    impacto += quantidade / 10;
    impacto += energia;
    impacto += agua / 50;
    impacto += transporte;
    impacto += agrotoxico;
    let mensagem = "";
    let cor = "";
    let sugestao = "";
    if(impacto <= 80){
        mensagem = "🌿 Baixo impacto ambiental";
        cor = "#95d5b2";
        sugestao = "Seu sistema de produção apresenta práticas relativamente sustentáveis.";
    }
    else if(impacto <= 160){
        mensagem = "⚠️ Impacto ambiental moderado";
        cor = "#ffd166";
        sugestao = "Considere reduzir o consumo de água e melhorar a eficiência energética.";
    }
    else{
        mensagem = "🚨 Alto impacto ambiental";
        cor = "#e1315ac6";
        sugestao = "Seu sistema apresenta riscos ambientais elevados. Procure a aba de tecnologias de solução.";
    }
    let resultado = document.getElementById("resultado");
    resultado.style.background = cor;
    resultado.innerHTML =`${mensagem}<br><br>Pontuação: ${impacto.toFixed(0)}<br><br>${sugestao}`;
}

