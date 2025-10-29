import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom";
import ToastResponse from "../../../components/ToastResponse";

function editProduct() {
    const [searchParams] = useSearchParams();
    const token = localStorage.getItem('token');
    const productId = searchParams.get('id')

    const apiUrl = import.meta.env.VITE_API_URL;

    const [succMsg, setSuccMsg] = useState('')
    const [errMsg, setErrMsg] = useState('')
    /*
const [Product, setProduct]=useState({
name:'',
price:0,
description:'',
category_id:'',
image:'',
})

<input name="name" onChange={(e)=>setProduct({...Product,name:e.target.value})}/>
    */
    const [description, setDescription] = useState('')
    const [name, setName] = useState('')
    const [price, setPrice] = useState(0)
    const [category, setCategory] = useState('')
    const [image, setImage] = useState('')
    const [newImage, setNewImage] = useState('')
    const [Categories, setCategories] = useState([])

    async function fetchProduct() {
        try {
            const res = await fetch(`${apiUrl}/api/dashboard/products/${productId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const jsonRes = await res.json();

            if (res.ok) {
                setDescription(jsonRes.description)
                setCategory(jsonRes.category_id)
                setImage(jsonRes.image)
                setPrice(jsonRes.price)
                setName(jsonRes.name)

                setErrMsg('');
            }
            else {
                setErrMsg('Error Loading the product' || jsonRes.message)
                setSuccMsg('');
            }
        }
        catch (err) {
            setErrMsg('Error from the server')
            setSuccMsg('');
        }
    }
    async function cats() {
        try {
            const res = await fetch(apiUrl + "/api/dashboard/categories", {
                headers: { Authorization: `Bearer ${token}` }
            });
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

    async function handSubmit(e) {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', name);
        formData.append('price', price.toString());
        formData.append('description', description);
        formData.append('category_id', category.toString());

        if (newImage) {
            formData.append('image', newImage);
        }

        try {
            const res = await fetch(`${apiUrl}/api/dashboard/products/${productId}`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            });

            const result = await res.json();
            if (res.ok) {
                setSuccMsg(result.message || 'Successfully updated');
                setErrMsg('');
            } else {
                setSuccMsg('');
                setErrMsg(result.message || 'Failed to update the product');
            }
        } catch (err) {
            setSuccMsg('');
            setErrMsg(err.message || 'Failed to update the product');
        }
    }

    useEffect(
        () => {
            fetchProduct();
            cats();
        }
        , [])

    return (
        <>
            <div class="main-content container">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2>Edit Product</h2>
                </div>

                {/*Form*/}
                {errMsg && <ToastResponse message={errMsg} response={false} />}
                {succMsg && <ToastResponse message={succMsg} response={true} />}

                <div class="card shadow-sm">
                    <div class="card-body">
                        <form id="editForm" onSubmit={handSubmit}>
                            <div class="mb-3">
                                <label for="name" class="form-label">Product Name</label>
                                <input type="text" class="form-control" id="name" name="name" value={name} onChange={(e) => setName(e.target.value)} required />
                            </div>
                            <div class="mb-3">
                                <label for="description" class="form-label">Description</label>
                                <textarea class="form-control" id="description" name="description" value={description} onChange={(e) => setDescription(e.target.value)} rows="3" required></textarea>
                            </div>
                            <div class="mb-3">
                                <label for="price" class="form-label">Price</label>
                                <input type="number" step="0.01" class="form-control" id="price" value={price} onChange={(e) => setPrice(e.target.value)} name="price" required />
                            </div>
                            <div class="mb-3">
                                <label for="category_id" class="form-label">Category</label>
                                <select class="form-select" id="category_id" name="category_id" value={category} onChange={(e) => setCategory(e.target.value)} required>
                                    <option value="">Select a category</option>
                                    {Categories.map((cats) => (
                                        <option value={cats._id} >{cats.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div class="mb-3">
                                <label for="image" class="form-label">Replace Image</label>
                                <input type="file" class="form-control" id="image" name="image" accept="image/*" onChange={(e) => setNewImage(e.target.files[0])} />
                                <img id="preview-image" src={apiUrl + "/" + image} alt="Current Image" />
                            </div>
                            <button type="submit" class="btn btn-primary" >Save Changes</button>
                            <a href="/dashboard/products" class="btn btn-secondary ms-2">Cancel</a>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default editProduct