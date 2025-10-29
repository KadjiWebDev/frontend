import { useEffect } from "react"
function Message() {
    useEffect(() => {
        console.log("Ringing")
        console.log("The call answered");
        return () => {
            console.log("Hang up!");
        };
    });


    return <h2>You are on call.</h2>;
}
export default Message