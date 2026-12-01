# Bitácora · Café Origen

> Los valores entre corchetes `[ ]` son mediciones de tiempo: cámbialos por los que te dé TU computador.

---

# DÍA 1 · Resolución de problemas con arreglos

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
| 1 | Ciudad escrita en minúscula: "medellín" | Venta id 5 | Al comparar ciudades, normalizar con `trim()` y `toLowerCase()`. No modifico los datos originales. |
| 2 | Venta con cantidad 0 | Venta id 8 | La trato como venta anulada: no suma dinero ni unidades y no cuenta como venta válida en el ticket promedio. |
| 3 | Clientes que se repiten (C01 compra 3 veces; C02 y C03, 2 veces) | Ventas 1, 4, 11 / 2, 7 / 3, 9 | No es un error: un cliente puede comprar varias veces. Para contar ventas uso el `id`, no el cliente. |
| 4 | Posibles espacios sobrantes en ciudades (ej. "Bogotá ") | — | Mismo tratamiento que el caso 1: `trim()` antes de comparar o agrupar. |

---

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

### Resultados con la muestra completa (node src/pruebas.js)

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
| 1 | Medellín | sí | 84.000 | 84.000 |
| 2 | Bogotá | no | | 84.000 |
| 3 | Cali | no | | 84.000 |
| 4 | Medellín | sí | 42.000 | 126.000 |
| 5 | medellín | sí (normalizada) | 135.000 | 261.000 |
| 6 | Bogotá | no | | 261.000 |
| 7 | Bogotá | no | | 261.000 |
| 8 | Cali | no | | 261.000 |
| 9 | Cali | no | | 261.000 |
| 10 | Pereira | no | | 261.000 |
| 11 | Medellín | sí | 95.000 | 356.000 |
| 12 | Bogotá | no | | **356.000** ✅ coincide con el programa |

### Traza 2 · ticketPromedio(ventas)

| id | cantidad | ¿válida? | total | validas |
|---|---|---|---|---|
| inicio | | | 0 | 0 |
| 1 | 2 | sí | 84.000 | 1 |
| 2 | 1 | sí | 110.000 | 2 |
| 3 | 1 | sí | 205.000 | 3 |
| 4 | 1 | sí | 247.000 | 4 |
| 5 | 3 | sí | 382.000 | 5 |
| 6 | 2 | sí | 434.000 | 6 |
| 7 | 1 | sí | 554.000 | 7 |
| 8 | 0 | **no** | 554.000 | 7 |
| 9 | 2 | sí | 644.000 | 8 |
| 10 | 4 | sí | 812.000 | 9 |
| 11 | 1 | sí | 907.000 | 10 |
| 12 | 3 | sí | 985.000 | 11 |

Resultado: 985.000 ÷ 11 = **89.545,45** ✅ coincide con el programa

---

## MiniReto 3 · Del ciclo al método

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| totalVendidoM | ventas | nada | cada venta → su valor | suma de valores (reduce, inicia en 0) | no agrupa |
| unidadesVendidasM | ventas | nada | cada venta → su cantidad | suma de cantidades | no agrupa |
| ventasPorCiudadM | ventas | ciudad normalizada = buscada (filter) | cada venta → su valor | suma de valores | no agrupa |
| totalPorCiudad | ventas | nada | ciudad → normalizada | valor por ciudad | objeto con clave = ciudad normalizada |
| unidadesPorProducto | ventas | nada | producto → sin espacios | unidades por producto | objeto con clave = producto |
| topProductosPorValor | ventas | nada | objeto → lista de pares (Object.entries) | valor por producto | ordena de mayor a menor (sort) y toma k (slice) |

Resultado de verificar.js: todos los pares ciclo/método dan "OK".
El arreglo ventas conserva su orden porque sort se aplica a la lista nueva que crea Object.entries.

---

## MiniReto 4 · Registro de depuración

