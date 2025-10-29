import { useState } from 'react';
import './App.css'
import Card from './card'
let x = Math.floor((Math.random() * 100) + 1);
let message;
function hello(props) {
    // if (x > 50) message = "Congratulation! You won"
    // else if (x < 50) message = "Sadly, You lost!"
    // else if (x == 50) message = "Congratulation! Lucky drop"

    x > 50 ? message = "Congratulation! You won" : "Sadly, You lost!";
    x == 50 && (message = "Congratulation! Lucky drop");

    const styling = {
        color: "red",
        fontSize: "15px"
    }

    const [isLogged, setisLogged] = useState(false)

    return (
        <>
            <h1> Hello, my name is: {props.user.name}!<br /> My birthday is: {props.user.date} </h1>
            {isLogged ? <h2>You are logged!</h2> : <h2>You have to log in to see the Gallery</h2>}
            <button onClick={() => { setisLogged(!isLogged) }}>{isLogged ? <span>Log out</span> : <span>Log in</span>}</button>
            {isLogged &&
                <div style={{ display: "flex" }}>
                    <Card image="https://loremflickr.com/400/300?random=1" title="Title 01" content="Content 01" date="2025-01-01" />
                    <Card image="https://loremflickr.com/400/300?random=2" title="Title 02" content="Content 02" date="2025-02-01" />
                    <Card image="https://loremflickr.com/400/300?random=3" title="Title 03" content="Content 03" date="2025-03-01" />
                </div>
            }
            <h1 style={styling}>Your number is: {x}, {message} </h1>

        </>
    )
}


export default hello

