const MILLA = 0.621371
const MINUTOS = 60

let kilometros = 42.5
let minTotales = 125

function kmAmillas(kilometros) {
    let convertirMillas = kilometros * MILLA
    let redondearMillas = convertirMillas.toFixed(2)
    let result = Number(redondearMillas)

    return `${kilometros} ${result} `
}

function minAhoras(minTotales) {
    let horas = Math.floor(minTotales / MINUTOS)
    let minRestantes = minTotales % MINUTOS
    let result = ` ${horas} ${minRestantes}`
    return result

}
