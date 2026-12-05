
//Declaracion
const mySet = new Set();

//num
mySet.add(10);

//String
mySet.add("hola")

//Float
mySet.add(3.6)

//Boolean
mySet.add(true)

//Obj
mySet.add(
    {dato: 30, nombre: "pablo"}
)

mySet.add([1,2,3,4,5,3,4,5])
//////////////////////////////////




//Delete con fof
/*
for (const m of mySet) {
    console.log("dato: "+m);
    if(m === (10)){
        console.log(" se elimino: " + m);
        mySet.delete(m)

    }
    
    if(m ==="hola"){
        console.log(" se elimino: " + m);
        mySet.delete(m)
    }
    
    console.log("tamaño: "+ mySet.size);
    console.log("\n Sigiente dato:");
}
*/

const myArray = Array.from(mySet)

console.log(mySet);
console.log("tamaño del set: " + mySet.size);

console.log("\n");

myArray.push(100)
console.log(myArray);
console.log("tamaño del array: "+ myArray.length);

////////////print/////////////////

/*
//tamaño del set 
console.log("tamaño: " + mySet.size)

//Mostar el set 
console.log(mySet);

//Si contiene algun elemento con has(if)
console.log("tienes el 10: " + mySet.has(10));
*/

