const express = require("express");
const app = express();

app.use(express.json());

let students = [
  { id: 1, name: "Aman", course: "MERN", age: 21 },
  { id: 2, name: "Riya", course: "DS", age: 22 }
];


app.get("/students", (req, res) => {
  res.json(students);
});


app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  res.json(student || { message: "Not Found" });
});


app.post("/students", (req, res) => {
  students.push(req.body);
  res.json({ message: "Added" });
});


app.put("/students/:id", (req, res) => {
  let student = students.find(s => s.id == req.params.id);

  if (student) {
    student.name = req.body.name;
    student.course = req.body.course;
    student.age = req.body.age;
    res.json({ message: "Updated" });
  } else {
    res.json({ message: "Not Found" });
  }
});


app.delete("/students/:id", (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});