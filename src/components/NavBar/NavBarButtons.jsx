function navbarButtons({ Logged, setLogged }) {

    function handleLogout() {
        localStorage.removeItem('token')
        setLogged(false);
    }


    return (
        <>
            {
                Logged ?
                    <div class="ms-auto">
                        <a href="/dashboard" class="btn btn-outline-primary me-2">Enter Dashboard</a>
                        <a onClick={handleLogout} class="btn btn-danger">Logout</a>
                    </div>
                    :
                    <div class="ms-auto">
                        <a href="/login" class="btn btn-outline-primary me-2">Sign In</a>
                        <a href="/signup" class="btn btn-primary">Sign Up</a>
                    </div>
            }
        </>
    )
}
export default navbarButtons