### Error 1 · "Bogotá aparecía dos veces"
- **Síntoma:** en ventas por ciudad salían dos grupos de Bogotá.
- **Entrada que lo produce:** ventas con "Bogotá" y "Bogotá " (con espacio al final).
- **Hipótesis:** la ciudad se usa como clave sin normalizar.
- **Prueba:** agrupar [{ciudad:"Bogotá"}, {ciudad:"Bogotá "}] sin normalizar da 2 claves distintas.
- **Causa:** para JavaScript, "Bogotá" y "Bogotá " son textos diferentes.
- **Corrección:** totalPorCiudad usa normalizar() (trim + toLowerCase) en la clave. Ahora devuelve exactamente 4 ciudades (verificar.js → OK).

### Error 2 · "El ticket promedio daba NaN en un día sin ventas"
- **Síntoma:** al filtrar un día sin ventas, el ticket mostraba NaN.
- **Entrada que lo produce:** ventasDelDia(ventas, "2026-09-10").
- **Hipótesis:** se divide entre 0.
- **Prueba:** sin ventas válidas, la operación es 0 / 0, que en JavaScript da NaN.
- **Causa:** la división no estaba protegida.
- **Corrección:** ticketPromedio devuelve 0 si validas === 0. El reporte del día sin ventas muestra $0 y el mensaje "Sin ventas registradas este día".

---

# DÍA 2 · Análisis de algoritmos – Big O

## MiniReto 5 · ¿Cuánto cuesta cada reporte?

### Generador (src/generador.js)
generarVentas(n) devuelve n ventas con la estructura del Día 1: producto y precio de una lista fija,
ciudad al azar, cantidad entre 1 y 5, día entre 1 y 30, y cliente entre C1 y C(n/3) (mínimo 1 cliente).

### Predicción (antes de medir)
Si n se multiplica por 10, el número de operaciones se multiplica por:

| Función | Predicción | Por qué lo creo |
|---|---|---|
| totalVendidoContado | ×10 | Un solo ciclo que visita cada venta una vez |
| ventaMayorContado | ×10 | Un solo ciclo que visita y compara cada venta una vez |
| totalPorCiudadContado | ×10 | Un solo ciclo; normalizar y sumar en el objeto es trabajo fijo por venta |
| primeraVenta | ×1 (no cambia) | No tiene ciclo: va directo a la posición 0 |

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
| totalVendido | ×10 | ×10 | Sí |
| ventaMayor | ×10 | ×10 | Sí |
| totalPorCiudad | ×10 | ×10 | Sí |
| primeraVenta | ×1 | siempre 1 | Sí |

### Clasificación Big O
| Función | Big O | Justificación con el código | Justificación con los números |
|---|---|---|---|
| totalVendido | O(n) | Un solo for...of que visita cada venta una vez | Las operaciones crecen igual que n |
| ventaMayor | O(n) | Un solo for...of; dentro, una comparación fija por venta | Las operaciones crecen igual que n |
| totalPorCiudad | O(n) | Un solo for...of; normalizar y sumar es trabajo fijo por venta | Las operaciones crecen igual que n |
| primeraVenta | O(1) | No tiene ciclo: accede directo a ventas[0] | Siempre 1 operación |

---

## MiniReto 6 · El reporte que se volvió lento

### Verificación con los datos del Día 1
clientesRecurrentes(ventas) → ["C01", "C02", "C03"] ✅

### Traza con 5 ventas (las 5 primeras del Día 1)
Clientes: [C01, C02, C03, C01, C04]

| i | j | ¿mismo cliente? | recurrentes |
|---|---|---|---|
| 0 (C01) | 1 (C02) | no | [] |
| 0 (C01) | 2 (C03) | no | [] |
| 0 (C01) | 3 (C01) | **sí** | [C01] |
| 0 (C01) | 4 (C04) | no | [C01] |
| 1 (C02) | 2 (C03) | no | [C01] |
| 1 (C02) | 3 (C01) | no | [C01] |
| 1 (C02) | 4 (C04) | no | [C01] |
| 2 (C03) | 3 (C01) | no | [C01] |
| 2 (C03) | 4 (C04) | no | [C01] |
| 3 (C01) | 4 (C04) | no | [C01] |

