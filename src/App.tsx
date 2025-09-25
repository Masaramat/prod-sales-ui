import { useDispatch } from 'react-redux';
import './App.css'
import type { AppDispatch } from './store';
import { loginSuccess } from './features/auth/authSlice';
import { login } from './features/auth/authAPI';

function App() {

  const dispatch = useDispatch<AppDispatch>();

  const handleLogin = async () => {
    try {
      const response = await login({ username: "admin", password: "password" });
      dispatch(loginSuccess({ token: response.token, user: response.user }));
      alert("Welcome " + response?.user?.username)
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  return <button onClick={handleLogin}>Login</button>;
}

export default App
