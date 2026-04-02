function calcular() {
    const valorInicial = parseFloat(document.getElementById("valorInicial").value);
    const aporteMensal = parseFloat(document.getElementById("aporteMensal").value);
    const taxa = parseFloat(document.getElementById("taxa").value) / 100;
    const prazo = parseInt(document.getElementById("prazo").value);

    if (isNaN(valorInicial) || isNaN(aporteMensal) || isNaN(taxa) || isNaN(prazo)) {
        alert("Preencha todos os campos!");
        return;
    }

    let montante = valorInicial;
    let totalInvestido = valorInicial;

    for (let i = 0; i < prazo; i++) {
        montante = montante * (1 + taxa) + aporteMensal;
        totalInvestido += aporteMensal;
    }

    const lucro = montante - totalInvestido;

    document.getElementById("resultado").innerHTML = `
        <div class="card">
            <h3>💵 Total Investido</h3>
            <p>R$ ${totalInvestido.toFixed(2)}</p>
        </div>
        <div class="card">
            <h3>📈 Lucro com Juros</h3>
            <p>R$ ${lucro.toFixed(2)}</p>
        </div>
        <div class="card">
            <h3>🏆 Montante Final</h3>
            <p>R$ ${montante.toFixed(2)}</p>
        </div>
    `;
}