import 'dotenv/config';
import express, { Request, Response } from "express";
import cors from 'cors';
import bodyParser from 'body-parser';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';

import { connectToDB } from './db';

const PORT = Number(process.env.PORT) || 4000;
const MONGO_URL = process.env.MONGO_URL;

async function start() {
  await connectToDB(MONGO_URL);

  const app = express();
  app.use(cors());
  app.use(bodyParser.json());

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  app.use('/graphql', expressMiddleware(server));
 app.get("/health", (_req: Request, res: Response) => res.json({ ok: true }));


  app.listen(4000, () => {
    console.log(`[api] running on http://localhost:${PORT}/graphql`);
  });
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});