import { gql, useMutation, useQuery } from '@apollo/client';
import { FormEvent, useState } from 'react';

type EventType = {
  id: string;
  title: string;
  description?: string | null;
  date: string;
};

const EVENTS_QUERY = gql`
  query Events {
    events {
      id
      title
      description
      date
    }
  }
`;

const CREATE_EVENT = gql`
  mutation CreateEvent($title: String!, $description: String, $date: Date!) {
    createEvent(title: $title, description: $description, date: $date) {
      id
      title
      description
      date
    }
  }
`;

const DELETE_EVENT = gql`
  mutation DeleteEvent($id: ID!) {
    deleteEvent(id: $id)
  }
`;

export default function Home() {
  const { data, loading, error } = useQuery<{ events: EventType[] }>(EVENTS_QUERY);
  const [createEvent] = useMutation(CREATE_EVENT, {
    refetchQueries: [{ query: EVENTS_QUERY }],
  });
  const [deleteEvent] = useMutation(DELETE_EVENT, {
    refetchQueries: [{ query: EVENTS_QUERY }],
  });

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;
    await createEvent({ variables: { title, description, date } });
    setTitle('');
    setDescription('');
    setDate('');
  };

  const handleDelete = async (id: string) => {
    await deleteEvent({ variables: { id } });
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      <h1>Events</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <div>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <button type="submit">Create Event</button>
      </form>

      <ul>
        {data?.events.map((event) => (
          <li key={event.id} style={{ marginBottom: '1rem' }}>
            <strong>{event.title}</strong> - {new Date(event.date).toDateString()}
            {event.description && <p>{event.description}</p>}
            <button onClick={() => handleDelete(event.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
