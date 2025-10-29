import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import StatCard from "../../../components/StatCard";
import StatChart from "../../../components/StatChart";

function Statistics({ Logged }) {
    // const navigate = useNavigate();

    // useEffect(() => {
    //     if (!Logged) navigate('/login')
    // },[Logged])

    return (
        <>
            <div class="main-content container">
                <h2 class="mb-4">Dashboard Overview</h2>
                <div class="row g-4 mb-4">
                    <StatCard color="primary" title="Users" cardId="userId" value="123" />
                    <StatCard color="success" title="Sales" cardId="SaleId" value="456" />
                    <StatCard color="warning" title="Revenue" cardId="RevenueId" value="$12,345" />
                    <StatCard color="danger" title="Returns" cardId="returnId" value="5" />
                </div>
                <StatChart />
            </div>

        </>
    )
}
export default Statistics