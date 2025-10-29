import { useEffect, useState } from "react";
import ToastResponse from "../../../components/ToastResponse";

function addProduct() {
    const apiUrl = import.meta.env.VITE_API_URL;
    const token = localStorage.getItem('token')

    const [succMsg, setSuccMsg] = useState('')
    const [errMsg, setErrMsg] = useState('')

    const [name, setName] = useState('')
    const [price, setPrice] = useState(0)
    const [description, setDescription] = useState('')
    const [category, setCategory] = useState('')
    const [image, setImage] = useState('')

    const [categories, setCategories] = useState([])

    async function cats() {
        try {
            const res = await fetch(apiUrl + "/api/dashboard/categories");
            cats = await res.json()
            if (res.ok) {
                setCategories(cats)
            } else {
                setErrMsg('Error Loading Categories' || cats.message)
            }

        } catch (err) {
            setErrMsg('Error From the server')

        }
    }

    async function handleSubmit(e) {
        e.preventDefault()

        const formData = new FormData();

        formData.append('name', name);
        formData.append('price', price.toString());
        formData.append('description', description);
        formData.append('category_id', category.toString());
        formData.append('image', image)

        try {
            const res = await fetch(apiUrl + "/api/dashboard/products", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`
                },
                body: formData
            });

            const response = await res.json()

            if (res.ok) {
                setSuccMsg(response.message || 'Product added Succesfully')
                setErrMsg('')
            } else {
                setSuccMsg('')
                setErrMsg(response.message || 'There was an error while adding the product')
            }
        } catch (err) {
            setSuccMsg('')
            setErrMsg('Error from the server')
        }

    }

    useEffect(() => {
        cats()
    }, [])
    return (
        <>
            <div class="main-content container">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2>Add New Product</h2>
                </div>

                <div class="card shadow-sm">
                    <div class="card-body">
                        {errMsg && <ToastResponse message={errMsg} response={false} />}
                        {succMsg && <ToastResponse message={succMsg} response={true} />}

                        <form id="productForm" onSubmit={handleSubmit}>
                            <div class="mb-3">
                                <label for="name" class="form-label">Product Name</label>
                                <input type="text" class="form-control" id="name" name="name" onChange={(e) => setName(e.target.value)} required />
                            </div>
                            <div class="mb-3">
                                <label for="description" class="form-label">Description</label>
                                <textarea class="form-control" id="description" name="description" onChange={(e) => setDescription(e.target.value)} rows="3" required></textarea>
                            </div>

                            <div class="mb-3">
                                <label for="price" class="form-label">Price</label>
                                <input type="number" step="0.01" class="form-control" id="price" onChange={(e) => setPrice(e.target.value)} name="price" required />
                            </div>
                            <div class="mb-3">
                                <label for="image" class="form-label">Product Image</label>
                                <input type="file" class="form-control" id="image" name="image" accept="image/*" onChange={(e) => setImage(e.target.files[0])} required />
                            </div>
                            <div class="mb-3">
                                <label for="category_id" class="form-label">Category</label>
                                <select class="form-select" id="category_id" name="category_id" onChange={(e) => setCategory(e.target.value)} required>
                                    <option value="">Select a category</option>
                                    {categories.map((cats) => (
                                        <option value={cats._id} >{cats.name}</option>
                                    ))}
                                </select>
                            </div>
                            <button type="submit" class="btn btn-primary">Add Product</button>
                            <a href="/dashboard/products" class="btn btn-secondary ms-2">Cancel</a>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default addProduct