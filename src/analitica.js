// =================== Utilidades ===================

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

// =================== Día 2 · MiniReto 5 · funciones instrumentadas ===================

// Igual que totalVendido, pero cuenta cada venta visitada
function totalVendidoContado(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones = contador.operaciones + 1;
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

// =================== Día 2 · MiniReto 6 ===================

// Clientes que compraron más de una vez (versión del compañero).
// Compara cada venta con todas las siguientes: O(n²).
function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente &&
          !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

// =================== Día 2 · MiniReto 7 ===================

// Versión encadenada: legible, pero recorre varias veces y crea arreglos intermedios
function totalCiudadCadena(ventas, ciudad) {
  const buscada = normalizar(ciudad);
  return ventas
    .map((venta) => ({ ciudad: normalizar(venta.ciudad), venta: venta })) // recorrido 1 → arreglo nuevo
    .filter((item) => item.ciudad === buscada)                            // recorrido 2 → arreglo nuevo
    .map((item) => valorVenta(item.venta))                                // recorrido 3 → arreglo nuevo
    .reduce((acumulado, valor) => acumulado + valor, 0);                  // recorrido 4 → un número
}

// Versión de una sola pasada: un recorrido y ningún arreglo intermedio
function totalCiudadUnaPasada(ventas, ciudad) {
  const buscada = normalizar(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizar(venta.ciudad) === buscada) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

// =================== Día 3 · MiniReto 9 ===================

// Clientes recurrentes con dos Set: uno con los ya vistos y otro con los que repiten.
// Un solo recorrido; has/add de un Set cuestan O(1) en promedio → O(n).
function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }
  return [...recurrentes]; // el Set se convierte en arreglo
}

// Map { cliente → número de compras }. Un recorrido → O(n)
function comprasPorCliente(ventas) {
  const compras = new Map();
  for (const venta of ventas) {
    if (compras.has(venta.cliente)) {
      compras.set(venta.cliente, compras.get(venta.cliente) + 1);
    } else {
      compras.set(venta.cliente, 1);
    }
  }
  return compras;
}

// Recurrentes a partir del Map: los clientes con 2 o más compras → O(n)
function clientesRecurrentesMap(ventas) {
  const compras = comprasPorCliente(ventas);
  const recurrentes = [];
  for (const par of compras) {
    // par = [cliente, cantidadDeCompras]
    if (par[1] >= 2) {
      recurrentes.push(par[0]);
    }
  }
  return recurrentes;
}

// =================== Día 3 · MiniReto 10 ===================

// Fuerza bruta: prueba todos los pares de productos → O(n²)
function comboRegaloBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

// Optimizada: un Map { precio → producto } con los precios ya vistos.
// Para cada producto pregunta si ya apareció su complemento (valor − precio) → O(n)
function comboRegalo(catalogo, valor) {
  const vistos = new Map();
  for (const producto of catalogo) {
    const complemento = valor - producto.precio;
    if (vistos.has(complemento)) {
      return [vistos.get(complemento), producto];
    }
    vistos.set(producto.precio, producto);
  }
  return null;
}

// Producto que más veces aparece en las ventas de cada ciudad (conteo de frecuencias).
// No cuenta ventas anuladas (cantidad 0).
// Desempate: gana el que llegó primero a ese máximo (el que apareció antes en las ventas).
// Devuelve un objeto { ciudad: producto } → O(n)
function productoEstrellaPorCiudad(ventas) {
  // 1. Contar: Map ciudad → Map producto → apariciones
  const conteo = new Map();
  for (const venta of ventas) {
    if (venta.cantidad <= 0) {
      continue; // venta anulada: no cuenta
    }
    const ciudad = normalizar(venta.ciudad);
    if (!conteo.has(ciudad)) {
      conteo.set(ciudad, new Map());
    }
    const productos = conteo.get(ciudad);
    if (productos.has(venta.producto)) {
      productos.set(venta.producto, productos.get(venta.producto) + 1);
    } else {
      productos.set(venta.producto, 1);
    }
  }

  // 2. Elegir el más frecuente de cada ciudad
  const estrellas = {};
  for (const parCiudad of conteo) {
    const ciudad = parCiudad[0];
    const productos = parCiudad[1];
    let mejor = null;
    let mejorCantidad = 0;
    for (const parProducto of productos) {
      if (parProducto[1] > mejorCantidad) { // ">" estricto: en empate se queda el primero
        mejor = parProducto[0];
        mejorCantidad = parProducto[1];
      }
    }
    estrellas[ciudad] = mejor;
  }
  return estrellas;
}

// Primer cliente (en orden de las ventas) que compró una sola vez.
// Dos recorridos y un Map → O(n). Sin clientes únicos → null
function primerClienteUnico(ventas) {
  const compras = comprasPorCliente(ventas);   // recorrido 1: contar
  for (const venta of ventas) {                 // recorrido 2: buscar en orden
    if (compras.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }
  return null;
}

// =================== Día 3 · MiniReto 11 ===================

// Fuerza bruta: suma cada bloque de k días desde cero → O(n × k)
// Devuelve { total, inicio } (inicio = día del mes, empezando en 1). k inválido → null
function mejorSemanaBruta(dias, k) {
  if (k <= 0 || k > dias.length) {
    return null;
  }
  let mejorTotal = -Infinity;
  let mejorInicio = 0;
  for (let i = 0; i + k <= dias.length; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma = suma + dias[j];
    }
    if (suma > mejorTotal) {
      mejorTotal = suma;
      mejorInicio = i;
    }
  }
  return { total: mejorTotal, inicio: mejorInicio + 1 };
}

// Ventana deslizante: calcula la primera ventana y luego suma el día que entra
// y resta el que sale → O(n)
function mejorSemana(dias, k) {
  if (k <= 0 || k > dias.length) {
    return null;
  }
  // Primera ventana: días 0 a k−1
  let ventana = 0;
  for (let i = 0; i < k; i++) {
    ventana = ventana + dias[i];
  }
  let mejorTotal = ventana;
  let mejorInicio = 0;

  // Deslizar: entra dias[i], sale dias[i − k]
  for (let i = k; i < dias.length; i++) {
    ventana = ventana + dias[i] - dias[i - k];
    if (ventana > mejorTotal) {
      mejorTotal = ventana;
      mejorInicio = i - k + 1;
    }
  }
  return { total: mejorTotal, inicio: mejorInicio + 1 };
}

// Dos productos cuya suma sea la mayor posible SIN superar el presupuesto.
// Ordena una copia por precio (O(n log n)) y usa dos punteros (O(n)) → O(n log n).
// Sin solución → null
function parMasCercano(catalogo, presupuesto) {
  const ordenados = [...catalogo].sort((a, b) => a.precio - b.precio); // copia: no toca el catálogo
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejor = null;

  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;
    if (suma <= presupuesto) {
      // Cabe: ¿es la mejor hasta ahora?
      if (mejor === null || suma > mejor.total) {
        mejor = { productos: [ordenados[izquierda], ordenados[derecha]], total: suma };
      }
      izquierda = izquierda + 1; // probar con un producto más caro a la izquierda
    } else {
      derecha = derecha - 1;     // se pasó: probar con uno más barato a la derecha
    }
  }
  return mejor;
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
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  comboRegaloBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
};
