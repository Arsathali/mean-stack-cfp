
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

export default Queue;
