import Home from './pages/Home';
import { StyleProvider } from './styles/StyleContext';

function App() {
  return (
    <StyleProvider>
      <Home />
    </StyleProvider>
  );
}

export default App;
