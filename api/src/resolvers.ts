import { GraphQLScalarType, Kind } from "graphql";
import { Event as EventModel } from './models/Events';


const DateScalar = new GraphQLScalarType({
  name: "Date",
  description: "ISO-8601 Date scalar",
  serialize(value: unknown) {
    return new Date(value as string | number | Date).toISOString();
  },
  parseValue(value: unknown) {
    return new Date(value as string);
  },
  parseLiteral(ast: any) {
    return ast.kind === Kind.STRING ? new Date(ast.value) : null;
  },
});

export const resolvers = {
  Date: new GraphQLScalarType({
    name: "Date",
    description: "ISO-8601 Date scalar",
    serialize(value: unknown) {
      return new Date(value as string | number | Date).toISOString();
    },
    parseValue(value: unknown) {
      return new Date(value as string);
    },
    parseLiteral(ast) {
      return ast.kind === Kind.STRING ? new Date(ast.value) : null;
    },
  }),

  Query: {
    async events() {
      return EventModel.find().sort({ date: 1, createdAt: -1 });
    },
  },

  Mutation: {
    async createEvent(_: unknown, { title, description, date }: { title: string; description?: string; date: string }) {
      const event = await EventModel.create({ title, description, date });
      return event;
    },
    async deleteEvent(_: unknown, { id }: { id: string }) {
      const res = await EventModel.deleteOne({ _id: id });
      return res.deletedCount === 1;
    },
  },
};
