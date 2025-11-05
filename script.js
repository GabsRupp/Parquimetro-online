class Parquimetro {
    constructor() {
        this.tabelaPrecos = [
            { valor: 1.00, tempo: 30 },
            { valor: 1.75, tempo: 60 },
            { valor: 3.00, tempo: 120 },
        ];
    }

    calcularTempo(valorInserido) {
        const valorMinimo = this.tabelaPrecos[0].valor;

        if (valorInserido < valorMinimo) {
            return { error: `Valor insuficiente. O valor mínimo é R$ ${valorMinimo.toFixed(2)}.` };
        }

        let tempoCorrespondente = 0;
        let custoTempo = 0;

        for (let i = this.tabelaPrecos.length - 1; i >= 0; i--) {
            const tabela = this.tabelaPrecos[i];
            if (valorInserido >= tabela.valor) {
                tempoCorrespondente = tabela.tempo;
                custoTempo = tabela.valor;
                break;
            }
        }

        const troco = valorInserido - custoTempo;

        return {
            tempo: tempoCorrespondente,
            troco: troco
        };
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn_calcular");
    btn.addEventListener("click", () => {
        const valor = parseFloat(document.getElementById("input_valor").value);
        const parquimetro = new Parquimetro();
        const resultado = parquimetro.calcularTempo(valor);
        const divResultado = document.getElementById("resultado");

        divResultado.innerHTML = "";

        if (!valor) {
            divResultado.innerHTML = `<p style="color:red;">Por favor, insira um valor.</p>`;
            return;
        }

        if (resultado.error) {
            divResultado.innerHTML = `${resultado.error}</p>`;
        } else {
            divResultado.innerHTML = `
                <p>Tempo de permanência: <strong>${resultado.tempo} minutos</strong></p>
                <p>Troco: <strong>R$ ${resultado.troco.toFixed(2)}</strong></p>
            `;
        }
    });
});
