import Node from '../node/treeNode.js';
import inorder from './dfs/inorder.js';
import bfs from '../tree/bfs.js';

class Tree{

    constructor(data){
        this.root = new Node(data);
    }

    //manual way
    implTree(){
        this.root.left = new Node(2);
        this.root.right = new Node(3);

        this.root.left.left = new Node(4);
        this.root.left.right = new Node(5);

        this.root.right.left = new Node(6);
        this.root.right.right = new Node(7);

        return this.root;
    }

    //recursive way
    implTreeRecursion(arr){

        let index = 0;

        function helper(){

            if(index >= arr.length || arr[index] === null){
                index++;
                return null;
            }

            let node = new Node(arr[index++]);
            node.left = helper();
            node.right = helper();
            
            return node;
        }

        return helper;
    }
}


let tree = new Tree(1);
let impl = tree.implTreeRecursion([1, 2, 4, null, null, 5, null, null, 3, null, 6, null, null]);
let root = impl();
// inorder(root);
bfs(root);