Total: 10 comparaciones = 4 + 3 + 2 + 1.
Generalización: con n ventas hace n × (n − 1) / 2 comparaciones → crece con n² → **O(n²)**.

### Tiempos medidos (node src/medir-recurrentes.js)
| n | Comparaciones | Tiempo | ¿Cuántas veces más que el anterior? |
|---|---|---|---|
| 1.000 | 499.500 | [ ] ms | — |
| 2.000 | 1.999.000 | [ ] ms | ×[ ] |
| 4.000 | 7.998.000 | [ ] ms | ×[ ] |
| 8.000 | 31.996.000 | [ ] ms | ×[ ] |
| 16.000 | 127.992.000 | [ ] ms | ×[ ] |

### Análisis
Cuando n se duplica, el tiempo se multiplica aproximadamente por 4 (2² = 4): eso confirma que la función
es O(n²). Los primeros tamaños pueden no dar ×4 exacto porque son tiempos muy pequeños; los últimos sí.

### Estimación (a partir de mi medición con 16.000)
Regla: tiempo(n₂) = tiempo(n₁) × (n₂ / n₁)²
- 100.000 ventas: [tiempo 16.000] × 39,06 ≈ [ ] segundos
- 1.000.000 ventas: [tiempo 16.000] × 3.906,25 ≈ [ ] segundos ≈ [ ] minutos

### Costo oculto: recurrentes.includes
includes también recorre un arreglo. Solo se ejecuta cuando dos ventas tienen el mismo cliente (por el &&),
pero entonces su costo depende de cuántos clientes recurrentes ya hay (k). En el peor caso la función hace
O(n²) comparaciones y en muchas de ellas además un recorrido O(k): el costo total puede llegar a O(n² × k).

### Conclusión para la gerente
El reporte de clientes recurrentes compara cada venta con todas las demás, una por una. Con pocas ventas no
se nota, pero cada vez que el historial se duplica, el reporte tarda cuatro veces más. Con un millón de ventas
calculamos que tardaría unos [ ] minutos, por eso "se queda pensando". No es un problema del computador:
es la forma en que está hecho el cálculo, y tiene solución.

---

## MiniReto 7 · Tiempo, memoria y cadenas de métodos

### Comprobación con 10.000 ventas (node src/comparar-ciudad.js)
totalCiudadCadena y totalCiudadUnaPasada dan el mismo valor → OK ✅

### Recorridos y arreglos intermedios
| Versión | Recorridos completos | Arreglos nuevos | Tiempo | Espacio |
|---|---|---|---|---|
| totalCiudadCadena | 4 (map, filter, map, reduce) | 3 | O(n) | O(n) |
| totalCiudadUnaPasada | 1 (for...of) | 0 | O(n) | O(1) |

### ¿Por qué las dos son O(n) en tiempo?
La cadena recorre el arreglo hasta 4 veces: unas 4n operaciones, O(4n). En Big O se eliminan las constantes
porque lo que importa es CÓMO CRECE el trabajo: si n se multiplica por 10, 4n también. Por eso O(4n) = O(n).
La diferencia real es de memoria: la cadena crea arreglos tan grandes como la lista (O(n)); la de una pasada
solo usa una variable (O(1)).

