// Task 8: Add a new patient with push(), then find the oldest patient
let patients = [
  { name: "Ravi Kumar", age: 34 },
  { name: "Sita Sharma", age: 28 },
  { name: "Aman Verma", age: 45 },
  { name: "Neha Joshi", age: 19 }
];

// add a new patient to the end of the array
patients.push({ name: "Deepak Rao", age: 52 });

// find the patient with the highest age
let oldestPatient = patients[0];
for (let i = 1; i < patients.length; i++) {
  if (patients[i].age > oldestPatient.age) {
    oldestPatient = patients[i];
  }
}

console.log("Oldest patient is:", oldestPatient.name, "with age", oldestPatient.age);
