import { useEffect, useRef, useState } from "react";
import Nav from "./Nav";
import axios from "axios";
import AddressOne from "./AddressOne";

function Address(){
    let[name1,setName]=useState('');
    let[mob1,setMob]=useState('');
    let[loc1,setLoc]=useState('');
    let[pincode1,setPin]=useState('');
    let[city1,setCity]=useState('');
    const formRef = useRef(null)

    // let[result,setResult]=useState(null)
        const getAddress = async (lat, lng) => {
                    try {
                        const response = await axios.get('https://nominatim.openstreetmap.org/reverse', {
                        params: {
                            lat: lat,
                            lon: lng,
                            format: 'jsonv2'
                        },
                        headers: {
                            'Accept-Language': 'en',
                        }
                        });
                        const result=response.data.address
                        console.log(response.data.display_name)
                        document.getElementById("city").value=result.state_district
                        document.getElementById("pincode").value=result.postcode
                        document.getElementById("loc").value=response.data.display_name;
                        setCity(result.state_district);
                        setPin(result.postcode);
                        setLoc(response.data.display_name);


                        console.log(response.data)
                    } catch (error) {
                        console.error('Error:', error);
                    }
                    };
        async function post(e){
            e.preventDefault()
            const idd=localStorage.getItem("userid");
            const obj={id:idd,name:name1,mobile:mob1,city:city1,locality:loc1,pincode:pincode1}
            const ans= await axios.post("http://localhost:8083/Address",obj);
            console.log(obj)
            console.log(ans)
            if (formRef.current) {
            formRef.current.reset(); // This will clear the entire form
        }
            setName('');
            setMob('');
            setLoc('');
            setPin('');
            setCity('');

        }
        function geo(){
            if(navigator.geolocation){
                navigator.geolocation.getCurrentPosition((p)=>{
                    console.log(p.coords.latitude,p.coords.longitude)
                    getAddress(p.coords.latitude,p.coords.longitude)
                },()=>{
                    alert("Permission Denied")
                })

            }
            else{
                alert("Geolocation not support")
            }
        }

    return (
        <div>
            <Nav />
        <div className="row">
           
            <div className="card col-6 p-3">
                <h5 className="text-primary small p-2">Add New Address</h5>
                <button className="btn btn-primary" onClick={geo}><i className="bi bi-crosshair"></i>Use Current Location</button>
                <br/>
                <hr/>
                <div >
                    <form ref={formRef} className="card-body rounded" style={{border:"1px solid black"}} onSubmit={post}>
                        <input type="text" placeholder="Name" className="form-control rounded-pill" id="name" onChange={(e) => setName(e.target.value)} required/><br/>
                        <input type="text" placeholder="Mobile no." className="form-control rounded-pill" id="mobile" onChange={(e) => setMob(e.target.value)} required/><br/>
                        <input type="text" placeholder="Locality" className="form-control rounded-pill" id="loc"onChange={(e) => setLoc(e.target.value)} required/><br/>
                        <input type="text" placeholder="City" className="form-control rounded-pill" id="city" onChange={(e) => setCity(e.target.value)} required/><br/>
                        <input type="text" placeholder="Pincode" className="form-control rounded-pill" id="pincode" onChange={(e) => setPin(e.target.value)} required/><br/>
                        <input type="submit" value="Add Address" className="btn btn-info"/>

                    </form>
                </div>
                

            </div>
            <AddressOne />
        </div>
        </div>
    )
}
export default Address;