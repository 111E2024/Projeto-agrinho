let hoverD = null;
fetch('./data/countries.geojson')
.then(response => response.json())
.then(countries => {
    const world = Globe()
    .width(900)
    .height(900)
    (document.getElementById('globo'))
    .globeImageUrl('//unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
    .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
    .polygonsData(countries.features)
    .polygonCapColor(() => '#51a006')
    .polygonSideColor(() => ' #f0f4ee')
    .polygonStrokeColor(() => 'white')
    .backgroundColor('#f0f4ee')
    .polygonAltitude(d => d === hoverD ? 0.05 : 0.01)
    .onPolygonHover(hover => {
        hoverD = hover;
        world.polygonAltitude(d => d === hoverD ? 0.05 : 0.01);
        })
    .onPolygonClick(pais => {
        const nome = pais.properties.name;
        if (nome === "Brazil") {
            document.getElementById("nomePaís").innerHTML = "Brasil";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Grande consumo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 48%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Afghanistan") {
            document.getElementById("nomePaís").innerHTML = "Afeganistão";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " Limitada";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Pouco desenvolvida";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Angola") {
            document.getElementById("nomePaís").innerHTML = "Angola";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " Em desenvolvimento";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Albania") {
            document.getElementById("nomePaís").innerHTML = "Albânia";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 95%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }        
        else if (nome === "United Arab Emirates") {
            document.getElementById("nomePaís").innerHTML = "Emirados Árabes Unidos";
            document.getElementById("emissao").innerHTML = " Extremamente Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " Em expansão";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Argentina") {
            document.getElementById("nomePaís").innerHTML = "Argentina";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Grande consumo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 15%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Armenia") {
            document.getElementById("nomePaís").innerHTML = "Armênia";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " Moderada";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Antarctica") {
            document.getElementById("nomePaís").innerHTML = "Antártica";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Inexistente";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Muito baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " Experimental";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Científica";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "French Southern and Antarctic Lands") {
            document.getElementById("nomePaís").innerHTML = "Terras Austrais e Antárticas Francesas";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Inexistente";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Muito baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "Experimental";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Muito baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Científica";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Australia") {
            document.getElementById("nomePaís").innerHTML = "Austrália";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 35%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Austria") {
            document.getElementById("nomePaís").innerHTML = "Áustria";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 75%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Azerbaijan") {
            document.getElementById("nomePaís").innerHTML = "Azerbaijão";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 8%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Burundi") {
            document.getElementById("nomePaís").innerHTML = "Burundi";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevadoo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 60%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Belgium") {
            document.getElementById("nomePaís").innerHTML = "Bélgica";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "20%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Benin") {
            document.getElementById("nomePaís").innerHTML = "Benim";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 45%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Burkina Faso") {
            document.getElementById("nomePaís").innerHTML = "Burkina Faso";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 30%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Bangladesh") {
            document.getElementById("nomePaís").innerHTML = "Bangladesh";
            document.getElementById("emissao").innerHTML = "Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "5%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Bulgaria") {
            document.getElementById("nomePaís").innerHTML = "Bulgária";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 23%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "The Bahamas") {
            document.getElementById("nomePaís").innerHTML = "Bahamas";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 7%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Bosnia and Herzegovina") {
            document.getElementById("nomePaís").innerHTML = "Bósnia e Herzegovina";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "42%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Belarus") {
            document.getElementById("nomePaís").innerHTML = "Belarus";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 10%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = " Moderada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Belize") {
            document.getElementById("nomePaís").innerHTML = "Belize";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 52%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Bolivia") {
            document.getElementById("nomePaís").innerHTML = "Bolívia";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 39%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Brunei") {
            document.getElementById("nomePaís").innerHTML = "Brunei";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 3%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Bhutan") {
            document.getElementById("nomePaís").innerHTML = "Butão";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 98%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Muito baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Botswana") {
            document.getElementById("nomePaís").innerHTML = "Botswana";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 5%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Central African Republic") {
            document.getElementById("nomePaís").innerHTML = "República Centro-Africana";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 65%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Canada") {
            document.getElementById("nomePaís").innerHTML = "Canadá";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Extremaente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 67%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Switzerland") {
            document.getElementById("nomePaís").innerHTML = "Suíça";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 62%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Chile") {
            document.getElementById("nomePaís").innerHTML = "Chile";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 55%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "China") {
            document.getElementById("nomePaís").innerHTML = "China";
            document.getElementById("emissao").innerHTML = " Extremamente alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 35%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Extremamente alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Ivory Coast") {
            document.getElementById("nomePaís").innerHTML = "Costa do Marfim";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 32%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Cameroon") {
            document.getElementById("nomePaís").innerHTML = "Camarões";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 65%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Democratic Republic of the Congo") {
            document.getElementById("nomePaís").innerHTML = "República Democrática do Congo";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 96%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Republic of the Congo") {
            document.getElementById("nomePaís").innerHTML = "República do Congo";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 72%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Colombia") {
            document.getElementById("nomePaís").innerHTML = "Colômbia";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Grande consumo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 70%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Costa Rica") {
            document.getElementById("nomePaís").innerHTML = "Costa Rica";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 98%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Cuba") {
            document.getElementById("nomePaís").innerHTML = "Cuba";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 29%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Northern Cyprus") {
            document.getElementById("nomePaís").innerHTML = "Chipre do Norte";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 12%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Cyprus") {
            document.getElementById("nomePaís").innerHTML = "Chipre";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 18%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Czech Republic") {
            document.getElementById("nomePaís").innerHTML = "República Tcheca";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 17%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Germany") {
            document.getElementById("nomePaís").innerHTML = "Alemanha";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 52%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Djibouti") {
            document.getElementById("nomePaís").innerHTML = "Djibouti";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 18%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Denmark") {
            document.getElementById("nomePaís").innerHTML = "Dinamarca";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 74%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Dominican Republic") {
            document.getElementById("nomePaís").innerHTML = "República Dominicana";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 17%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Algeria") {
            document.getElementById("nomePaís").innerHTML = "Argélia";
            document.getElementById("emissao").innerHTML = "Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 3%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Ecuador") {
            document.getElementById("nomePaís").innerHTML = "Equador";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Grande consumo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 58%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Egypt") {
            document.getElementById("nomePaís").innerHTML = "Egito";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 12%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Eritrea") {
            document.getElementById("nomePaís").innerHTML = "Eritreia";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 14%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Spain") {
            document.getElementById("nomePaís").innerHTML = "Espanha";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 51%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Muito baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Estonia") {
            document.getElementById("nomePaís").innerHTML = "Estônia";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 38%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Ethiopia") {
            document.getElementById("nomePaís").innerHTML = "Etiópia";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 92%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Finland") {
            document.getElementById("nomePaís").innerHTML = "Finlândia";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 54%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Fiji") {
            document.getElementById("nomePaís").innerHTML = "Fiji";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 65%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Falkland Islands") {
            document.getElementById("nomePaís").innerHTML = "Ilhas Malvinas";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Inexistente";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 28%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Muito baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "France") {
            document.getElementById("nomePaís").innerHTML = "França";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 27%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Gabon") {
            document.getElementById("nomePaís").innerHTML = "Gabão";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 63%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "England") {
            document.getElementById("nomePaís").innerHTML = "Inglaterra";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 47%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Georgia") {
            document.getElementById("nomePaís").innerHTML = "Geórgia";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 78%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Ghana") {
            document.getElementById("nomePaís").innerHTML = "Gana";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 43%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Guinea") {
            document.getElementById("nomePaís").innerHTML = "Guiné";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 61%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Gambia") {
            document.getElementById("nomePaís").innerHTML = "Gâmbia";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 24%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Guinea Bissau") {
            document.getElementById("nomePaís").innerHTML = "Guiné-Bissau";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 32%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Equatorial Guinea") {
            document.getElementById("nomePaís").innerHTML = "Guiné Equatorial";
            document.getElementById("emissao").innerHTML = "Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 18%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Greece") {
            document.getElementById("nomePaís").innerHTML = "Grécia";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 43%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Greenland") {
            document.getElementById("nomePaís").innerHTML = "Groenlândia";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Inexistente";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 70%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Guatemala") {
            document.getElementById("nomePaís").innerHTML = "Guatemala";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 52%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Guyana") {
            document.getElementById("nomePaís").innerHTML = "Guiana";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 83%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Honduras") {
            document.getElementById("nomePaís").innerHTML = "Honduras";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 62%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Croatia") {
            document.getElementById("nomePaís").innerHTML = "Croácia";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 58%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Haiti") {
            document.getElementById("nomePaís").innerHTML = "Haiti";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Extremamente elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 28%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Hungary") {
            document.getElementById("nomePaís").innerHTML = "Hungria";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 21%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Indonesia") {
            document.getElementById("nomePaís").innerHTML = "Indonésia";
            document.getElementById("emissao").innerHTML = " Extremamente Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 14%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "India") {
            document.getElementById("nomePaís").innerHTML = "Índia";
            document.getElementById("emissao").innerHTML = " Extremamente Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 24%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Extremamente alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Ireland") {
            document.getElementById("nomePaís").innerHTML = "Irlanda";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 42%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Iran") {
            document.getElementById("nomePaís").innerHTML = "Irã";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 7%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Iraq") {
            document.getElementById("nomePaís").innerHTML = "Iraque";
            document.getElementById("emissao").innerHTML = "Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 3%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Iceland") {
            document.getElementById("nomePaís").innerHTML = "Islândia";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 99%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Muito baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Israel") {
            document.getElementById("nomePaís").innerHTML = "Israel";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 13%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Italy") {
            document.getElementById("nomePaís").innerHTML = "Itália";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 41%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Jamaica") {
            document.getElementById("nomePaís").innerHTML = "Jamaica";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 16%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Jordan") {
            document.getElementById("nomePaís").innerHTML = "Jordânia";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 27%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Japan") {
            document.getElementById("nomePaís").innerHTML = "Japão";
            document.getElementById("emissao").innerHTML = " Extremamente Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 23%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Kazakhstan") {
            document.getElementById("nomePaís").innerHTML = "Cazaquistão";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 12%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Kenya") {
            document.getElementById("nomePaís").innerHTML = "Quênia";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 89%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Kyrgyzstan") {
            document.getElementById("nomePaís").innerHTML = "Quirguistão";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 87%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Cambodia") {
            document.getElementById("nomePaís").innerHTML = "Camboja";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Elevado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 52%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = " Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento   ";  
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";          
        }
        else if (nome === "South Korea") {
            document.getElementById("nomePaís").innerHTML = "Coreia do Sul";
            document.getElementById("emissao").innerHTML = " Extremamente Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = " Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 9%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Kosovo") {
            document.getElementById("nomePaís").innerHTML = "Kosovo";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 6%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Kuwait") {
            document.getElementById("nomePaís").innerHTML = "Kuwait";
            document.getElementById("emissao").innerHTML = "Extremamente Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Inexistente";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 2%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Extremamente alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Laos") {
            document.getElementById("nomePaís").innerHTML = "Laos";
            document.getElementById("emissao").innerHTML = "Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 83%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Lebanon") {
            document.getElementById("nomePaís").innerHTML = "Líbano";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 8%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Liberia") {
            document.getElementById("nomePaís").innerHTML = "Libéria";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 64%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Libya") {
            document.getElementById("nomePaís").innerHTML = "Líbia";
            document.getElementById("emissao").innerHTML = " Alto";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Inexistente";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 3%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Sri Lanka") {
            document.getElementById("nomePaís").innerHTML = "Sri Lanka";
            document.getElementById("emissao").innerHTML = " Baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 52%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Lesotho") {
            document.getElementById("nomePaís").innerHTML = "Lesoto";
            document.getElementById("emissao").innerHTML = " Muito baixo";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 48%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Lithuania") {
            document.getElementById("nomePaís").innerHTML = "Lituânia";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 36%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Luxembourg") {
            document.getElementById("nomePaís").innerHTML = "Luxemburgo";
            document.getElementById("emissao").innerHTML = " Médio";            
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = " Muito baixo";            
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";            
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = " 24%";            
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";            
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";            
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";;
        }
        else if (nome === "Latvia") {
            document.getElementById("nomePaís").innerHTML = "Letônia";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "54%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Morocco") {
            document.getElementById("nomePaís").innerHTML = "Marrocos";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "38%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Moldova") {
            document.getElementById("nomePaís").innerHTML = "Moldova";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "16%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Madagascar") {
            document.getElementById("nomePaís").innerHTML = "Madagascar";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Elevado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "68%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Mexico") {
            document.getElementById("nomePaís").innerHTML = "México";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "29%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Macedonia") {
            document.getElementById("nomePaís").innerHTML = "Macedônia";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "27%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Mali") {
            document.getElementById("nomePaís").innerHTML = "Mali";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "34%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Myanmar") {
            document.getElementById("nomePaís").innerHTML = "Myanmar";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Elevado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "61%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Montenegro") {
            document.getElementById("nomePaís").innerHTML = "Montenegro";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "48%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Mongolia") {
            document.getElementById("nomePaís").innerHTML = "Mongólia";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "9%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Mozambique") {
            document.getElementById("nomePaís").innerHTML = "Moçambique";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "82%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Mauritania") {
            document.getElementById("nomePaís").innerHTML = "Mauritânia";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "18%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Malawi") {
            document.getElementById("nomePaís").innerHTML = "Malawi";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "88%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Malaysia") {
            document.getElementById("nomePaís").innerHTML = "Malásia";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Elevado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "21%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Namibia") {
            document.getElementById("nomePaís").innerHTML = "Namíbia";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "67%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "New Caledonia") {
            document.getElementById("nomePaís").innerHTML = "Nova Caledônia";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "19%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Niger") {
            document.getElementById("nomePaís").innerHTML = "Níger";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "24%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Nigeria") {
            document.getElementById("nomePaís").innerHTML = "Nigéria";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Elevado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "22%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Nicaragua") {
            document.getElementById("nomePaís").innerHTML = "Nicarágua";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "69%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Netherlands") {
            document.getElementById("nomePaís").innerHTML = "Países Baixos";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "39%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Norway") {
            document.getElementById("nomePaís").innerHTML = "Noruega";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "98%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Muito baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Nepal") {
            document.getElementById("nomePaís").innerHTML = "Nepal";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "86%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "New Zealand") {
            document.getElementById("nomePaís").innerHTML = "Nova Zelândia";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "84%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Oman") {
            document.getElementById("nomePaís").innerHTML = "Omã";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Inexistente";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "5%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Pakistan") {
            document.getElementById("nomePaís").innerHTML = "Paquistão";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "31%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Panama") {
            document.getElementById("nomePaís").innerHTML = "Panamá";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "74%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Peru") {
            document.getElementById("nomePaís").innerHTML = "Peru";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Grande consumo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "67%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Philippines") {
            document.getElementById("nomePaís").innerHTML = "Filipinas";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Elevado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "35%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Papua New Guinea") {
            document.getElementById("nomePaís").innerHTML = "Papua-Nova Guiné";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Elevado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "71%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Poland") {
            document.getElementById("nomePaís").innerHTML = "Polônia";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "22%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Puerto Rico") {
            document.getElementById("nomePaís").innerHTML = "Porto Rico";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "8%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "North Korea") {
            document.getElementById("nomePaís").innerHTML = "Coreia do Norte";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Elevado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "46%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Portugal") {
            document.getElementById("nomePaís").innerHTML = "Portugal";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "61%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Paraguay") {
            document.getElementById("nomePaís").innerHTML = "Paraguai";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "100%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Qatar") {
            document.getElementById("nomePaís").innerHTML = "Qatar";
            document.getElementById("emissao").innerHTML = "Extremamente Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Inexistente";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "4%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Extremamente alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Romania") {
            document.getElementById("nomePaís").innerHTML = "Romênia";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "44%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Russia") {
            document.getElementById("nomePaís").innerHTML = "Rússia";
            document.getElementById("emissao").innerHTML = "Extremamente Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "20%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Rwanda") {
            document.getElementById("nomePaís").innerHTML = "Ruanda";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "57%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Western Sahara") {
            document.getElementById("nomePaís").innerHTML = "Saara Ocidental";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Inexistente";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Muito baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "12%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Saudi Arabia") {
            document.getElementById("nomePaís").innerHTML = "Arábia Saudita";
            document.getElementById("emissao").innerHTML = "Extremamente Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Inexistente";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "2%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Extremamente alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Sudan") {
            document.getElementById("nomePaís").innerHTML = "Sudão";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "36%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "South Sudan") {
            document.getElementById("nomePaís").innerHTML = "Sudão do Sul";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "41%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Senegal") {
            document.getElementById("nomePaís").innerHTML = "Senegal";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "31%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Solomon Islands") {
            document.getElementById("nomePaís").innerHTML = "Ilhas Salomão";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "72%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Sierra Leone") {
            document.getElementById("nomePaís").innerHTML = "Serra Leoa";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "43%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "El Salvador") {
            document.getElementById("nomePaís").innerHTML = "El Salvador";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "68%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Somaliland") {
            document.getElementById("nomePaís").innerHTML = "Somalilândia";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Muito baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "12%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Somalia") {
            document.getElementById("nomePaís").innerHTML = "Somália";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Muito baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "9%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Republic of Serbia") {
            document.getElementById("nomePaís").innerHTML = "Sérvia";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "29%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Suriname") {
            document.getElementById("nomePaís").innerHTML = "Suriname";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "58%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Slovakia") {
            document.getElementById("nomePaís").innerHTML = "Eslováquia";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "24%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Sweden") {
            document.getElementById("nomePaís").innerHTML = "Suécia";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "69%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Muito baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Swaziland") {
            document.getElementById("nomePaís").innerHTML = "Essuatíni";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "39%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Syria") {
            document.getElementById("nomePaís").innerHTML = "Síria";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "6%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Chad") {
            document.getElementById("nomePaís").innerHTML = "Chade";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Muito baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "21%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Togo") {
            document.getElementById("nomePaís").innerHTML = "Togo";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "34%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Thailand") {
            document.getElementById("nomePaís").innerHTML = "Tailândia";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "23%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Tajikistan") {
            document.getElementById("nomePaís").innerHTML = "Tajiquistão";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "96%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Turkmenistan") {
            document.getElementById("nomePaís").innerHTML = "Turcomenistão";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "1%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "East Timor") {
            document.getElementById("nomePaís").innerHTML = "Timor-Leste";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "47%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Trinidad and Tobago") {
            document.getElementById("nomePaís").innerHTML = "Trinidad e Tobago";
            document.getElementById("emissao").innerHTML = "Extremamente Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "3%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Tunisia") {
            document.getElementById("nomePaís").innerHTML = "Tunísia";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "18%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em crescimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Turkey") {
            document.getElementById("nomePaís").innerHTML = "Turquia";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "42%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Taiwan") {
            document.getElementById("nomePaís").innerHTML = "Taiwan";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "11%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "United Republic of Tanzania") {
            document.getElementById("nomePaís").innerHTML = "Tanzânia";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "58%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Uganda") {
            document.getElementById("nomePaís").innerHTML = "Uganda";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "91%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Ukraine") {
            document.getElementById("nomePaís").innerHTML = "Ucrânia";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "17%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Moderada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Uruguay") {
            document.getElementById("nomePaís").innerHTML = "Uruguai";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "98%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Muito baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "USA") {
            document.getElementById("nomePaís").innerHTML = "Estados Unidos";
            document.getElementById("emissao").innerHTML = "Extremamente Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Extremamente elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "22%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Extremamente alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Muito avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Uzbekistan") {
            document.getElementById("nomePaís").innerHTML = "Uzbequistão";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "12%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Venezuela") {
            document.getElementById("nomePaís").innerHTML = "Venezuela";
            document.getElementById("emissao").innerHTML = "Médio";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Grande consumo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "68%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Vietnam") {
            document.getElementById("nomePaís").innerHTML = "Vietnã";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "37%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Vanuatu") {
            document.getElementById("nomePaís").innerHTML = "Vanuatu";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "52%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "West Bank") {
            document.getElementById("nomePaís").innerHTML = "Cisjordânia";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "9%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Yemen") {
            document.getElementById("nomePaís").innerHTML = "Iêmen";
            document.getElementById("emissao").innerHTML = "Muito baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Muito baixo";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Muito baixo";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "2%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Limitada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "South Africa") {
            document.getElementById("nomePaís").innerHTML = "África do Sul";
            document.getElementById("emissao").innerHTML = "Alto";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Elevado";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "11%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Alto";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Avançada";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Zambia") {
            document.getElementById("nomePaís").innerHTML = "Zâmbia";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "84%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Baixo";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
        else if (nome === "Zimbabwe") {
            document.getElementById("nomePaís").innerHTML = "Zimbábue";
            document.getElementById("emissao").innerHTML = "Baixo";
            document.getElementsByClassName("emissao1")[0].innerHTML = "Emissão de CO₂: ";
            document.getElementById("desmatamento").innerHTML = "Moderado";
            document.getElementsByClassName("desmatamento1")[0].innerHTML = "Nível de desmatamento: ";
            document.getElementById("consumo").innerHTML = "Médio";
            document.getElementsByClassName("consumo1")[0].innerHTML = "Consumo de água: ";
            document.getElementById("energia").innerHTML = "61%";
            document.getElementsByClassName("energia1")[0].innerHTML = "Produção de energia renovável: ";
            document.getElementById("impacto").innerHTML = "Moderado";
            document.getElementsByClassName("impacto1")[0].innerHTML = "Nível de impacto ambiental: ";
            document.getElementById("tecnologia").innerHTML = "Em desenvolvimento";
            document.getElementsByClassName("tecnologia1")[0].innerHTML = "Tecnologia sustentável: ";
        }
    });
});
