// Função para gerar os resultados interativos do simulador sustentável
function simular(pratica) {
    const resultadoDiv = document.getElementById('resultado-simulacao');
    
    let mensagem = "";
    
    switch(pratica) {
        case 'direto':
            mensagem = "<strong>🌱 Plantio Direto:</strong> Reduz a erosão do solo em até 90%, mantém a umidade da terra e fixa o carbono, diminuindo os gases do efeito estufa no nosso ecossistema.";
            break;
        case 'drones':
            mensagem = "<strong>🛸 Uso de Drones:</strong> Permite mapear pragas com precisão de centímetros. Resultado: redução de até 40% na aplicação de defensivos químicos e economia de água.";
            break;
        case 'biologico':
            mensagem = "<strong>🐞 Manejo Biológico:</strong> Utiliza a própria natureza (como insetos benéficos) para combater pragas. Garante alimentos mais saudáveis e mantém o equilíbrio da fauna local.";
            break;
        default:
            mensagem = "Escolha uma prática para calcular o impacto ambiental.";
    }
    
    // Adiciona uma animação simples de troca de texto
    resultadoDiv.style.opacity = 0;
    setTimeout(() => {
        resultadoDiv.innerHTML = `<p>${mensagem}</p>`;
        resultadoDiv.style.opacity = 1;
    }, 200);
}