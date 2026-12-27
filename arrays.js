let product = ["Laptop","Mobile", "Keyboard"];
console.log(product[0]);
console.log(product.length);
product.push("Mouse");
console.log(product.length);
product.pop();

let array = [1,2,3];
let updatedArray = array.map(a=>a*2);
console.log(updatedArray)

let filteredArray = array.filter(a=>a>2);
console.log(filteredArray)

let total = array.reduce((acc,ele) => acc + ele,0);

console.log(total);


const users = [
    { id: 1, name: "abc" },
    { id: 2, name: "def" }
];

const user = users.find(user => user.id === 2);

console.log(user);

users.forEach(element => {
    console.log(element);
});

let skill = ["Java","React"];
let updatedSkill = [...skill,"Node.js"];
console.log(updatedSkill)

function totalOfNumber(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log(totalOfNumber(100, 200, 300));