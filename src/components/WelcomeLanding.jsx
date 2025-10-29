function WelcomeLanding({ msg }) {
    return (
        <>
            <div class="container mt-5">
                <h2 class="mb-4 text-center">{msg}</h2>
                <div class="row" id="productList">
                </div>
            </div>
        </>
    )
}
export default WelcomeLanding