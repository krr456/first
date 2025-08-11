import { useState } from "react";
import axios from "axios";
import { isValidEmail } from "./Regx";
import { useNavigate } from "react-router-dom";
function Login({switchToForget}){
    let[a,setA]=useState("modal ab")
    let[log,setL]=useState("")
    let[emailE,setE]=useState("")
    let[passE,setP]=useState("")
    const navigate = useNavigate();
    async function sub(e){
        e.preventDefault()
        let c=0
        if(!isValidEmail(emailE)){
            setE("Invalid Mail")
            c++;
        }
        if(document.getElementById("Password1").value.length<3){
            setP("Invalid Password")
            c++;
        }  
         if (c === 0) {
        const objj = { userName: emailE, password: passE };
        try {
            // Send the POST request
            const response = await axios.post("http://localhost:8083/Login", objj, {
                headers: { "Content-Type": "application/json" }
            });

            const result = response.data;
            console.log(result)
            // Check the result of the login attempt
            if (!isNaN(result)) {
                localStorage.setItem("user_id", parseInt(result));
                window.location = "/"; 
                // navigate("/");
                window.location.reload();

            } else if (result === "Wrong Password") {
                setL("You Entered Wrong Password");
            } else {
                setL("You Entered Wrong Credentials");
            }
        } catch (error) {
            console.error("Login failed:", error);
            setL("An error occurred. Please try again.");
        }
    }
    }
    return (
        <div>
            <li class="nav-item">
                <a class="nav-link" href="#" onClick={()=>{setA("modal bc")}}>Login</a>
            </li>
            <div class={a} tabIndex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Welcome Back!</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close"
                    onClick={()=>{setA("modal ab")}}
                    >
                    <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                    <form className="p-3">
                        <div class="form-group ">
                            <label for="exampleInputEmail1">Email address</label>
                            <input type="email" class="form-control" id="Email1" aria-describedby="emailHelp" onChange={(e) => setE(e.target.value)}/>
                            <div>{emailE}</div>
                            
                        </div>
                        <div class="form-group">
                            <label for="exampleInputPassword1">Password</label>
                            <input type="password" class="form-control" id="Password1" onChange={(e) => setP(e.target.value)}/>
                            <div>{passE}</div>
                        </div>
                        
                        <div>
                            <a href="#" onClick={switchToForget}>Forget PassWord</a>
                        </div>
                        <button type="submit" class="btn btn-primary" onClick={sub}>Login</button>
                        <br />
                        <div style={{color:"Red"}}><h4>{log}</h4></div>
                        <br />

                        <center><p>Do not have an account?<a href="#" onClick={()=>{setA("modal ab")}}>SignUp</a></p></center>

                    </form>
                </div>
            </div>
            </div>
        </div>
    )
}
export default Login;


