import axios from "axios";
import { useState } from "react";
import Update from "./Update";
// import {setU} from "./Update"
function Forget({switchToLogin}){
    let[a,setA]=useState("modal bc")
    async function met(){
        var obj={email:""};
        obj.email=document.getElementById("exampleInputEmail1").value;
        var response=await axios.post("http://localhost:8083/forget",obj)
        console.log(response.data)
        var ans=response.data
        // if(ans){
        //     localStorage.setItem("user_id",ans)
        //     setA("modal ab");
            
        // }

    }
    return(
    <div>
        <div class={a} tabIndex="-1">
            <div className="modal-dialog">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Welcome Back!</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close" onClick={()=>{
                        setA("modal ab");
                        switchToLogin();
                        }}>
                    <span aria-hidden="true">&times;</span>
                    </button>
                </div>
        <form className="p-3">
                        <div class="form-group ">
                            <label for="exampleInputEmail1">Your Email</label>
                            <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>  
                        </div>
                        
                        <button type="submit" className="btn btn-warning btn-lg" onClick={met}>Recovery Password </button>
                        <center><p>Remember your password?<a href="#" onClick={switchToLogin}>Login</a></p></center>

                    </form>
                     </div>
            </div>
            </div>
    </div>
    )
}
export default Forget;