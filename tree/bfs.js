
import Queue from '../queue/queue_LL.js';


export default function breadthFirst(node){

    let queue = new Queue();

    if(node){
        queue.enQueue(node);
        while(!queue.isEmpty()){

            let top = queue.deQueue();
            console.log(top.data);
            if(top.left){
                queue.enQueue(top.left);
            }
            if(top.right){
                queue.enQueue(top.right);
            }
        }
    }
}