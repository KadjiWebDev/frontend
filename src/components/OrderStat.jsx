function OrderStat({ color, label, count }) {
    return (
        <>
            <div class="col-sm-6 col-md-3 mb-2">
                <div className={`card text-bg-${color}`}>
                    <div class="card-body text-center">
                        <h6 class="mb-0">{label}</h6>
                        <p class="fs-5 fw-bold">{count}</p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default OrderStat