function TextInput({ value, setValue, type }) {
    return (
        <>
            <input
                type={type}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Enter your name"
            />
        </>
    );
}

export default TextInput;
