import Node from '../node/node.js';

class LinkedList{

    constructor(){
        this.head = null;
        this.size = 0;
    }

    //unshift
    addFirst(data){
        let newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }

    //push
    addLast(data){

        let newNode = new Node(data);
        
        if(this.size == 0){
            this.head = newNode;
        }else{
            let temp = this.head;
            while(temp.next){
               temp = temp.next;
            }
            temp.next = newNode;
        }
        this.size++;
    }

    //shift
    removeFirst(){

        if(this.size==0 || !this.head){
            return;
        }else{
            let temp = this.head;
            this.head = this.head.next;
            temp.next = null;
            this.size--;
            return temp.data;
        }
    }

    //pop
    removeLast(){

        if(this.size==0 || !this.head){
            return;
        }

        if(this.head.next == null){
            let temp = this.head;
            this.head = null;
            this.size--;
            return temp.data;
        }
        
            let temp = this.head;
            while(temp.next.next){
                temp = temp.next;
            }

            let data = temp.next.data;
            temp.next = null;
            this.size--;
            return data;
    }

    addAt_index_K(index,data){

        if(index >= this.size || index < 0){
            console.log("Invalid Index");
            return;
        }

        if(!this.head){
            this.addFirst(data);
            return;
        }

        if(index === this.size){
            this.addLast(data);
            return;
        }

        let newNode = new Node(data);
        let temp = this.head;
        let count = 0;

        while(count !== index-1){
            count++;
            temp = temp.next;
        }
        let nextOfNext = temp.next;
        temp.next = newNode;
        newNode.next = nextOfNext;
        this.size++;
    }

    remove_index_K(index){

        if(index >= this.size || index < 0){
            console.log("Invalid Index");
            return;
        }

        if(index === 0){
            return this.removeFirst();
        }

        let temp = this.head;
        let count = 0;

        while(count !== index-1){
            count++;
            temp = temp.next;
        }
        let data = temp.next.data;
        temp.next = temp.next.next;
        this.size--;
        return data;
    }

    getFirst(){
        return this.size!==0 ? this.head.data : null;
    }

    getLast(){
        if(!this.head) return null;
        let temp = this.head;

        while(temp.next){
            temp = temp.next;
        }
        return temp.data;
    }

    isEmpty(){
        return this.size === 0;
    }

    getSize(){
        return this.size;
    }

    //print
    print(){
        let current = this.head;

        while(current){
            console.log(current.data);
            current = current.next;
        }
    }
}

let linkedList = new LinkedList();

// linkedList.addFirst(2);
// linkedList.addLast(3);
// linkedList.addLast(4);
// linkedList.addLast(5);
// linkedList.addLast(6);
// linkedList.removeFirst();
// linkedList.removeLast();
// linkedList.addAt_index_K(2,100);
// console.log(linkedList.getLast());
// linkedList.print();

export default LinkedList;