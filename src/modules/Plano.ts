class Plano {

    constructor(nomePlano, percentualDesconto) {
        this.nomePlano = nomePlano;
        this.percentualDesconto = percentualDesconto;
    }

    aplicarDesconto(valorPlano) {
        return valorPlano * (1 - this.percentualDesconto);
    }

    exibirDadosPlano() {
        return `
        NOME PLANO: ${this.nomePlano}
        DESCONTO: ${this.percentualDesconto}`;
    }
}

export default Plano;