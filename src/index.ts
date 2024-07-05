import * as express from "express";
import { Request, Response } from "express";
import { AppDataSource } from "./data-source";
import * as morgan from "morgan";
import router from "./routes/route";

AppDataSource.initialize()
  .then(async () => {
    // create express app
    const app = express();
    app.use(express.json());
    app.use(morgan("combined"));
    // register express routes from defined application routes

    app.use(express.static("public"));
    app.use("/", router);

    app.listen(3000);

    console.log(
      "Express server has started on port 3000. Open http://localhost:3000/users to see results"
    );
  })
  .catch((error) => console.log(error));
