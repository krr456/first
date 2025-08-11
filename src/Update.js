import { useState } from "react";
import axios from "axios";
function Update(){
    let[u,setU]=useState("modal ab");
    let[v,setV]=useState("");
    var obj={id:"",password:""}
    async function Up(e){
        e.preventDefault();
        let aa=document.getElementById("aa").value
        let bb=document.getElementById("bb").value
        if(aa==="" || bb===""){
            setV("Please Enter the password");
        }
        else if (aa!==bb){
            setV("Once Check Your Password");
            console.log("Verify your Password")
        }
        else{
                obj.id=window.localStorage.getItem("user_id");
                obj.password=aa 
                try{
                    
                    var res = await axios.post("http://localhost:8083/Update",obj)
                    setV("Password Changed");
                    
                }
                catch{
                    console.log("Error");
                    setV("Some thing error happen");
                }
               
        }
        
    }
    return(
        <div>
            {
            (v==="Password Changed")&&
                <div>
                    <li class="nav-item">
                <a class="nav-link" href="#" onClick={()=>{setU("modal bc")}}>Update Password</a>
            </li>
            <div class={u} tabIndex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Welcome to Update Password</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close"
                    onClick={()=>{setU("modal ab");setV("");}}
                    >
                    <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <br/>
                    <h5 className="p-2 mb-2 bg-success text-white">Password Changed</h5>
                    <br/>
                    {/* <p>if you want change Password<a href="#" onClick={()=>{setV("");
                        document.getElementById("aa").value="";
                        document.getElementById("aa").value="";
                    }}>Update</a></p> */}
                </div>
                <br/>
            </div>
            </div>
                </div>
            }
            {
                (v!=="Password Changed")&&
                <div>
                    <li class="nav-item">
                <a class="nav-link" href="#" onClick={()=>{setU("modal bc")}}>Update Password</a>
            </li>
            <div class={u} tabIndex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Welcome to Update Password</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close"
                    onClick={()=>{setU("modal ab")}}
                    >
                    <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                    <form className="p-3">
                        <input type="text" placeholder="Enter Password" id="aa"/><br/>
                        <input type="text" placeholder="ReEnter Password" id="bb"/><br/>
                        <div style={{color:"red"}}>{v}</div><br/>
                        
                        <input type="submit" value="Change" className="btn btn-warning" onClick={Up}/>
                    </form>
                </div>
            </div>
            </div>
                </div>
            }
        </div>

    )
}
export default Update;