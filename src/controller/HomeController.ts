import { Request, Response } from "express";

export function Home(req: Request, res: Response) {
  res.send("<H1>Home</h1>");
}
