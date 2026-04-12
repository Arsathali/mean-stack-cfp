
import LinkedList from '../linkedList/linkedlist.js';


class Stack{

    constructor(){
        this.front = null;
        this.linkdeList = new LinkedList();
    }

    //push
    push(data){
        this.linkdeList.addFirst(data);
    }

    //pop
    pop(){
        return this.linkdeList.removeFirst();
    }

    peek(){
        return this.linkdeList.getFirst();
    }

    isEmpty(){
        return this.linkdeList.isEmpty();
    }

    size(){
        return this.linkdeList.getSize();
    }

}

let stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
stack.push(40);
console.log(stack.pop());
console.log(stack.pop());