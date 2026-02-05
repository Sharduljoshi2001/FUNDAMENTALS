//scope difference
if(true){
    var a = 10;
    let b = 20;
}
console.log(a);
// console.log(b); ReferenceError(safe type variable)

//Temporal Dead Zone
console.log(x);
var x = 30;
// console.log(x);

// console.log(y);
let y = 40;
console.log(y);