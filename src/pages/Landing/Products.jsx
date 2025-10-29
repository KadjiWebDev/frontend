import ProductTable from "../../components/ProductTable"

function Products() {
    return (

        <>
            <div class="main-content container">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2>My Products</h2>
                    <a href="/dashboard/add-product">
                        <button class="btn btn-primary">Add Product</button>
                    </a>
                </div>
                <ProductTable />
            </div>
        </>
    )
}
export default Products