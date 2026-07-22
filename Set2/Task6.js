// Task 6: Array of patient objects, printed using a loop
let patients = [
  { name: "Ravi Kumar", age: 34 },
  { name: "Sita Sharma", age: 28 },
  { name: "Aman Verma", age: 45 },
  { name: "Neha Joshi", age: 19 }
];

for (let i = 0; i < patients.length; i++) {
  console.log("Patient " + (i + 1) + ": " + patients[i].name + ", Age: " + patients[i].age);
}
