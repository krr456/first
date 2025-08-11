import axios from "axios";
import { useEffect, useState } from "react";
function AddressOne(){
    const [result,setR]=useState([])
    const [userid,setU]=useState(null)
    const getAddress=async ()=>{
        try{
            setU(localStorage.getItem("userid"))
            const res=await axios.post(`http://localhost:8083/GetAddress?userid=${userid}`);
            console.log(res.data)
            setR(res.data)
        }
        catch{
            
                console.log("No address found. Please add an address.")
            
        }


    }
    useEffect(()=>{
        getAddress()},[])
    return(
        <div className="card col-6 p-3">
            <div>
                {(result.length)!==0 &&(
                <div>{
                    result.map((item,ind)=>{
                        return(
                            <div className="card">
                                <h3 className="badge badge-primary text-wrap"style={{}} >Address: {ind+1}</h3>
                                <h6 ><strong>Name:</strong>{item.namee}</h6>
                                <h6><strong>Mobile no:</strong>{item.mobile}</h6>
                                <h6><strong>Locality:</strong>{item.locality}</h6>
                                <h6><strong>City:</strong>{item.city}</h6>
                                <h6><strong>Pincode:</strong>{item.pincode}</h6>

                            </div>
                        )
                    })
                }
                </div>
            )}
            
            {(result.length===0) && (
                <div>
                    <h5>No address found. Please add an address.</h5>
                </div>
            )}
            </div>
        </div>
    )
}
export default AddressOne;