import { useState } from "react";
import Login from "./Login";
import Forget from "./Forget";

function Auth() {
    const [view, setView] = useState("login");

    return (
        <div>
            {view === "login" && <Login switchToForget={() => setView("forget")} />}
            {view === "forget" && <Forget switchToLogin={() => setView("login")} />}
        </div>
    );
}
export default Auth;
