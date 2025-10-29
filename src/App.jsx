// App.jsx
import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './components/NavBar/NavBar';
import DashboardRoutes from './routes/DashboardRoutes.jsx';
import LandingRoutes from './routes/LandingRoutes.jsx';

function App() {
  const [Logged, setLogged] = useState(false);
  const bearer = localStorage.getItem('token');

  async function checkLog() {
    const check = await fetch(import.meta.env.VITE_API_URL + "/api/auth/me", {
      method: "GET",
      headers: { 'Authorization': 'Bearer ' + bearer },
    });
    if (check.ok) {
      setLogged(true);
    } else setLogged(false);
  }

  useEffect(() => {
    checkLog();
  }, []);

  return (
    <>
      <Navbar Logged={Logged} setLogged={setLogged} />
      <Routes>
        {LandingRoutes(setLogged)}
        {DashboardRoutes(Logged)}
      </Routes>
    </>
  );
}

export default App;
