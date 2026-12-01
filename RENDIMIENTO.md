# Informe de rendimiento · Motor de analítica Café Origen v1.0

Este documento describe cuánto trabajo (tiempo) y cuánta memoria (espacio) usa cada función del motor
cuando crece el número de ventas (n), con evidencia de mediciones.

> Los valores entre corchetes `[ ]` son mediciones de tiempo que dependen del computador:
> se llenan ejecutando los scripts indicados.

n = ventas · c = ciudades distintas · p = productos distintos · k = clientes (o tamaño de ventana, según la función)

## Tabla de complejidad

### Día 1 · Funciones de negocio
| Función | Qué hace | Tiempo | Espacio | Justificación | Medición con 10.000 ventas |
|---|---|---|---|---|---|
| valorVenta | Valor de una venta | O(1) | O(1) | Una multiplicación, sin ciclo | 1 operación |
| normalizar | Texto sin espacios y en minúscula | O(1)* | O(1)* | Trabaja con un solo texto corto | — |
| totalVendido | Suma del valor de todas las ventas | O(n) | O(1) | Un for...of que visita cada venta una vez | 10.000 operaciones |
| unidadesVendidas | Suma de cantidades | O(n) | O(1) | Un solo recorrido | ~10.000 operaciones |
| ventaMayor | Venta de mayor valor | O(n) | O(1) | Un recorrido con una comparación por venta | 10.000 operaciones |
| ticketPromedio | Total ÷ ventas válidas | O(n) | O(1) | Un recorrido; la división se hace una vez | ~10.000 operaciones |
| ventasPorCiudad | Total de una ciudad | O(n) | O(1) | Un recorrido con un if | ~10.000 operaciones |
| totalVendidoM / unidadesVendidasM | Igual, con reduce | O(n) | O(1) | reduce recorre una vez y acumula un número | ~10.000 operaciones |
| ventasPorCiudadM | Total de una ciudad con filter + reduce | O(n) | O(n) | filter crea un arreglo nuevo | ~20.000 operaciones |
| totalPorCiudad | Total de cada ciudad | O(n) | O(c) | Un recorrido; un objeto con una clave por ciudad | 10.000 operaciones |
| unidadesPorProducto | Unidades por producto | O(n) | O(p) | Un recorrido con reduce | ~10.000 operaciones |
| topProductosPorValor | Top k productos por valor | O(n + p log p) | O(p) | Un recorrido para agrupar y un sort de los p productos | ~10.000 + ordenar 5 productos |
| ventasDelDia | Resumen de un día | O(n) | O(n) | filter recorre todo y crea un arreglo | ~10.000 operaciones |

\* Respecto a n (número de ventas).

### Día 2 · Medición y diagnóstico
| Función | Qué hace | Tiempo | Espacio | Justificación | Medición con 10.000 ventas |
|---|---|---|---|---|---|
| generarVentas | Genera n ventas al azar | O(n) | O(n) | Un ciclo que crea n objetos | — |
| primeraVenta | Primera venta | O(1) | O(1) | Acceso directo a la posición 0 | 1 operación |
| clientesRecurrentes (original) | Clientes con más de una compra | O(n²) (peor caso O(n² × k)) | O(k) | Dos ciclos anidados + includes | 49.995.000 comparaciones; [ ] ms |
| totalCiudadCadena | Total de una ciudad (cadena de métodos) | O(n) | O(n) | 4 recorridos y 3 arreglos intermedios | ~40.000 operaciones |
| totalCiudadUnaPasada | Total de una ciudad (una pasada) | O(n) | O(1) | 1 recorrido, sin arreglos intermedios | ~10.000 operaciones |

