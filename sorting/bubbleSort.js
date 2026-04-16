

function bubbleSort(arr){


    let len = arr.length;

    for(let i = len-1; i>=0; i--){

        for(let j = 0; j < i ; j++){

            if(arr[j] > arr[j+1]){

                //swap
                [arr[j],arr[j+1]] = [arr[j+1],arr[j]]; 
            }
        }
    }

}

let arr = [2,3,8,1,4];
bubbleSort(arr);
console.log(arr);

