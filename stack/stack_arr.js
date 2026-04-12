

class Stack{

    constructor(){
        this.size=0;
        this.arr = [];
    }

    //push
    push(data){
        this.arr.push(data);
    }

    //pop
    pop(){
        if(this.isEmpty()) return null;
        return this.arr.pop();
    }

    // peek
    peek(){
        return this.isEmpty() ? null : this.items[this.items.length - 1];
    }

    // isEmpty
    isEmpty(){
        return this.items.length === 0;
    }

    // size
    size(){
        return this.items.length;
    }

    // print
    print(){
        console.log(this.items);
    }
}