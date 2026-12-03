import express from "express";
import { addEmployee, getEmployee, getEmployees, getRandomEmployee } from "#db/employees";

const router = express.Router();
export default router;

router.get("/", (req, res) => {
  const employees = getEmployees();
  res.send(employees);
});

router.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const employee = getEmployee(+id);

  if (!employee) {
    return res.status(404).send(`Employee #${id} not found.`);
  }

  res.send(employee);
});

router.post("/", express.json(), (req, res) => {
  const name = req.body?.name;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).send("A name is required.");
  }

  const employee = addEmployee(name);
  res.status(201).send(employee);
});
