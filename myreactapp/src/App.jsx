import React from 'react';
import Header from './components/Header';
import ClickButton from './components/ClickButton'; 
import GreetUser from './components/GreetUser';
import Counter from './hooks/Counter';
import LoginControl from './hooks/LoginControl';


function App() {
  return (
    <div>
      <h2>Welcome to My React App!</h2>
      <p>This is a simple React application.</p>
      <Header />
      <GreetUser/>
      <ClickButton />
      <Counter />
      <LoginControl />
      <footer>
        <p>&copy; 2023 My React App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;