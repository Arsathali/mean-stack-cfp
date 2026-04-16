

function quickSort(arr,low,high){

    if(low >= high){
        return;
    }

    let partitionIndex = partition(arr,low,high);
    quickSort(arr,low,partitionIndex-1);
    quickSort(arr,partitionIndex+1,high);
}

function partition(arr,low,high){

    let i = low - 1;

    let pivot = arr[high];

    for(let j = low ; j<high ; j++){

        if(arr[j] <= pivot){
            i++;
            //swap
            [arr[i],arr[j]] = [arr[j],arr[i]];
        }
    }

    //swap pivot
    let temp = arr[i+1];
    arr[i+1] = pivot;
    arr[high] = temp;

    return i+1;
}

let arr = [2,8,3,1,4,6];
quickSort(arr,0,arr.length-1);
console.log(arr);
