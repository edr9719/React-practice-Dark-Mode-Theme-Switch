import { useState } from 'react';
import './App.css';
import Toggle from './components/Toggle';

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className='App' data-theme={isDark ? 'dark' : 'light'}>
      <Toggle isChecked={isDark} handleChange={() => setIsDark(!isDark)} />
      <h1 className='title'>Hello world!</h1>
      <div className='box'>This is a box!</div>
    </div>
  );
}

export default App;
