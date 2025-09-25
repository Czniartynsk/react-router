export function Login(){
    return (
        <div className="box-login">
            <h1>Login</h1>

            <div>
                <div className="input-wrapper">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="password"/>
                </div>

                <div className="input-wrapper">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password"/>
                </div>
            </div>
        </div>
    )
}