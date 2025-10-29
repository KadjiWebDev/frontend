import { useEffect, useState } from "react";
import ToastResponse from "../../../components/ToastResponse";
import OrderStat from "../../../components/OrderStat";

function Orders() {
    const map = {
        "Pending": "warning",
        "Confirmed": "primary",
        "Shipped": "info",
        "Delivered": "success"
    };

    const token = localStorage.getItem('token');
    const apiUrl = import.meta.env.VITE_API_URL;

    const [orders, setOrders] = useState([]);
    const [succMsg, setSuccMsg] = useState('');
    const [errMsg, setErrMsg] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 5;

    useEffect(() => {
        fetchOrders();
    }, []);

    async function fetchOrders() {
        try {
            const res = await fetch(apiUrl + "/api/dashboard/orders", {
                headers: { "Authorization": `Bearer ${token}` }
            });
            const response = await res.json();
            if (res.ok) {
                setOrders(response);
            } else {
                setErrMsg(response.message || 'Error while loading the orders');
            }
        } catch (err) {
            setErrMsg('Error from the server');
        }
    }

    async function changeStatus(id, newStatus) {
        if (!confirm('Do you really want to change order: ' + id + ' status to ' + newStatus)) return;
        try {
            const res = await fetch(`${apiUrl}/api/dashboard/orders/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });
            if (res.ok) {
                setSuccMsg('Order status Updated successfully');
                fetchOrders();
            } else {
                setErrMsg('Error while updating the status');
            }
        } catch (err) {
            setErrMsg('Error from the server');
        }
    }

    const filteredOrders = orders.filter(order => {
        const search = searchTerm.toLowerCase();
        return (
            order.productId?.name?.toLowerCase().includes(search) ||
            order.buyerName?.toLowerCase().includes(search) ||
            order.wilaya?.toLowerCase().includes(search) ||
            order.status?.toLowerCase().includes(search)
        );
    });

    function exportToCSV() {
        const headers = ["Product Name", "Buyer Name", "Wilaya", "Status"];
        const rows = filteredOrders.map(order => [
            order.productId?.name || "",
            order.buyerName || "",
            order.wilaya || "",
            order.status || ""
        ]);

        const csvContent = [
            headers.join(","),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        let today = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")
        const fileName = "orders-" + today + ".csv"
        link.setAttribute("download", fileName);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }


    // Pagination calculations based on filteredOrders
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    const paginatedOrders = filteredOrders.slice(
        (currentPage - 1) * ordersPerPage,
        currentPage * ordersPerPage
    );

    const renderPagination = () => {
        const buttons = [];
        for (let i = 1; i <= totalPages; i++) {
            buttons.push(
                <li className={`page-item ${i === currentPage ? 'active' : ''}`} key={i}>
                    <button className="page-link" onClick={() => setCurrentPage(i)}>{i}</button>
                </li>
            );
        }
        return buttons;
    };

    const totalOrders = orders.length;
    const pendingOrders = orders.filter(order => order.status === "Pending").length;
    const confirmedOrders = orders.filter(order => order.status === "Confirmed").length;
    const shippedgOrders = orders.filter(order => order.status === "Shipped").length;
    const deliveredOrders = orders.filter(order => order.status === "Delivered").length;

    return (
        <div className="main-content container">
            <h2 className="mb-4">My Orders</h2>

            <OrderStat color="secondary" label="Total Orders" count={totalOrders} />
            <div className="row mb-3">
                <OrderStat color="warning" label="Pending" count={pendingOrders} />
                <OrderStat color="primary" label="Confirmed" count={confirmedOrders} />
                <OrderStat color="info" label="Shipped" count={shippedgOrders} />
                <OrderStat color="success" label="Delivered" count={deliveredOrders} />
            </div>

            <div className="card shadow-sm">
                <div className="card-body">
                    <div className="d-flex justify-content-end mb-3">
                        <button className="btn btn-sm btn-outline-success" onClick={exportToCSV}>
                            Export CSV
                        </button>

                        <input
                            type="text"
                            className="form-control form-control-sm w-50"
                            placeholder="Search orders (product, buyer, wilaya, status)..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1); // Reset to page 1 on new search
                            }}
                        />
                    </div>

                    <div className="table-responsive">
                        <table className="table table-striped align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>ID</th>
                                    <th>Product Name</th>
                                    <th>Buyer Name</th>
                                    <th>Wilaya</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {errMsg && (
                                    <tr>
                                        <td colSpan={6}>
                                            <ToastResponse message={errMsg} response={false} />
                                        </td>
                                    </tr>
                                )}
                                {paginatedOrders.map(order => {
                                    const coloring = map[order.status];
                                    return (
                                        <tr key={order._id}>
                                            <td>{order._id}</td>
                                            <td>{order.productId?.name}</td>
                                            <td>{order.buyerName}</td>
                                            <td>{order.wilaya}</td>
                                            <td><span className={`badge bg-${coloring}`}>{order.status}</span></td>
                                            <td>
                                                <select className="form-select form-select-sm"
                                                    onChange={(e) => changeStatus(order._id, e.target.value)}>
                                                    <option selected disabled>Change Status</option>
                                                    <option value="Pending">Pending</option>
                                                    <option value="Confirmed">Confirmed</option>
                                                    <option value="Shipped">Shipped</option>
                                                    <option value="Delivered">Delivered</option>
                                                </select>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <nav>
                        <ul className="pagination justify-content-center mt-3">
                            {renderPagination()}
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );
}

export default Orders;
