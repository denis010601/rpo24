let arr = [3,7,1,9,4,2];

let max = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
}
let min = arr[0]
for (let i = 1; i < arr.length; i++) {
    if (arr[i]< min) min = arr[i];
}

console.log('Массив: ', arr);
console.log('Максимум: ', max);
console.log('Минимум: ', min);