### Día 3 · Optimizaciones y análisis nuevos
| Función | Qué hace | Tiempo | Espacio | Justificación | Medición |
|---|---|---|---|---|---|
| clientesRecurrentesSet | Recurrentes con dos Set | O(n) | O(k) | Un recorrido; has/add del Set son O(1) en promedio | 10.000 ventas: [ ] ms |
| comprasPorCliente | Map cliente → compras | O(n) | O(k) | Un recorrido; get/set del Map son O(1) | — |
| clientesRecurrentesMap | Recurrentes a partir del Map | O(n) | O(k) | Un recorrido para contar y otro sobre los k clientes | 10.000 ventas: [ ] ms |
| comboRegaloBruta | Par que suma el valor (todos los pares) | O(n²) | O(1) | Dos ciclos anidados | 8 productos: hasta 28 pares |
| comboRegalo | Par que suma el valor (complemento) | O(n) | O(n) | Un recorrido; buscar el complemento en el Map es O(1) | 8 productos: 1 recorrido |
| productoEstrellaPorCiudad | Producto más frecuente por ciudad | O(n) | O(c × p) | Conteo de frecuencias en un recorrido | ~10.000 operaciones |
| primerClienteUnico | Primer cliente con una sola compra | O(n) | O(k) | Dos recorridos separados (2n → O(n)) | ~20.000 operaciones |
| mejorSemanaBruta | Mejor bloque de k días (fuerza bruta) | O(n × k) | O(1) | Suma k días para cada inicio | 100.000 días: [ ] ms |
| mejorSemana | Mejor bloque de k días (ventana) | O(n) | O(1) | Cada día entra y sale de la ventana una vez | 100.000 días: [ ] ms |
| parMasCercano | Par más cercano al presupuesto | O(n log n) | O(n) | Ordenar O(n log n) + dos punteros O(n) | 8 productos |

## Comparación clientes recurrentes: antes y después (node src/recurrentes-optimizado.js)
| n | Original O(n²) | Set O(n) | Map O(n) |
|---|---|---|---|
| 1.000 | [ ] ms | [ ] ms | [ ] ms |
| 10.000 | [ ] ms | [ ] ms | [ ] ms |
| 100.000 | ≈ [ ] s (estimado) | [ ] ms | [ ] ms |

## Comparación del análisis completo v0.1 vs. v1.0 (node src/comparar-versiones.js)
v0.1 = el análisis con clientesRecurrentes original · v1.0 = el análisis con todas las versiones optimizadas.

| n | v0.1 | v1.0 | Mejora |
|---|---|---|---|
| 10.000 | [ ] ms | [ ] ms | ×[ ] |
| 100.000 | ≈ [ ] s (estimado) | [ ] ms | ×[ ] |

Reporte completo con 100.000 ventas (`node src/reporte.js 100000`): [ ] ms (requisito: menos de 5 segundos ✅).

## Proyección para 1.000.000 de ventas
| Función | Operaciones aprox. | Tiempo estimado |
|---|---|---|
| Funciones O(1) | 1 | Instantáneo |
| Funciones O(n) | 1.000.000 | Menos de un segundo |
| clientesRecurrentes original | 499.999.500.000 comparaciones | ≈ [ ] minutos (tiempo con 16.000 × 3.906,25) |
| clientesRecurrentesSet / Map | 1.000.000 | ≈ [tiempo con 100.000] × 10 ≈ [ ] ms |

## Riesgos (de mayor a menor)
Criterio: cuánto crece el trabajo o la memoria cuando crecen los datos.

1. **clientesRecurrentes original** · O(n²): ya **reemplazada** en el reporte v1.0 por la versión con Set.
2. **comboRegaloBruta** · O(n²): no se usa en el reporte; solo como referencia.
3. **Funciones con memoria O(n)** (ventasDelDia, ventasPorCiudadM, totalCiudadCadena, comboRegalo, parMasCercano): crean estructuras que crecen con los datos.
4. **parMasCercano y topProductosPorValor** · O(n log n) por el ordenamiento: crecen un poco más que lo lineal, pero solo ordenan productos, que son pocos.
5. **Funciones O(n) con memoria O(1)**: crecen en proporción a los datos y sin memoria extra.
6. **Funciones O(1)**: no cambian con los datos.

## Plan de optimización (implementado en el Día 3)
- **Trabajo repetido:** clientesRecurrentes volvía a buscar el mismo cliente para cada venta, y includes
  recorría otra vez la lista de recurrentes.
- **Información guardada:** los clientes ya vistos (Set) o cuántas compras tiene cada cliente (Map).
- **Resultado:** de O(n²) a O(n). Con 100.000 ventas pasa de varios minutos a milisegundos.
- **Costo:** memoria adicional O(k) para guardar los clientes.

## Revisión de un compañero
Revisor: [nombre] · Observación: [ ] · Respuesta: [ ]
