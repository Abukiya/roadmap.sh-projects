const user = {
  name: "Yared",
  age: 22,
};

const jsonData = JSON.stringify(user);
const jsonObject = JSON.parse(jsonData);
console.log(jsonData);
console.log(typeof jsonData);
console.log(jsonObject);
console.log(typeof jsonObject);
