function outer(){
    let count =0; 
    function inner(){
        count++;
        console.log(`Current Count = ${count}`);
    }
    return inner;
}
const myCounter = outer(); //outer () fn's execution is finished in this line

myCounter();
myCounter();
myCounter();