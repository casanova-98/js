

let menu = parseInt(prompt("Elija una opción: \n 1-Plazo fijo \n 2-USDT \n 3-Bitcoin \n 4-Acciones \n 5-Salir "))

while (menu !== 5) {
    switch (menu) {
        case 1:
            plazoFijo
            break
        case 2:
            usdt
            break
        case 3:
            bitcoin
            break
        case 4:
            acciones
            break
        default:
            alert("opcion incorrecta")
    }
}