### Complejidad espacial de todas las funciones del motor
| Función | Espacio | Por qué |
|---|---|---|
| valorVenta, normalizar | O(1) | Trabajan con una sola venta o un solo texto |
| totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad | O(1) | Solo unas pocas variables |
| totalVendidoM, unidadesVendidasM | O(1) | reduce acumula un número; no crea arreglos |
| ventasPorCiudadM | O(n) | filter crea un arreglo nuevo |
| totalPorCiudad | O(c) → O(n) en el peor caso | Una clave por ciudad distinta |
| unidadesPorProducto | O(p) → O(n) en el peor caso | Una clave por producto distinto |
| topProductosPorValor | O(p) → O(n) en el peor caso | El objeto por producto más la lista de pares que se ordena |
| ventasDelDia | O(n) | filter crea un arreglo con las ventas del día |
| clientesRecurrentes | O(k) → O(n) en el peor caso | El arreglo recurrentes crece con los clientes que repiten |
| generarVentas | O(n) | Crea un arreglo de n ventas |
| primeraVenta | O(1) | Solo devuelve una referencia |
| totalCiudadCadena | O(n) | 3 arreglos intermedios |
| totalCiudadUnaPasada | O(1) | Solo la variable total |

### Decisión: ¿qué versión de totalCiudad dejo en el motor?
Dejo **totalCiudadUnaPasada**. La cadena se lee muy bien, pero el marketplace correrá en un servidor con
memoria limitada, y con un millón de ventas crearía tres arreglos intermedios grandes en cada llamada.
La versión de una pasada da el mismo resultado, con el mismo O(n) en tiempo y O(1) en memoria, y sigue
siendo fácil de leer.

---

## MiniReto 8 · Informe de rendimiento
- Creé RENDIMIENTO.md con todas las funciones del motor, su tiempo, su espacio y la evidencia.
- La función de mayor riesgo es clientesRecurrentes (O(n²)); el plan es contar compras por cliente
  para hacerlo en una sola pasada (O(n)).

### Revisión de un compañero
- Revisor: [nombre]
- Observación: [ ]
- Mi respuesta: [ ]

---

# DÍA 3 · Estrategias de resolución

## MiniReto 9 · Clientes recurrentes en tiempo lineal

### Método de resolución
1. **Entender.** Entrada: arreglo de ventas. Salida: lista de clientes que aparecen en 2 o más ventas,
   sin repetir. Restricción: el marketplace exige menos de 1 segundo con 100.000 ventas.
2. **Ejemplos y casos borde.** Datos del Día 1 → [C01, C02, C03]. Lista vacía → []. Un cliente que compra
   3 veces aparece una sola vez en la respuesta. Sin clientes repetidos → [].
3. **Fuerza bruta.** Comparar cada venta con todas las siguientes (la versión original): O(n²).
4. **Idea de optimización.** El trabajo repetido es volver a buscar el mismo cliente una y otra vez.
   Si voy guardando los clientes que ya vi en una estructura con búsqueda O(1) (Set o Map), cada venta
   solo necesita una pregunta: "¿ya vi a este cliente?".
5. **Implementar.** clientesRecurrentesSet (dos Set: vistos y recurrentes) y clientesRecurrentesMap
   (comprasPorCliente cuenta las compras de cada cliente; luego se toman los que tienen 2 o más).
6. **Probar.** Las tres versiones dan los mismos clientes (comparados ordenados) con los datos del Día 1
   y con 5.000 ventas generadas (node src/recurrentes-optimizado.js → OK, OK).

### Tiempos (node src/recurrentes-optimizado.js)
| n | Original O(n²) | Set O(n) | Map O(n) |
|---|---|---|---|
| 1.000 | [ ] ms | [ ] ms | [ ] ms |
| 10.000 | [ ] ms | [ ] ms | [ ] ms |
| 100.000 | no se ejecuta (estimado en el MiniReto 6: [ ] s) | [ ] ms | [ ] ms |

La original se multiplica por ~100 cuando n se multiplica por 10 (cuadrático); las nuevas, por ~10 (lineal).
Con 100.000 ventas, Set y Map tardan mucho menos de 1 segundo ✅.

### Intercambio tiempo ↔ memoria
Ganamos tiempo (de O(n²) a O(n)) a cambio de memoria: los Set y el Map guardan un dato por cada cliente
distinto, así que usan memoria adicional O(n) en el peor caso. Es un buen intercambio: la memoria crece en
proporción a los clientes, mientras que el tiempo dejó de crecer al cuadrado.

---

## MiniReto 10 · Combos de regalo y frecuencias

