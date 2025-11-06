function GreetUser(){
    const greet = (name) => {
        alert('Hello, $(name)')
    };
    return (
        <div id="greetUserContainer">
            <button id="gretJohnButton" onClick={() => greet('bunty')}>
                Greet Bunty
            </button>
            <button id="greetJaneButton" onClick={() => greet('jane')}>
                Greet Jane
            </button>
        </div>
    );
}   
export default GreetUser;