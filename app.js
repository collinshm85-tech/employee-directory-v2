import express from "express";
import employeesRouter from "#routes/employees";

const app = express();
export default app;

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.use("/employees", employeesRouter);

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).send("Invalid request body.");
  }

  res.status(500).send("Internal server error.");
});