### comboRegalo
- **Fuerza bruta (comboRegaloBruta):** prueba todos los pares → O(n²).
- **Optimizada (comboRegalo):** un Map { precio → producto } con los precios ya vistos. Para cada producto
  pregunto si ya apareció su complemento (valor − precio). Un solo recorrido → O(n) en tiempo, O(n) en memoria.

Pruebas (node src/probar-combos.js):
| Valor | Resultado |
|---|---|
| 87.000 | Origen Huila 500 g (42.000) + Origen Sierra 500 g (45.000) ✅ |
| 61.000 | Origen Nariño 250 g (26.000) + Taza de cerámica (35.000) |
| 50.000 | null (no existe combinación) |
| catálogo vacío | null |

### Traza de comboRegalo(catalogo, 87000)
| Producto | Precio | Complemento (87.000 − precio) | ¿Está en el Map? | Map después |
|---|---|---|---|---|
| Origen Nariño 250 g | 26.000 | 61.000 | no | {26.000} |
| Origen Huila 500 g | 42.000 | 45.000 | no | {26.000, 42.000} |
| Origen Sierra 500 g | 45.000 | 42.000 | **sí** → devuelvo [Huila 500 g, Sierra 500 g] | — |

### productoEstrellaPorCiudad
Conteo de frecuencias con un Map por ciudad (ciudad normalizada → producto → apariciones).
No cuento las ventas anuladas (cantidad 0).
**Regla de desempate:** si dos productos empatan, gana el que llegó primero a ese máximo, es decir,
el que apareció antes en las ventas (se compara con ">" estricto).
Con los datos del Día 1: medellín → Origen Huila 500 g, bogotá → Origen Nariño 250 g,
cali → Prensa francesa (empate 1-1 con Origen Sierra 500 g; gana Prensa porque apareció antes),
pereira → Origen Huila 500 g.

### primerClienteUnico
Dos recorridos y un Map: el primero cuenta las compras de cada cliente; el segundo recorre las ventas en
orden y devuelve el primer cliente con exactamente 1 compra. Con los datos del Día 1 → **C04** ✅.
Lista vacía → null.

### Complejidad
| Función | Tiempo | Espacio | Por qué |
|---|---|---|---|
| comboRegaloBruta | O(n²) | O(1) | Dos ciclos anidados |
| comboRegalo | O(n) | O(n) | Un recorrido; buscar en el Map es O(1) |
| productoEstrellaPorCiudad | O(n) | O(c × p) | Un recorrido para contar y otro (pequeño) por ciudades y productos |
| primerClienteUnico | O(n) | O(k) | Dos recorridos separados (2n → O(n)) y un Map de clientes |

---

## MiniReto 11 · La mejor racha y el presupuesto exacto

### mejorSemana (ventana deslizante, k = 7)
- **Fuerza bruta (mejorSemanaBruta):** suma cada bloque de 7 días desde cero → O(n × k).
- **Ventana deslizante (mejorSemana):** calcula la primera ventana y luego suma el día que entra y resta el
  que sale → O(n). Casos borde: k mayor que los días o k ≤ 0 → null.

Primeras tres posiciones de la ventana (miles de pesos):
```
Días 1-7: [320 410 280 390 510 620 700] 300 290 ...           → 3.230
Días 2-8:  320 [410 280 390 510 620 700 300] 290 ...          → 3.230 + 300 − 320 = 3.210
Días 3-9:  320 410 [280 390 510 620 700 300 290] ...          → 3.210 + 290 − 410 = 3.090
```

**Mejor semana de septiembre: del día 24 al 30, total 3.670 (miles) = $3.670.000.**
Las dos versiones coinciden con los datos de septiembre y con 100.000 días al azar (node src/probar-rachas.js → OK, OK).

Tiempos con 100.000 días: fuerza bruta [ ] ms · ventana [ ] ms.
(Con k = 7 la diferencia es pequeña porque k es fijo; si k creciera, la fuerza bruta crecería con n × k.)

