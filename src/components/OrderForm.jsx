import { useState } from "react"
import ToastResponse from "./ToastResponse"

function OrderForm({ productId, sellerId }) {
    const [buyerName, setBuyerName] = useState('')
    const [wilaya, setWilayaName] = useState('')
    const [errMsg, setErrMsg] = useState('')
    const [succMsg, setSuccMsg] = useState('')
    const apiUrl = import.meta.env.VITE_API_URL
    async function HandleOrder(e) {
        e.preventDefault();
        const orderData = {
            productId,
            sellerId,
            buyerName,
            wilaya
        }

        try {
            const res = await fetch(apiUrl + "/api/marketplace/order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(orderData),
            });
            const response = res.json();
            if (res.ok) {
                setErrMsg('')
                setSuccMsg('Your order has been placed.')
            } else {
                setSuccMsg('')
                setErrMsg(response.message || 'Check your connection')
            }
        } catch (err) {

        }
    }
    return (
        <>
            <div class="col-md-5">
                <div class="card shadow-sm p-4">
                    <h3 class="text-center mb-4">Order Now</h3>
                    {errMsg && <ToastResponse message={errMsg} response={false} />}
                    {succMsg && <ToastResponse message={succMsg} response={true} />}

                    <form id="orderForm" onSubmit={HandleOrder}>
                        <div class="mb-3">
                            <label for="buyerName" class="form-label">Your Name</label>
                            <input type="text" class="form-control" id="buyerName" required onChange={(e) => { setBuyerName(e.target.value) }} />
                        </div>

                        <div class="mb-3">
                            <label for="wilaya" class="form-label">Wilaya</label>
                            <input type="text" class="form-control" id="wilaya" required onChange={(e) => { setWilayaName(e.target.value) }} />
                        </div>

                        <button type="submit" class="btn btn-success w-100">Place Order</button>
                    </form>
                    <div id="message" class="mt-3 text-center"></div>
                </div>
            </div>
        </>
    )
}
export default OrderForm