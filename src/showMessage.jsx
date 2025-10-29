import { useState } from 'react';
import HeadMessage from './HeadMessage'

function showMessage() {
    const [showMessage, setShowMessage] = useState(true);

    return (
        <div>
            <button onClick={() => setShowMessage(!showMessage)}>
                {showMessage ? "End the call" : "Answer the call"}
            </button>
            {showMessage && <HeadMessage />}
        </div>
    );
}

export default showMessage;
