import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from './router.tsx';
import { AuthProvider } from '../Features/auth/hooks/useAuth.tsx';
  

  

function App() {
  return (
    <BrowserRouter>
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

