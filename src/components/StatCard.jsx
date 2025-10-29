function StatCard({ color, title, cardId, value }) {
    return (
        <>
            <div className="col-md-3">
                {/*primary, secondary , info, danger, warning , success,error*/}
                <div className={`card text-white bg-${color} shadow-sm`}>
                    <div className="card-body">
                        <h5 className="card-title">{title}</h5>
                        <p className="card-text fs-4" id={cardId}>{value}</p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default StatCard