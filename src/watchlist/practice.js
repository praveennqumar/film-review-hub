let a= [1,4,6,6,"a","b","a","-1",-1,3.0];
console.log(typeof a);

for(let i=0; i<a.length; i++){
    for(let j=i+1; j<a.length; j++){
        if(a[i]===a[j]){
            a.splice(i,1);
        }
    }
}

console.log(a);

for(let i=0; i<a.length; i++){
    console.log(a[i]);
}

console.table("something went wrong");

let arr = [[1,2,3],3,6,[1,2,[3,4]],5,6,"Shyam"];

let ans  = [];

for (let i = 0; i < arr.length; i++) {
    if(typeof arr[i] === 'number'||typeof arr[i]==='string')ans.push(arr[i]);
    else if(typeof arr[i]==='object'){
        ans.push(...arr[i]);
    }
    
}


let ans1 = [];

ans1 = arr.flat(Infinity)
console.log(ans1);
