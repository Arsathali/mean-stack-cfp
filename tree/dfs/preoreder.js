

export default function inorder(node){

    if(node === null){
        return;
    }

    console.log(node.data)
    inorder(node.left);
    inorder(node.right);
}