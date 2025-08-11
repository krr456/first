import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Nav from "./Nav";

function List(){
    let[arr,setA]=useState()
    var par=new URLSearchParams(window.location.search)
    var s=par.get('keyword')
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        let ab = async () => {
            try {
                const res = await axios.get("https://dummyjson.com/products/search?q=phone");
                setA(res.data.products); 
                setLoading(false);
            } catch (error) {
                console.error("Error fetching data:", error);
                setLoading(false);  
            }
        };
        ab();
    }, []); 
    if (loading) {
        return <div>Loading...</div>; 
    }

    async function add(productid){
        const id=localStorage.getItem("user_id")
        const obj={userid:id,productid:productid}
        var result=await axios.post('http://localhost:8083/AddToCart',obj)

    }
    return(
        <>
            {<Nav/>}
        <div className="ms-3 me-3">
            {
            arr.map((item,ind)=>{
                return(
                    <div className="card" key={ind} style={{margin:"10px 50px" , borderRadius:"30px" , border:"1px solid black"}}>
                        <div className="row g-0">
                                <a href={`/SingleProduct/${item.id}`}>
                                <div className="col-4">
                                    <img src={item.thumbnail} />
                                </div>
                                </a>
                                 <div class="col-6">
                                <div class="card-body">
                                   <h3 class="card-title title"><a href={`/SingleProduct/${item.id}`}>{item.title}</a> </h3>
                                    <h6 className="card-text">{item.rating}*</h6>
                                    <h4 className="card-title">$ {item.price}</h4>
                                    <p class="card-text">{item.description}</p>
                                    <br/>
                                    <button className="btn btn-warning rounded-pill ml-5" onClick={()=>{add(ind)}}>Add to Card</button>
                                </div>
                                </div>
                        </div>

                    </div>
                )
            })
        }
            
        </div>
        </>
    )
}
export default List;