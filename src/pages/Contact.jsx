import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

function Contact() {
  const { user, setUser } = useContext(AppContext);
  const [inputValue, setInputValue] = useState(user.name);

  const handleUpdate = (e) => {
    e.preventDefault();
    setUser({ name: inputValue });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Contact Page</h2>
      <p>Want to update the global user profile state? Change it below:</p>
      
      <form onSubmit={handleUpdate} style={{ marginTop: '15px' }}>
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
          style={{ padding: '6px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '6px 12px' }}>Update Name</button>
      </form>
    </div>
  );
}

export default Contact;