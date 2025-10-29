import { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

function StatChart() {
    const chartRef = useRef(null); // Create a ref for the canvas
    const chartInstanceRef = useRef(null); // Optional: store Chart instance to destroy later

    useEffect(() => {
        if (chartRef.current) {
            const ctx = chartRef.current.getContext("2d");
            chartInstanceRef.current = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Sales',
                        data: [120, 190, 300, 250, 320, 400],
                        backgroundColor: 'rgba(54, 162, 235, 0.2)',
                        borderColor: 'rgba(54, 162, 235, 1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.3
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }

        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
        };
    }, []);

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h5 className="card-title">Monthly Sales</h5>
                <canvas ref={chartRef} height="100"></canvas>
            </div>
        </div>
    );
}

export default StatChart;
