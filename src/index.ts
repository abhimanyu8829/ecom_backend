import * as express from "express";
import { Request, Response } from "express";
import { AppDataSource } from "./data-source";
import * as morgan from "morgan";
import router from "./routes/route";
import { Console } from "console";
import * as cors from "cors";

AppDataSource.initialize()
  .then(async () => {
    const app = express();

    app.use(morgan("combined"));
    app.use(express.json());
    app.use(express.static("public"));
    app.use("/", router);
    app.use(cors({ origin: "*" }));

    app.listen(process.env.APP_PORT ?? 3000);

    console.log(
      `Express server has started on port ${process.env.APP_PORT}. Open http://localhost:${process.env.APP_PORT}/ to see results`
    );
  })
  .catch((error) => console.log(error));
