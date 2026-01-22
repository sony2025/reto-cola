// RETO:
//Implementa una Cola de Prioridad en JavaScript 
// en donde ingreses un elemento que adicionalmente 
// tenga un "peso"(un valor especial) que se inserta 
// de acuerdo al orden del peso.
//Por ejemplo, cada elemento que insertamos tiene esta
// estructura: { valor: 'a', peso: 1 } y al 
// insertar { valor: 'b', peso: 5 } y
// { valor: 'c', peso: 0 }, esperamos que los elementos 
// se reordenen de acuerdo al peso.

class PriorityQueue { 
    constructor() {
        this.items = [];
    }

    enqueue(element) {
        if (this.isEmpty()) {
            this.items.push(element);
        } else {
            let added = false;
            for (let i = 0; i < this.items.length; i++) {
                if (element.peso < this.items[i].peso) {
                    this.items.splice(i, 0, element);
                    added = true;
                    break;
                }
            }
            if (!added) {
                this.items.push(element);
            }
        }
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }
        return this.items.shift();
    }

    front() {
        if (this.isEmpty()) {
            return null;
        }
        return this.items[0];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }

    print() {
        console.log(this.items);
    }
}

// Ejemplos y pruebas para verificar que funciona correctamente
console.log("=== PRUEBAS DE LA COLA DE PRIORIDAD ===\n");

// Crear una nueva cola de prioridad
const pq = new PriorityQueue();

console.log("1. Cola vacía:");
console.log("¿Está vacía?", pq.isEmpty()); // true
console.log("Tamaño:", pq.size()); // 0
console.log("Frente:", pq.front()); // null
console.log("Dequeue:", pq.dequeue()); // null

console.log("\n2. Agregando elementos:");
pq.enqueue({ valor: 'a', peso: 1 });
console.log("Agregado { valor: 'a', peso: 1 }");
pq.print();

pq.enqueue({ valor: 'b', peso: 5 });
console.log("Agregado { valor: 'b', peso: 5 }");
pq.print();

pq.enqueue({ valor: 'c', peso: 0 });
console.log("Agregado { valor: 'c', peso: 0 }");
pq.print();

pq.enqueue({ valor: 'd', peso: 3 });
console.log("Agregado { valor: 'd', peso: 3 }");
pq.print();

console.log("\n3. Estado actual de la cola:");
console.log("Tamaño:", pq.size());
console.log("¿Está vacía?", pq.isEmpty());
console.log("Elemento al frente:", pq.front());

console.log("\n4. Removiendo elementos (dequeue):");
console.log("Removido:", pq.dequeue());
pq.print();

console.log("Removido:", pq.dequeue());
pq.print();

console.log("Removido:", pq.dequeue());
pq.print();

console.log("Removido:", pq.dequeue());
pq.print();

console.log("Removido:", pq.dequeue()); // null
console.log("¿Está vacía?", pq.isEmpty()); // true

console.log("\n5. Prueba con elementos del mismo peso:");
const pq2 = new PriorityQueue();
pq2.enqueue({ valor: 'x', peso: 2 });
pq2.enqueue({ valor: 'y', peso: 2 });
pq2.enqueue({ valor: 'z', peso: 2 });
console.log("Elementos con el mismo peso (2):");
pq2.print();