### parMasCercano (dos punteros)
Ordeno una copia del catálogo por precio y pongo un puntero en cada extremo. Si la suma cabe en el
presupuesto, la guardo si es la mejor y muevo el izquierdo (busco una suma mayor); si se pasa, muevo el
derecho (busco una suma menor).

| Presupuesto | Resultado |
|---|---|
| 100.000 | Filtros de papel x100 + Origen Huila 1 kg = 97.000 |
| 140.000 | Origen Sierra 500 g + Prensa francesa = 140.000 |
| 40.000 | null (los dos más baratos suman 44.000) |

### Traza de los punteros para 100.000
Precios ordenados: 18 · 26 · 35 · 42 · 45 · 79 · 95 · 120 (miles)

| izquierda | derecha | suma | ¿cabe? | Mejor | Qué puntero se mueve y por qué |
|---|---|---|---|---|---|
| 18 | 120 | 138 | no | — | derecha ← (se pasó: necesito uno más barato) |
| 18 | 95 | 113 | no | — | derecha ← |
| 18 | 79 | 97 | sí | 97 | izquierda → (cabe: busco una suma mayor) |
| 26 | 79 | 105 | no | 97 | derecha ← |
| 26 | 45 | 71 | sí | 97 | izquierda → (71 < 97, no mejora) |
| 35 | 45 | 80 | sí | 97 | izquierda → |
| 42 | 45 | 87 | sí | 97 | izquierda → los punteros se cruzan: fin |

Resultado: Filtros de papel x100 + Origen Huila 1 kg = 97.000 ✅

### Complejidad
| Función | Tiempo | Espacio | Por qué |
|---|---|---|---|
| mejorSemanaBruta | O(n × k) | O(1) | Para cada inicio suma k días |
| mejorSemana | O(n) | O(1) | Cada día entra y sale de la ventana una sola vez |
| parMasCercano | O(n log n) | O(n) | Ordenar cuesta O(n log n); los punteros, O(n). Se queda el mayor: O(n log n). La copia ordenada usa O(n) |

---

## MiniReto 12 · Analítica v1.0: lanzamiento
- reporte.js usa las versiones optimizadas y agrega 5 secciones: clientes recurrentes, producto estrella
  por ciudad, combo de regalo, cliente para cupón y mejor semana.
- `node src/reporte.js` usa los datos del Día 1; `node src/reporte.js 100000` usa ventas generadas.
- Comparación de tiempos v0.1 vs. v1.0 en RENDIMIENTO.md (node src/comparar-versiones.js).
- Ninguna función del reporte final es O(n²).

### Resumen de la semana
| MiniReto | Qué construí | Estrategia aplicada |
|---|---|---|
| 1 | Datos en un arreglo de objetos y exploración | Detectar casos borde antes de programar |
| 2 | Indicadores con ciclos | Patrones acumulador, contador y máximo |
| 3 | Versiones con map/filter/reduce, agrupaciones y ranking | Objetos como diccionario; sort sobre una copia |
| 4 | Reporte v0.1 y depuración | Depuración sistemática: síntoma, hipótesis, prueba, causa, corrección |
| 5 | Generador y contador de operaciones | Medir antes de opinar: Big O con evidencia |
| 6 | Diagnóstico de clientesRecurrentes | Análisis de peor caso y estimación a partir de mediciones |
| 7 | Cadena vs. una pasada | Comparar tiempo y memoria; simplificar O(4n) a O(n) |
| 8 | RENDIMIENTO.md v0.2 | Priorizar por riesgo y planear la optimización |
| 9 | Recurrentes con Set y Map | Tabla de búsqueda O(1) en lugar de ciclos anidados |
| 10 | Combo de regalo, producto estrella, cliente único | Búsqueda del complemento y conteo de frecuencias |
| 11 | Mejor semana y par más cercano | Ventana deslizante y dos punteros |
| 12 | Reporte v1.0, README y comparación final | Integrar, medir y documentar |
