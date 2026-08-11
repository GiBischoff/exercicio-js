Positivo, Negativo ou Zero

let numero = -5

if(numero > 0) {
    console.log("o número é positivo.");
} else if (numero < 0) {
    console.log ("O número é negativo.");
} else {
    console.log("O numero é zero.");
}

Verificar Maioridade
let idade = 15;

if (idade >=18) {
    console.log("Maior de idade,");
} else {
console.log("Menor de idade.");
}

Par ou Ímpar
let numero = 6

if (numero % 2 === 0) {
    console.log(numero + "é par.");
} else {
    console.log(numero + "é ímpar.");
}

Comparar Dois Números
let num1 = 10;
let num2 = 15;

if (num1 > num2) {
    console.log(num1 + "é maior que" + num2);
} else if (num2 > num1) {
console.log(num2 + "é maior que" + num1);
} else {
    console.log("Os números são iguais.");
}

Classificação de nota
let nota = 7.0;

if (nota >= 0 && nota <= 4) {
console.log("Nota baixa");
} else if (nota >= 5 && nota <= 7) {
    console.log("Nota média");
} else if (nota >= 8 && nota <= 10) {
    console.log("Nota alta"); 
} else {
    console.log("Nota inválida");
}

Calculadora de IMC 
let peso = 65;
let altura = 1.70;

let imc = peso / (altura * altura);

let classificacao;
if (imc <18.5) {
    classificacao = "Abaixo do peso";
} else if (imc <= 24.9) {
    classificacao = "Peso normal";
} else {
    classificacao = "Acima do peso";
}

console.log("IMC:" + imc.toFixed(2));
console.log("Classificacao:" + classificacao);

Calculadora Simples com switch

let num1 = 8
let num2 = 4
let operacao = "*";
let resultado;

switch (operacao) {
    case "+":
        resultado = num1 + num 2;
        break;
        case "-":
            resultado = num1 - num2;
            break;
            case "*":
                resultado = num1 * num2;
                break;
                case "/"
                resultado = num1 / num2;
                break;
                default:
                    resultado = "Operação inválida";
}

console.log("Resultado:" + resultado);

Dia da Semana com switch
let dia = 3;
let nomeDia;

switch (dia) {
    case 1:
        nomeDia = "Domingo";
        break;
        case 2:
            nomeDia = "Segunda-Feira";
            break;
            case 3:
                nomeDia = "Terça-Feira";
                break;
                case 4:
                    nomeDia = "Quarta-Feira";
                    break;
                    case 5:
                        nomeDia = "Quinta-Feira";
                        break;
                        case 6:
                            nomeDia = "Sexta-Feira";
                            break;
                            case 7:
                                nomeDia = "Sábado";
                                break;
                                default:
                                    nomeDia = "Dia inválido";
}

console.log("Dia da semana:" + nomeDia);

Verificar Múltiplos
let numero1 = 15;
let numero2 = 5;

if (numero1 % numero2 === 0) {
    console.log(numero1 + "é múltiplo de" + numero2);
} else {
    console.log(numero1 + "não é múltiplo de" + numero2);
}

Sistema de Login Simples
let usuario = "admin";
let senha = "1234"

let usuarioEsperado = "admin";
let senhaEsperada = "1234";

if (usuario === usuarioEsperado && senha === senhaEsperada) {
    console.log("Login bem-sucedido!")
} else {
    console.log("Usuário ou senha incorretos.");
}