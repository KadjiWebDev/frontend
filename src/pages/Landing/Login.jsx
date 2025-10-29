import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ToastResponse from '../../components/ToastResponse';

function Login({ setLogged }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault(); // Page doesn't reload 
        const submitData = { username, password }
        try {
            const response = await fetch(import.meta.env.VITE_API_URL + "/api/auth/login", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(submitData),
            });

            const data = await response.json();

            if (!response.ok) {
                setLogged(false)
                throw new Error(data.message || 'Login failed');
            }

            else {
                localStorage.setItem('token', data.token);
                setSuccessMsg('Login successful!');
                setErrorMsg('');
                setLogged(true);
                navigate('/dashboard');
            }
        } catch (error) {
            setErrorMsg(error.message);
            setLogged(false)
            setSuccessMsg('');
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="card p-4 shadow-lg" style={{ width: '350px' }}>
                <h2 className="text-center mb-4">Welcome, Log IN</h2>

                {successMsg && <ToastResponse message={successMsg} response={true} />}
                {errorMsg && <ToastResponse message={errorMsg} response={false} />}

                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input type="text" className="form-control" id="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="form-control" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">Login</button>
                    <p className="text-center mt-3">Don't have an account? <a href="/signup">Sign up</a></p>
                </form>
            </div>
        </div>
    );
}

export default Login;
