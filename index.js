class Soldado{
    constructor(nome, peso, altura, armaPrincipal){
        this.nome = nome
        this.peso = peso
        this.altura = altura
        this.armaPrincipal = armaPrincipal
    }
    
    get detalhe(){
        return `
-----------------------------------
Soldado: ${this.nome}
Peso: ${this.peso} Kg
Altura: ${this.altura} cm
Arma Principal: ${this.armaPrincipal}
-----------------------------------`
    }
}

class Arma{
    constructor(nome, peso, dano, alcance, fabricante){
        this.nome = nome
        this.peso = peso
        this.dano = dano
        this.alcance = alcance
        this.fabricante = fabricante
    }

    get detalheArma(){
        return `
--------------------
        ARMA
Arma : ${this.nome}
Peso: ${this.dano} kg
Dano: ${this.dano}%
Alcance: ${this.alcance}m
Fabricante: ${this.fabricante}
        `
    }
}

let arma1 = new Arma('MCX-Spear', 3, 75, 52, 'Sig Sauer')
let sold1 = new Soldado('John', 85, 185, 'MCX-Spear')
console.log(sold1.detalhe)
sold1.mudarNome = 'William'
console.log(arma1.detalheArma)
console.log(sold1.detalhe)
