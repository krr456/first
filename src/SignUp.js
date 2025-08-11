import { useState } from "react";
import { isValidEmail,isValidMobile } from "./Regx1";
import axios from "axios";
import Auth from "./Auth";
import Nav from "./Nav";
function SignUp(){
    let[a,setA]=useState("modal ab")
    let[emailE,setE]=useState()
    let[passE,setP]=useState()
    let[mobE,setM]=useState()
    let obj={name:"",mobile:"",mail:"",password:""}
        async function sub(e){
        let f=0;
        console.log(document.getElementById("Emaill1").value)
            e.preventDefault()
            if(!isValidEmail(document.getElementById("Emaill1").value.trim())){
                f+=1;
                setE("Invalid Mail")
            }
            
            if(document.getElementById("Passwor1").value.length<3){
                setP("Invalid Password")
                f+=1
            }  
            if(!(isValidMobile(document.getElementById("Mobil1").value))){
                setM("Invalid Number")
                f+=1
            }
            if(f===0){
                obj.name=document.getElementById("Nam1").value
                obj.mail=document.getElementById("Emaill1").value
                obj.mobile=document.getElementById("Mobil1").value
                obj.password=document.getElementById("Passwor1").value
                console.log(obj)
                try{
                    
                    var res = await axios.post("http://localhost:8083/Signup",obj)
                    if(res.data){
                    console.log(res.data)
                }
                if(parseInt(res.data)){
                    localStorage.setItem("user_id",res.data)
                    window.location="/"
                setA("modal ab")
                {<Nav />}
                }
                
                    
                }
                catch{
                    console.log("Error")
                }
                
                
            }
        }
    return (
        
        <div>
            <li class="nav-item">
                <a class="nav-link" href="#" 
                onClick={()=>{setA("modal bc")}}
                >Signup</a>
            </li>
            <div class={a} tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Welcome Software Schools</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close"
                    onClick={()=>{setA("modal ab")}}
                    >
                    <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                    <form className="p-3" onSubmit={sub}>
                        <div class="form-group ">
                            <label >Name</label>
                            <input type="text" class="form-control" id="Nam1" aria-describedby="emailHelp"/>
                            
                            
                        </div>
                        <div class="form-group">
                            <label >Mobile</label>
                            <input type="text" class="form-control" id="Mobil1"/>
                            <div style={{color:"red"}}>{mobE}</div>
                        </div>
                        <div class="form-group ">
                            <label for="exampleInputEmail1">Email </label>
                            <input type="email" class="form-control" id="Emaill1" aria-describedby="emailHelp"/>
                            <div style={{color:"red"}}>{emailE}</div>
                        </div>
                        <div class="form-group">
                            <label >Password</label>
                            <input type="password" class="form-control" id="Passwor1"/>
                        </div>
                            <div style={{color:"red"}}>{passE}</div>
                        <input type="submit" value="SignUp"class="btn btn-warning"/>
                        <center><p>Do not have an account?<a href="#" onClick={()=>{setA("modal ab")}}>Login</a></p></center>

                    </form>
                </div>
            </div>
            </div>
        </div>
    )
}

export default SignUp;