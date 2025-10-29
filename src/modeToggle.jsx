import { useState, useEffect } from 'react';

function ModeToggle() {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        document.body.style.backgroundColor = darkMode ? '#121212' : '#ffffff';
        document.body.style.color = darkMode ? '#ffffff' : '#000000';
        console.log("darkMode: " + darkMode)
    }, [darkMode]);

    return (
        <label className="switch">
            <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
            />
            <span className="slider"></span>
        </label>
    );
}

export default ModeToggle;
