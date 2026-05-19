"use strict";
function calcularMedia(estudante) {
    let soma = 0;
    for (let nota of estudante.notas) {
        soma += nota;
    }
    let media = soma / estudante.notas.length;
    console.log(`A média do aluno ${estudante.nome} é ${media.toFixed(2)}`);
}
const estudante1 = {
    nome: "Pedro",
    notas: [10, 8, 7]
};
calcularMedia(estudante1);
