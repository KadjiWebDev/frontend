import { useEffect, useState } from "react"
import ToastResponse from "./ToastResponse"
import { useNavigate } from "react-router-dom"

function ProductTable() {
    const [Products, setProdcuts] = useState([])
    const [errMsg, setErrMsg] = useState('')
    const [SuccMsg, setSuccMsg] = useState('')

    const navigate = useNavigate();
    const apiUrl = import.meta.env.VITE_API_URL
    const token = localStorage.getItem('token')
    function editProduct(pID) {
        navigate('/dashboard/edit-product?id=' + pID)
    }
    async function deleteProduct(pID) {
        if (!confirm("Are you sure you want to delete this product?")) return;

        try {
            const res = await fetch(apiUrl + "/api/dashboard/products/" + pID, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            if (!res.ok) setErrMsg('Error deleting product');
            else {
                setSuccMsg("Product deleted successfully.");
                setErrMsg('')
                fetchProducts();
            }
        } catch (err) {
            console.error(err);
            setSuccMsg('')
            setErrMsg('Error deleting product');
        }
    }
    async function fetchProducts() {
        try {
            const res = await fetch(apiUrl + "/api/dashboard/products", {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            if (!res.ok) {
                setErrMsg('Error while fetching');
                setSuccMsg('')
            }

            else {
                const products = await res.json();
                setProdcuts(products)

            }
        } catch (err) {
            console.error(err);
            setErrMsg('Server Error')
            setSuccMsg('')
        }
    }

    useEffect(() => {
        fetchProducts();
    }, [])
    return (
        <>
            <div class="table-responsive">
                {errMsg && <ToastResponse message={errMsg} response={false} />}
                {SuccMsg && <ToastResponse message={SuccMsg} response={true} />}

                <table class="table table-striped align-middle">
                    <thead class="table-light">
                        <tr>
                            <th>#</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="productTableBody">
                        {Products.map((product) => (
                            <tr>
                                <td>{product._id}</td>
                                <td>
                                    <img
                                        src={`http://127.0.0.1:3100/${product.image}`}
                                        alt={product.name}
                                        style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                        className="rounded"
                                    />
                                </td>
                                <td>{product.name}</td>
                                <td>{product.description}</td>
                                <td>${product.price}</td>
                                <td>{product.category_id.name}</td>
                                <td>
                                    <button className="btn btn-sm btn-outline-secondary" onClick={() => editProduct(product._id)}>Edit</button>
                                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteProduct(product._id)}>Delete</button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )

}
export default ProductTable