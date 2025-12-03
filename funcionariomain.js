class Pessoa {
    constructor(nome) {
        this.nome = nome;
    }
}

class Funcionario extends Pessoa {
    #salario; // campo privado nativo

    constructor(nome, cargo, salario) {
        super(nome);

        this.cargo = cargo;
        this.#setSalarioInterno(salario);
    }

    // ------------- MÉTODOS PÚBLICOS -----------------

    getSalario() {
        return `O salário de ${this.nome} é R$ ${this.#salario.toFixed(2)}`;
    }

    getSalarioNum() {
        return this.#salario;
    }

    setSalario(valor) {
        if (typeof valor !== "number" || valor < 0) {
            throw new Error("Salário inválido");
        }
        this.#salario = valor;
    }

    aumento(percentual = 10) {
        const fator = 1 + percentual / 100;
        this.#salario = this.#salario * fator;
        console.log(`Novo salário: R$ ${this.#salario.toFixed(2)}`);
    }

    // ----------- MÉTODO PRIVADO AUXILIAR ------------
    #setSalarioInterno(valor) {
        if (typeof valor !== "number" || valor < 0) {
            throw new Error("Salário inicial inválido");
        }
        this.#salario = valor;
    }
}

class Estagiario extends Funcionario {
    constructor(nome) {
        super(nome, "Estagiário", 2000);
    }

    // sobrescreve o aumento do Funcionario
    aumento() {
        const novo = this.getSalarioNum() * 1.07;
        this.setSalario(novo);
        console.log(`Novo salário do estagiário: R$ ${novo.toFixed(2)}`);
    }
}

class Gerente extends Funcionario {
    constructor(nome) {
        super(nome, "Gerente", 10000)
    }

    aumento() {
        const novo = this.getSalarioNum() * 1.15;
        this.setSalario(novo);
    }
}

// ----------------- TESTE -----------------------

const funcionario1 = new Funcionario("Maria", "Dev Front-End", 5000);
const funcionario2 = new Estagiario("João");
const funcionario3 = new Gerente("Carlos");

funcionario1.aumento();
console.log(funcionario1.getSalario());

funcionario2.aumento();
console.log(funcionario2.getSalario());

funcionario3.aumento();
console.log(funcionario3.getSalario());