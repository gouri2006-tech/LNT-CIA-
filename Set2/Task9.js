// Task 9: Remove the first patient with shift(), then sort remaining patients by age
let patients = [
  { name: "Ravi Kumar", age: 34 },
  { name: "Sita Sharma", age: 28 },
  { name: "Aman Verma", age: 45 },
  { name: "Neha Joshi", age: 19 }
];

// remove the first patient in the array
let removedPatient = patients.shift();
console.log("Removed patient:", removedPatient.name);

// sort the remaining patients by age in ascending order
patients.sort(function (a, b) {
  return a.age - b.age;
});

console.log("Patients sorted by age:");
for (let i = 0; i < patients.length; i++) {
  console.log(patients[i].name + " - " + patients[i].age);
}
