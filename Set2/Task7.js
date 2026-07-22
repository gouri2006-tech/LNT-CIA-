// Task 7: Stop the loop as soon as a patient older than 40 is found
let patients = [
  { name: "Ravi Kumar", age: 34 },
  { name: "Sita Sharma", age: 28 },
  { name: "Aman Verma", age: 45 },
  { name: "Neha Joshi", age: 19 }
];

for (let i = 0; i < patients.length; i++) {
  if (patients[i].age > 40) {
    console.log("Stopping search, found a patient above 40:", patients[i].name);
    break; // stop the loop immediately
  }
  console.log("Checked patient:", patients[i].name);
}
