import type { AppProps } from 'next/app';
import { ApolloProvider } from '@apollo/client';
import { getClient } from '../lib/apolloClient';
// import '../styles.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  const client = getClient();
  return (
    <ApolloProvider client={client}>
      <div style={{ maxWidth: 820, margin: '2rem auto', padding: '0 1rem' }}>
        <h1 style={{ textAlign: 'center' }}>Events (TS)</h1>
        <Component {...pageProps} />
      </div>
    </ApolloProvider>
  );
}