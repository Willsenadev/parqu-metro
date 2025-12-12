class Estacionamento {
    constructor(valor) {
        this.valor = valor;
    }

    calcularTempo() {
        if (this.valor < 1) {
            return {
                mensagem: "Valor insuficiente. O mínimo é R$ 1,00.",
                tempo: 0,
                troco: 0
            };
        }

        let tempo = 0;
        let troco = 0;

        // Regras:
        // R$1,00 = 30 min
        // R$2,00 = 60 min
        // R$3,00 = 120 min
        // Acima de R$3,00 = 120 min + troco

        if (this.valor >= 1 && this.valor < 2) {
            tempo = 30;
        } else if (this.valor >= 2 && this.valor < 3) {
            tempo = 60;
        } else if (this.valor >= 3) {
            tempo = 120;
            if (this.valor > 3) {
                troco = (this.valor - 3).toFixed(2);
            }
        }

        return {
            mensagem: "Cálculo realizado!",
            tempo: tempo,
            troco: troco
        };
    }
}

function calcular() {
    const valor = Number(document.getElementById("valor").value);
    const estacionamento = new Estacionamento(valor);
    const resultado = estacionamento.calcularTempo();

    const div = document.getElementById("resultado");

    div.style.opacity = "0"; 
    setTimeout(() => {

        if (resultado.tempo === 0) {
            div.innerHTML = `
                <p class="erro">
                    <span class="material-icons icon-anim">warning</span>
                    ${resultado.mensagem}
                </p>`;
        } else {
            div.innerHTML = `
                <p><strong><span class="material-icons icon-anim">check_circle</span> ${resultado.mensagem}</strong></p>
                <p><span class="material-icons icon-anim">schedule</span> Tempo: ${resultado.tempo} minutos</p>
                <p><span class="material-icons icon-anim">monetization_on</span> Troco: R$ ${resultado.troco}</p>
            `;
        }

        div.style.opacity = "1";
    }, 150);
}
