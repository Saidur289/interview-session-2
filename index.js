// console.log(0.1 + 0.2 === 0.3);
// const obj = {
//   a: 1,
//   b: 2,
// };
// const newObj = JSON.stringify(obj);
// // console.log(newObj);
// // example of shadow copy
// const abc = [1, 2];
// const newArr = [...abc];
// newArr.push(30000);
// // console.log(newArr);
// // deep copy
// const original = {
//   name: "Saidur",
//   skills: ["JS", "React"],
// };

// const deepCopy = JSON.parse(JSON.stringify(original));
// deepCopy.name = "rahman";
// deepCopy.skills.push("node");
// // console.log("orginal.................", original);
// // console.log("copy..............", deepCopy);
// // shadow copy example
// const shodowCopy = { ...original };
// shodowCopy.name = "change";
// shodowCopy.skills.push("poriborton");
// console.log("orginal.................", original);
// console.log("copy..............", shodowCopy);
const obj1 = { a: 1, b: 2 };
const obj2 = { a: 2, b: 3 };
const obj3 = { ...obj1, ...obj2 };
console.log(obj3);
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map((num) => num > 2);

console.log(doubled); // [false, false........]
const big = numbers.filter((num) => num > 2);
console.log(big);
console.log(numbers);
const str = "hello js";
let news = str.split(" ");
console.log(news, ".............");
const ar = [];
for (let i = news.length - 1; i >= 0; i--) {
  console.log(i);
  ar.push(news[i]);
}
const f = ar.join(" ");
console.log(f);
