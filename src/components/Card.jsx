//props={ imageUrl, prodName, description, price, userId }
function Card({ productId, sellerId, imageUrl, prodName, description, price, username }) {
    let orderNow
    if (productId && sellerId) {
        orderNow = `/order-now?productId=${productId}&sellerId=${sellerId}`
    }

    return (
        <>
            <div className="col-md-4 mb-4 ">
                <div class="card h-100 shadow-sm">
                    <img src={imageUrl} class="card-img-top" style={{ height: "200px", objectFit: "cover" }} alt={prodName} />
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">{prodName}</h5>
                        <p class="card-text">{description}</p>
                        <p class="fw-bold">Price: {price}</p>
                        <p class="text-muted">Seller: {username}</p>
                        {
                            (sellerId && productId) && <a href={orderNow} class="btn btn-success mt-auto">Order Now</a>
                        }
                    </div>
                </div>
            </div>
        </>
    )

}

export default Card