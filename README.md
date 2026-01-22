# Cola de Prioridad (Priority Queue) en JavaScript

Una implementación de una **cola de prioridad** donde los elementos se ordenan según su peso (prioridad). Los elementos con menor peso tienen mayor prioridad y se procesan primero.

## Características

- ✅ Inserción ordenada por peso
- ✅ Los elementos con menor peso tienen mayor prioridad
- ✅ Métodos básicos: `enqueue()`, `dequeue()`, `front()`, `isEmpty()`, `size()`, `print()`
- ✅ Manejo de casos especiales (cola vacía, elementos con mismo peso)

## Estructura de Elementos

Cada elemento debe tener la siguiente estructura:
```javascript
{ valor: 'cualquier_valor', peso: número }
```

## Uso

```javascript
const pq = new PriorityQueue();

// Agregar elementos
pq.enqueue({ valor: 'a', peso: 1 });
pq.enqueue({ valor: 'b', peso: 5 });
pq.enqueue({ valor: 'c', peso: 0 });

// La cola se ordena automáticamente: [c(0), a(1), b(5)]

// Obtener elemento con mayor prioridad
console.log(pq.front()); // { valor: 'c', peso: 0 }

// Remover elemento con mayor prioridad
console.log(pq.dequeue()); // { valor: 'c', peso: 0 }
```

## Complejidad

- **Inserción (enqueue)**: O(n) - busca la posición correcta
- **Eliminación (dequeue)**: O(1) - remueve el primer elemento
- **Espacio**: O(n) - almacena todos los elementos

## Ejecución

```bash
node reto-cola.js
```

## Algoritmo de Inserción

1. Si la cola está vacía, inserta directamente
2. Recorre la cola buscando la posición correcta
3. Compara el peso del nuevo elemento con los existentes
4. Inserta en la primera posición donde el peso sea menor
5. Si no encuentra posición, agrega al final

---

**Desarrollado para aprendizaje de estructuras de datos - Algoritmos: Colas**