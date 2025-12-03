import './App.css';
import { HomeHeader } from './container/homeHeader';
import { Todo } from './container/Todo';

import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    
    <div className="App">
       <Routes>
          <Route path="/" element={<Todo />} />
          <Route path="/homeheader" element={<HomeHeader />} />
        </Routes>
    </div>
    
  );
}

export default App;
