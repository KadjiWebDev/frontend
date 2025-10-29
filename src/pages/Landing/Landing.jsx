import { useEffect, useState } from "react"
import WelcomeLanding from "../../components/WelcomeLanding"
import Card from "../../components/Card"
import ToastResponse from "../../components/ToastResponse"
import fetchProduct from "../../api/fetchProduct"
function Landing() {
    const [Products, setProducts] = useState([])
    const [Loading, setLoading] = useState(true)
    const [errMsg, setErrMsg] = useState('')
    const loadData = async () => {

        const data = await fetchProduct();
        if (data) {
            console.log(data);
            setProducts(data);
        } else {
            setErrMsg("Error while loading the data");
        }
        setLoading(false);

    }

    useEffect(() => {
        loadData()
    }, [])

    return (
        <>
            <WelcomeLanding msg="Welcome to Kadji Marketplace" />
            <div class="row">
                {errMsg && <ToastResponse message={errMsg} response={false} />}
                {Loading ?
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
                            productId={product._id}
                            sellerId={product.userId._id}
                            imageUrl={`http://127.0.0.1:3100/${product.image.replace(/\\/g, '/')}`}
                            prodName={product.name}
                            description={product.description}
                            price={product.price}
                            username={product.userId.username}
                        />
                    ))
                }
            </div>

        </>)
}
export default Landing