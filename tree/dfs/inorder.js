

export default function inorder(node){

    if(!node){
        return;
    }

    inorder(node.left);
    console.log(node.data);
    inorder(node.right);
}
