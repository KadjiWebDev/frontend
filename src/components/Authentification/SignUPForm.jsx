import { useState } from "react"
import { useNavigate } from "react-router-dom"
import ToastResponse from "../ToastResponse"

function SignUPForm({ setLogged }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [errorMsg, setErrorMsg] = useState('')
    const [succMsg, setSuccMsg] = useState('')
    const navigate = useNavigate();
    async function handleSignUP(e) {
        e.preventDefault();
        const dataSubmit = { username, password }
        try {
            const signup = await fetch(import.meta.env.VITE_API_URL + "/api/auth/register", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dataSubmit),
            });

            const data = await signup.json()
            if (!signup.ok) {
                setSuccMsg('');
                setErrorMsg(data.message || 'Error while signing up')
            }
            else {
                localStorage.setItem('token', data.token);
                setErrorMsg('')
                setSuccMsg('Succesfully Signed UP');
                setLogged(true);
                navigate('/dashboard');
            }
        }
        catch (err) {
            setSuccMsg('')
            setErrorMsg('Check your connection')
        }

    }
    return (
        <>
            {errorMsg && <ToastResponse message={errorMsg} response={false} />}
            {succMsg && <ToastResponse message={succMsg} response={true} />}
            <form onSubmit={handleSignUP} id="signup-form" >
                <div class="mb-3">
                    <label for="username" class="form-label">Username</label>
                    <input type="text" class="form-control" id="username" onChange={(e) => setUsername(e.target.value)} required />
                </div>
                <div class="mb-3">
                    <label for="password" class="form-label">Password</label>
                    <input type="password" class="form-control" id="password" onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button type="submit" class="btn btn-success w-100">Sign Up</button>
                <p class="text-center mt-3">Already have an account? <a href="/login">Login</a></p>
            </form>
        </>
    )
}
export default SignUPForm