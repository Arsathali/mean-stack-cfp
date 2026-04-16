
function merge(arr,low,high,mid){

    
    let result = [];

    let left = low;
    let right = mid+1;

    while(left <= mid && right <= high){

        if(arr[left] <= arr[right]){
            result.push(arr[left++]);
        }else{
            result.push(arr[right++]);
        }
    }

    while(left <= mid){
        result.push(arr[left++]);
    }

    while(right <= high){
        result.push(arr[right++]);
    }

    for(let i=low ; i<=high; i++){
        arr[i] = result[i-low];
    }


}


function mergeSort(arr,low,high){

    if(low === high){
        return;
    }

    let mid = Math.floor(low + (high-low)/2);

    mergeSort(arr,low,mid);
    mergeSort(arr,mid+1,high);

    merge(arr,low,high,mid);
}


let arr = [2,8,3,1,4,6];
mergeSort(arr,0,arr.length-1);
console.log(arr);
