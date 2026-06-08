import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

function Home() {
  const { user } = useContext(AppContext);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Home Page</h2>
      <p>Welcome back, <strong>{user.name}</strong>!</p>
      <p>This is a seamless, lightning-fast Single Page Application built with React.</p>
    </div>
  );
}

export default Home;