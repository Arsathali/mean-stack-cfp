

//circular queue

class CircularQueue {
    constructor(capacity) {
        this.items = new Array(capacity);
        this.front = 0;
        this.rear = 0;
        this.size = 0;
        this.capacity = capacity;
    }

    enqueue(data) {
        if (this.size === this.capacity) {
            return "Queue is full";
        }

        this.items[this.rear] = data;
        this.rear = (this.rear + 1) % this.capacity;
        this.size++;
    }

    dequeue() {
        if (this.size === 0) {
            return "Queue is empty";
        }

        const value = this.items[this.front];
        this.front = (this.front + 1) % this.capacity;
        this.size--;
        return value;
    }

    peek() {
        if (this.size === 0) return null;
        return this.items[this.front];
    }
}