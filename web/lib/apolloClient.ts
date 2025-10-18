import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

let client: ApolloClient<any> | undefined;

export function getClient() {
  if (!client) {
    client = new ApolloClient({
      link: new HttpLink({ uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || 'http://localhost:4000/graphql' }),
      cache: new InMemoryCache(),
      connectToDevTools: typeof window !== 'undefined'
    });
  }
  return client;
}