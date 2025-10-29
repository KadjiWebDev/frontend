// src/routes/DashboardRoutes.jsx
import { Route } from 'react-router-dom';
import SideBar from '../components/SideBar/SideBar';
import AddProduct from '../pages/Dashboard/Products/addProducts';
import EditProduct from '../pages/Dashboard/Products/editProduct';
import Orders from '../pages/Dashboard/Orders/Orders';
import Products from '../pages/Landing/Products';
import Statistics from '../pages/Dashboard/Statistics/Statistics';

function DashboardRoutes({ Logged }) {
    return (
        <Route path="/dashboard" element={<SideBar />}>
            <Route index element={<Statistics Logged={Logged} />} />
            <Route path="products" element={<Products Logged={Logged} />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="edit-product" element={<EditProduct />} />
            <Route path="orders" element={<Orders />} />
        </Route>
    )
};

export default DashboardRoutes;
