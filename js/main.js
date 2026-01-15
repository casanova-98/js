function plazoFijo() {
    let interes = 0.0006
    let numeroPf = parseInt(prompt("Ingrese el monto que desea invertir"))
    let cantDias = parseInt(prompt("Ingrese la cantidad de dias"))
    let resultadoPf = interes * numeroPf * cantDias
    alert("Total ganancias a " + cantDias + " dias: " + "$" + resultadoPf + " aproximadamente")
}

function usdt() {
    let cotizacion = 1500
    let numeroUsd = parseInt(prompt("Ingrese el monto que desea invertir"))
    let resultadoUsd = numeroUsd / cotizacion
    alert("total usdt: " + resultadoUsd)
}


let menu = 0

while (menu !== 5) {
    menu = parseInt(prompt("Elija una opción: \n 1-Plazo fijo \n 2-USDT \n 3-Bitcoin \n 4-Acciones \n 5-Salir "))
    switch (menu) {
        case 1:
            plazoFijo()
            break
        case 2:
            usdt()
            break
        case 3:
            bitcoin()
            break
        case 4:
            acciones()
            break
        default:
            alert("opcion incorrecta")
    }
}

