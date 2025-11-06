import React,{useState} from 'react';
function LoginControl() {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);

    const handleLoginClick = () => {
        setIsLoggedIn(true);
    };
    const handleLogoutClick = () => {
        setIsLoggedIn(false);
    };

    return (
        <div>
            {isLoggedIn ? (
                <div>
                    <p>Welcome back!</p>
                    <button onClick={handleLogoutClick}>Logout</button>
                </div>
            ) : (
                <div>
                    <p>Please log in.</p>
                    <button onClick={handleLoginClick}>Login</button>
                </div>
            )}
        </div>
    );
}
export default LoginControl;