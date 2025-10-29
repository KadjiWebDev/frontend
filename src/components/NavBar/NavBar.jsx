import NavbarButtons from './NavBarButtons'
function Navbar({ Logged, setLogged }) {
    return (
        <>
            <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
                <div class="container">
                    <a class="navbar-brand fw-bold" href="/">Kadji Marketplace</a>
                    <NavbarButtons Logged={Logged} setLogged={setLogged} />
                </div>
            </nav>
        </>
    )
}
export default Navbar