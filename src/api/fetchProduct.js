async function fetchProduct(productId = "") {

    const apiUrl = import.meta.env.VITE_API_URL
    const res = await fetch(apiUrl + '/api/marketplace/' + productId);
    const data = await res.json()
    if (res.ok)
        return data
    return false

}
export default fetchProduct