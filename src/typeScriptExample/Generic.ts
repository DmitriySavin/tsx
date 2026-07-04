function indentify <T> (value: T): T {
    console.log(value)
    return value
}

// indentity("sdf")

// indentity <number>(value: number): number

// const i: number = indentify<number>(123);
// const b: string = indentify<string>("sdfs");


function firstEl <T> (ar: T[]): T {
    return ar[0];
}


// const firstNum = firstEl<number>([1, 2, 3, 4, 5, 6])
const firstNum = firstEl<string>(["wfs", "fasfsd", "fsdf"]);


interface Car {
    id: number,
    price: number
}

const firstCar: Car = firstEl<Car>([{id: 1 , price: 1000} , {id: 2 , price: 1400}])