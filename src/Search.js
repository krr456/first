import axios from "axios";
import { useState } from "react";

function Search(){
    var[arr,setA]=useState([])
    async function go(e){
        var res =await axios.get(`https://dummyjson.com/products/search?q=${e.target.value}`)
        let product=res.data.products
        const query=e.target.value.toLowerCase();
            const result=product.filter(it=>it.title.toLowerCase().includes(query))
            setA(result)
        
        
    }
    function ab(i){
        console.log(i)
        window.location.href=`/List?keyword=${i}`
    }
    return(
        <div class="input-group ">
            <button class="btn btn-outline-secondary dropdown-toggle rounded-pill" type="button" data-bs-toggle="dropdown" aria-expanded="false">Dropdown</button>
                
                <input type="text" class="form-control rounded-pill" placeholder="Search " aria-label="Text input with 2 dropdown buttons" onChange={go} />
                
                {(arr.length!==0)&&
                    (<div id="items">{
                        arr.map((item,ind)=>{
                            return(
                                <div id="ser" key={ind} onClick={()=>{ab(item.title)}}>
                                    <i className="bi bi-search"></i>
                                     {item.title}
                                     <br/>
                                </div> 
                            )
                        })
                    }
                    </div>
                    )}
                </div>
    )
}
export default Search;