# Bitácora - Café Origen

## MiniReto 1 · Exploración de datos

### Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| id | número | Identificador único de cada venta (del 1 al 12) |
| fecha | texto | Día en que se hizo la venta, formato año-mes-día |
| cliente | texto | Código del cliente que compró (ej. "C01") |
| producto | texto | Nombre del producto vendido |
| ciudad | texto | Ciudad donde se hizo la venta |
| cantidad | número | Unidades vendidas en esa venta |
| precio | número | Precio de UNA unidad, en pesos colombianos |

Nota: el valor total de una venta no está guardado; se calcula como `cantidad × precio`.

### Casos borde detectados

| # | Problema | Dónde | Decisión |
|---|---|---|---|
| 1 | Ciudad escrita en minúscula: "medellín" | Venta id 5 | Al comparar ciudades, normalizar con `trim()` y `toLowerCase()` para que cuente como Medellín. No modifico los datos originales. |
| 2 | Venta con cantidad 0 | Venta id 8 | La trato como venta anulada: no suma dinero ni unidades y no cuenta como venta válida en el ticket promedio. |
| 3 | Clientes que se repiten (C01 compra 3 veces; C02 y C03, 2 veces) | Ventas 1, 4, 11 / 2, 7 / 3, 9 | No es un error: un cliente puede comprar varias veces. Para contar ventas uso el `id`, no el cliente. |
| 4 | Posibles espacios sobrantes en ciudades (ej. "Bogotá ") | Revisar en Moodle | Mismo tratamiento que el caso 1: `trim()` antes de comparar o agrupar. |


## MiniReto 2 · Indicadores con ciclos

### Pseudocódigo

**valorVenta(venta)**
    devolver venta.cantidad × venta.precio

**totalVendido(ventas)**
    total ← 0
    para cada venta en ventas:
        total ← total + valorVenta(venta)
    devolver total

**unidadesVendidas(ventas)**
    unidades ← 0
    para cada venta en ventas:
        unidades ← unidades + venta.cantidad
    devolver unidades

**ventaMayor(ventas)**
    si ventas está vacía: devolver null
    mayor ← ventas[0]
    para cada venta en ventas:
        si valorVenta(venta) > valorVenta(mayor):
            mayor ← venta
    devolver mayor

**ticketPromedio(ventas)**
    total ← 0
    validas ← 0
    para cada venta en ventas:
        si venta.cantidad > 0:
            total ← total + valorVenta(venta)
            validas ← validas + 1
    si validas = 0: devolver 0
    devolver total ÷ validas

**ventasPorCiudad(ventas, ciudad)**
    total ← 0
    para cada venta en ventas:
        si normalizar(venta.ciudad) = normalizar(ciudad):
            total ← total + valorVenta(venta)
    devolver total
    (normalizar = quitar espacios con trim() y pasar a minúscula con toLowerCase())

### Casos borde: qué devuelve cada función con la lista vacía

| Función | Lista vacía | Por qué |
|---|---|---|
| totalVendido | 0 | El ciclo no da vueltas y total queda en 0 |
| unidadesVendidas | 0 | Igual que totalVendido |
| ventaMayor | null | No hay ninguna venta que devolver |
| ticketPromedio | 0 | Se protege la división: 0 ÷ 0 daría NaN |
| ventasPorCiudad | 0 | No hay ventas que sumar |

### Resultados con la muestra completa

| Función | Resultado |
|---|---|
| totalVendido | 985.000 |
| unidadesVendidas | 21 |
| ventaMayor | venta id 10 (Pereira, 168.000) |
| ticketPromedio | 89.545,45 (985.000 ÷ 11 ventas válidas) |
| ventasPorCiudad("Medellín") | 356.000 (incluye la venta 5, escrita "medellín") |

### Traza 1 · ventasPorCiudad(ventas, "Medellín")

| id | ciudad | ¿coincide? | valor | total |
|---|---|---|---|---|
| inicio | | | | 0 |
|
## MiniReto 5 · ¿Cuánto cuesta cada reporte?

### Predicción (antes de medir)
Si n se multiplica por 10, el número de operaciones se multiplica por:

| Función | Predicción | Por qué lo creo |
|---|---|---|
| totalVendidoContado | ×10 | Tiene un solo ciclo que visita cada venta una vez: con 10 veces más ventas, da 10 veces más vueltas |
| ventaMayorContado | ×10 | Un solo ciclo que visita y compara cada venta una vez |
| totalPorCiudadContado | ×10 | Un solo ciclo; lo que hace dentro (normalizar y sumar en el objeto) es trabajo fijo por cada venta |
| primeraVenta | ×1 (no cambia) | No tiene ciclo: va directo a la posición 0, haya las ventas que haya |

Clasificación esperada: las tres primeras son O(n) (lineales) y primeraVenta es O(1) (constante).

### Resultados (node src/medir.js)
Se cuenta 1 operación por cada venta visitada.

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---|---|---|---|---|
| 100 | 100 | 100 | 100 | 1 |
| 1.000 | 1.000 | 1.000 | 1.000 | 1 |
| 10.000 | 10.000 | 10.000 | 10.000 | 1 |
| 100.000 | 100.000 | 100.000 | 100.000 | 1 |

### Predicción vs. resultado
| Función | Predicción | Resultado | ¿Acerté? |
|---|---|---|---|
| totalVendido | ×10 | ×10 (100 → 1.000 → 10.000 → 100.000) | Sí |
| ventaMayor | ×10 | ×10 | Sí |
| totalPorCiudad | ×10 | ×10 | Sí |
| primeraVenta | ×1 | siempre 1 | Sí |

### Clasificación Big O
| Función | Big O | Justificación con el código | Justificación con los números |
|---|---|---|---|
| totalVendido | O(n) | Un solo for...of que visita cada venta una vez | Las operaciones crecen igual que n |
| ventaMayor | O(n) | Un solo for...of; dentro, una comparación fija por venta | Las operaciones crecen igual que n |
| totalPorCiudad | O(n) | Un solo for...of; normalizar y sumar en el objeto es trabajo fijo por venta | Las operaciones crecen igual que n |
| primeraVenta | O(1) | No tiene ciclo: accede directo a ventas[0] | Siempre 1 operación, sin importar n |