import express from "express";
// import { create } from "domain";
// import { createCategory } from "./prisma-models/category.model";

import { createTodoRouter } from "./routers/todo.router";
import { createUserRouter } from "./routers/user.router";
import { createCategoryRouter } from "./routers/category.router";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "hello from express updated!",
  });
});

createTodoRouter(app);
createUserRouter(app);
createCategoryRouter(app);


app.listen(4000, () => {
  console.log("Listening on http://localhost:4000");
});
