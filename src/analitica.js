// =================== Utilidades ===================

const { ventas } = require("./datos");
const { generarVentas } = require("./generador");

// Deja un texto sin espacios a los lados y en minúscula
function normalizar(texto) {
    return texto.trim().toLowerCase();
}

// Valor de una venta: cantidad × precio
function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

// =================== MiniReto 2 · con ciclos ===================

// Suma el valor de todas las ventas (acumulador)
function totalVendido(ventas) {
    let total = 0;
    for (const venta of ventas) {
        total = total + valorVenta(venta);
    }
    return total;
}

// Suma las unidades de todas las ventas (acumulador)
function unidadesVendidas(ventas) {
    let unidades = 0;
    for (const venta of ventas) {
        unidades = unidades + venta.cantidad;
    }
    return unidades;
}

// Venta con mayor valor (máximo). Lista vacía → null
function ventaMayor(ventas) {
    if (ventas.length === 0) {
        return null;
    }
    let mayor = ventas[0];
    for (const venta of ventas) {
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }
    return mayor;
}

// Total ÷ ventas válidas (cantidad > 0). Sin válidas → 0
function ticketPromedio(ventas) {
    let total = 0;
    let validas = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total = total + valorVenta(venta);
            validas = validas + 1;
        }
    }
    if (validas === 0) {
        return 0;
    }
    return total / validas;
}

// Total vendido en una ciudad, ignorando mayúsculas y espacios
function ventasPorCiudad(ventas, ciudad) {
    let total = 0;
    for (const venta of ventas) {
        if (normalizar(venta.ciudad) === normalizar(ciudad)) {
            total = total + valorVenta(venta);
        }
    }
    return total;
}

// =================== MiniReto 3 · con métodos ===================

// reduce: junta toda la lista en un solo valor, empezando en 0
function totalVendidoM(ventas) {
    return ventas.reduce((acumulado, venta) => acumulado + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
    return ventas.reduce((acumulado, venta) => acumulado + venta.cantidad, 0);
}

// filter se queda con la ciudad y reduce suma sus valores
function ventasPorCiudadM(ventas, ciudad) {
    return ventas
        .filter((venta) => normalizar(venta.ciudad) === normalizar(ciudad))
        .reduce((acumulado, venta) => acumulado + valorVenta(venta), 0);
}

// Objeto { ciudad: total }. La clave se normaliza para no duplicar ciudades
function totalPorCiudad(ventas) {
    return ventas.reduce((grupos, venta) => {
        const ciudad = normalizar(venta.ciudad);
        if (grupos[ciudad] === undefined) {
            grupos[ciudad] = 0;
        }
        grupos[ciudad] = grupos[ciudad] + valorVenta(venta);
        return grupos;
    }, {});
}

// Objeto { producto: unidades }
function unidadesPorProducto(ventas) {
    return ventas.reduce((grupos, venta) => {
        const producto = venta.producto.trim();
        if (grupos[producto] === undefined) {
            grupos[producto] = 0;
        }
        grupos[producto] = grupos[producto] + venta.cantidad;
        return grupos;
    }, {});
}

// Objeto { producto: dinero generado } (lo usa el top)
function valorPorProducto(ventas) {
    return ventas.reduce((grupos, venta) => {
        const producto = venta.producto.trim();
        if (grupos[producto] === undefined) {
            grupos[producto] = 0;
        }
        grupos[producto] = grupos[producto] + valorVenta(venta);
        return grupos;
    }, {});
}

// Los k productos con más valor, de mayor a menor.
// Object.entries crea una lista NUEVA, así que sort no toca "ventas".
function topProductosPorValor(ventas, k) {
    return Object.entries(valorPorProducto(ventas))
        .sort((a, b) => b[1] - a[1])
        .slice(0, k)
        .map((par) => ({ producto: par[0], valor: par[1] }));
}

// =================== MiniReto 4 ===================

// Resumen de un día. Un día sin ventas devuelve ceros, no NaN
function ventasDelDia(ventas, fecha) {
    const delDia = ventas.filter((venta) => venta.fecha === fecha);
    return {
        fecha: fecha,
        cantidadVentas: delDia.length,
        total: totalVendido(delDia),
        unidades: unidadesVendidas(delDia),
        ticket: ticketPromedio(delDia),
    };
}

// =================== Día 2 · funciones instrumentadas ===================


function totalVendidoContado(ventas, contador) {

    let total = 0

    for (const venta of ventas) {

        contador.operaciones = contador.operaciones + 1

        total = total + valorVenta(venta);
    }

    return total;
}

// Igual que ventaMayor, pero cuenta cada venta visitada
function ventaMayorContado(ventas, contador) {
    if (ventas.length === 0) {
        return null;
    }

    let mayor = ventas[0];

    for (const venta of ventas) {
        contador.operaciones = contador.operaciones + 1;

        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
}

// Igual que totalPorCiudad, pero cuenta cada venta visitada
function totalPorCiudadContado(ventas, contador) {
    const grupos = {};

    for (const venta of ventas) {
        contador.operaciones = contador.operaciones + 1;
        const ciudad = normalizar(venta.ciudad);
        if (grupos[ciudad] === undefined) {
            grupos[ciudad] = 0;
        }
        grupos[ciudad] = grupos[ciudad] + valorVenta(venta);
    }
    return grupos;
}

// Devuelve la primera venta: siempre 1 operación (O(1))
function primeraVenta(ventas, contador) {
    contador.operaciones = contador.operaciones + 1;
    return ventas[0];
}


module.exports = {
    normalizar,
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalVendidoContado,
    ventaMayorContado,
    totalPorCiudadContado,
    primeraVenta,
};