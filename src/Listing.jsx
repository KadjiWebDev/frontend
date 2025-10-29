function listing() {

    const dataList = [
        { name: "Apple", type: "Fruit", price: 150 },
        { name: "Potatos", type: "Veg", price: 200 },
        { name: "Tomatos", type: "Veg", price: 300 },
        { name: "Strawberry", type: "Fruit", price: 100 },
    ];

    const fruitFilter = dataList.filter(item => item.type === "Fruit");
    console.log("Filtered Fruits:", fruitFilter);

    const nameList = dataList.map(item => item.name);
    console.log("Names:", nameList);

    const totalPrice = dataList.reduce((sum, item) => sum + item.price, 0);
    console.log("Total Price:", totalPrice);

    return (
        <>
            <h3>Check the console for output</h3>
        </>
    );
}

export default listing;
