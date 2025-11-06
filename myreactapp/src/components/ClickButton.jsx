function ClickButton(){
    const handleClick = () => {
        alert("Button clicked!");
    };
    return (
        <div id = "clickButton Container">
            <button id = "clickButton" onClick={handleClick}>Click Me!</button>
        </div>
    );
}
export default ClickButton;