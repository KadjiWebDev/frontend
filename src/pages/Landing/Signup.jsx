import SignUPForm from '../../components/Authentification/SignUPForm'
function Signup({ setLogged }) {

    return (
        <>
            <div class="d-flex justify-content-center align-items-center vh-100">
                <div class="card p-4 shadow-lg" style={{ width: "350px" }}>
                    <h2 class="text-center mb-4">Welcome, Sign UP</h2>
                    <SignUPForm setLogged={setLogged} />
                </div>
            </div>
        </>
    )
}
export default Signup