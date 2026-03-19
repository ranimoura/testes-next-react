import Paciente from "./Paciente.js"

class PacienteConveniado extends Paciente {

    constructor(id, nome, genero, idade, peso, altura, numeroDoc, tipoDoc, endereco, plano) {
        super(id, nome, genero, idade, peso, altura, numeroDoc, tipoDoc, endereco);
        this.plano = plano;
    }

    exibirDadosPaciente() {

        return super.exibirDadosPaciente() + `
        ${this.plano.exibirDadosPlano()}`;
    }
}

export default PacienteConveniado;