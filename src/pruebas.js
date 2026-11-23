// Traer los datos y las funciones a probar
const { ventas } = require("./datos");
const { valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad } = require("./analitica");

// valorVenta (recibe UNA venta, no una lista)
console.log("valorVenta venta 1:", valorVenta(ventas[0]));          // 84000

// totalVendido
console.log("totalVendido completa:", totalVendido(ventas));        // 985000
console.log("totalVendido una:", totalVendido([ventas[0]]));        // 84000
console.log("totalVendido vacía:", totalVendido([]));               // 0

// unidadesVendidas
console.log("unidades completa:", unidadesVendidas(ventas));        // 21
console.log("unidades una:", unidadesVendidas([ventas[0]]));        // 2
console.log("unidades vacía:", unidadesVendidas([]));               // 0

// ventaMayor
console.log("mayor completa:", ventaMayor(ventas));                 // venta id 10
console.log("mayor una:", ventaMayor([ventas[0]]));                 // venta id 1
console.log("mayor vacía:", ventaMayor([]));                        // null

// ticketPromedio
console.log("ticket completa:", ticketPromedio(ventas));      // ≈ 89545.45
console.log("ticket una:", ticketPromedio([ventas[0]]));      // 84000
console.log("ticket vacía:", ticketPromedio([]));             // 0

// ventasPorCiudad
console.log("Medellín:", ventasPorCiudad(ventas, "Medellín"));         // 356000
console.log("Bogotá con espacios:", ventasPorCiudad(ventas, "  BOGOTÁ "));  // 276000
console.log("Ciudad que no existe:", ventasPorCiudad(ventas, "Barranquilla")); // 0
console.log("Lista vacía:", ventasPorCiudad([], "Cali"));              // 0