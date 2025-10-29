import React, { useState } from "react";
import "./Card.css";

const Card = ({ image, title, content, date }) => {

    const [counter, setCounter] = useState(0)
    const [signature, setSignature] = useState('Your signature will be here.')

    function plus() {
        setCounter(counter + 1);
        handleLike()
    }
    function minus() { if (counter > 0) setCounter(counter - 1); handleLike() }
    function handleLike() { alert("Thank you for voting") }
    return (
        <div className="card">
            <input type="text" placeholder="Signature" onChange={(e) => { setSignature(e.target.value) }} />
            <h4>{signature}</h4>
            <img
                src={image}
                alt="Card"
                className="card-image"
            />
            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <p className="card-description">
                    {content}
                </p>
            </div>
            <h3>Date: {date}</h3>
            <div style={{ marginBottom: "10px" }}>
                <button style={{ marginRight: "10px" }} className="card-button" onClick={plus}>LIKE</button>
                <button className="card-button" onClick={minus}>DISLIKE</button>
            </div>
            LIKES: {counter}
        </div>
    );
};

export default Card;
