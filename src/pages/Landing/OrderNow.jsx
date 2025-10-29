import { useSearchParams } from "react-router-dom";
import Card from "../../components/Card"
import OrderForm from "../../components/OrderForm"
import { useEffect, useState } from "react"
import ToastResponse from "../../components/ToastResponse";

function OrderNow() {
    const [searchParams] = useSearchParams();
    const productId = searchParams.get('productId');
    const sellerId = searchParams.get('sellerId');
    const [Products, setProducts] = useState([])
    const [errMsg, setErrMsg] = useState('')
    const [Loading, setLoading] = useState(true)
    const apiUrl = import.meta.env.VITE_API_URL
    useEffect(
        () => {
            const ProductFetch = async () => {
                try {
                    const res = await fetch(apiUrl + '/api/marketplace/' + productId);
                    const data = await res.json()
                    setProducts([data])
                } catch (err) {
                    console.error('Error loading products:', err);
                    setErrMsg('Check your connection to the server')
                } finally {
                    setLoading(false)
                }
            }
            ProductFetch();
        }, [])
    return (
        <>
            <div class="container mt-5">
                <div class="row justify-content-center">
                    {errMsg && <ToastResponse message={errMsg} response={false} />}
                    {
                        Loading
                            ?
                            <Card
                                productId="N/A"
                                sellerId="N/A"
                                imageUrl="https://media.tenor.com/-n8JvVIqBXkAAAAM/dddd.gif"
                                prodName="N/A"
                                description="N/A"
                                price="N/A"
                                username="N/A"
                            />
                            :
                            Products.map((product) => (
                                <Card
                                    imageUrl={`http://127.0.0.1:3100/${product.image.replace(/\\/g, '/')}`}
                                    prodName={product.name}
                                    description={product.description}
                                    price={product.price}
                                    username={product.userId.username}
                                />
                            ))
                    }

                    <OrderForm sellerId={sellerId} productId={productId} />
                </div>
            </div>
        </>
    )
}
export default OrderNow