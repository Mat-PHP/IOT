// App.jsx
import { HashRouter } from 'react-router-dom';
import { Rotas } from './Rotas/Rotas'; 
import './app.css';

function App() {
  return (
    <HashRouter>
      <Rotas />
    </HashRouter>
  );
}
export default App;