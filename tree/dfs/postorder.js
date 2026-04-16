
export default function inorder(node){

    if(node === null){
        return;
    }

    inorder(node.left);
    inorder(node.right);
    console.log(node.data);
}
