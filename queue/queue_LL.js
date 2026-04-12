
import LinkedList from "../linkedList/linkedlist.js";

class Queue{

    constructor(){
        this.linkedList = new LinkedList();
        this.size = 0;
    }

    //enqueue
    enQueue(data){
       this.linkedList.addLast(data); 
    }

    //dequeue
    deQueue(){
        if(this.isEmpty()){
            return "Queue is empty";
        }
        return this.linkedList.removeFirst();
    }

    // Peek
    peek() {
        return this.linkedList.getFirst();
    }

    // Check if empty
    isEmpty() {
        return this.linkedList.isEmpty();
    }

    // Size
    size() {
        return this.linkedList.getSize();
    }

    // Print queue
    print() {
        this.linkedList.print();
    }
}

let q = new Queue();
q.enQueue(12);
q.enQueue(13);
q.enQueue(14);
q.deQueue();
q.print();