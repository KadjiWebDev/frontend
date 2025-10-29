function ToastResponse({ message, response }) {

    function ShowToast(message, response) {
        // Execution Logic
    }

    return (
        <>
            {
                response
                    ?
                    <div id="success" class="alert alert-success hidden" >{message}</div>
                    :
                    <div id="error" class="alert alert-danger hidden" >{message}</div>
            }
        </>
    )
}
export default ToastResponse