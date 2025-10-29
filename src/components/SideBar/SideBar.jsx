import { Outlet } from "react-router-dom"

function SideBar() {
    return (
        <>
            <div class="sidebar">
                <a href="/dashboard">Dashboard</a>
                <a href="/dashboard/products">My Products</a>
                <a href="/dashboard/orders">My Orders</a>
            </div>
            <Outlet />
        </>
    )
}
export default SideBar