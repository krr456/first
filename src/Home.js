import axios from "axios";
import { useEffect, useState } from "react";
import Nav from "./Nav";
function Home(){
    let[products,setProducts]=useState([])
    useEffect(()=>{
        var pro=async ()=>{
            var res=await axios.get('https://dummyjson.com/products')
            // console.log(res.data.products)
            setProducts(res.data.products)
        }
        pro();
    },[])

    return(
        <div>
            <Nav />
            {/* {window.location.clear()} */}
            <div className="row home" >
                {products.map((item)=>{
                    return(
                        <div className="card col-2 ml-1 p-2" style={{width:"18rem"}}>
                        <img className="card-img-top" src={item.thumbnail}/>
                        <div >
                            <h4>{item.title}</h4>
                            <p className="card-text">{item.description}</p>
                            <h5 className="card-subtitle">Price:{item.price}</h5>
                            <h4 className="card-subtitle">{item.rating}</h4>
                            <br/>
                            <a href="#" className="btn btn-primary">Add to Cart</a>
                        </div>
                    </div>
                    )
                })}
            
            </div>
            

        </div>
    )
}
export default Home;