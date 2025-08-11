import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { SideBySideMagnifier } from 'react-image-magnifiers';
import Nav from "./Nav";
import { toast, ToastContainer } from "react-toastify";

function SingleProduct() {
    const { itemid } = useParams();
    const [product, setProduct] = useState(null);
    const[mainimage,setMain]=useState(null)
    const[stock,setStock]=useState();

    useEffect(() => {
        async function getProduct() {
            try {
                const res = await axios.get("https://dummyjson.com/products/" + itemid);
                setProduct(res.data);
                setMain(res.data.images[0])
                console.log(res.data)
            } catch (error) {
                console.error("Error fetching product:", error);
            }
        }
        getProduct();
    }, [itemid]);

    async function add() {
        if (stock > product.stock) {
            toast.error("Stock not available", { position: 'top-center' });
        } else {
            toast.success("Stock Available", { position: 'top-center' });
            const id = localStorage.getItem("user_id");
            const obj = { userid: id, productid: product.id };
            const result = await axios.post('http://localhost:8083/AddToCart', obj);
            console.log(result.data);
        }
    }



    return (
        <div>
            <Nav />
            <div className="row">
            {
                product != null &&(
                <div>
                        <div className="row">
                        <div className="col-3">
                            {
                                product.images.map((img)=>{
                                    return(
                                        <img src={img} className="image-thumbnail" style={{height:"200px", width:"200px"}} onMouseOver={()=>{setMain(img)}}/>
                                    )
                                })
                            }
                        </div>
                        <div className="col-6 ">
                                <SideBySideMagnifier
                                    imageSrc={mainimage}
                                    largeImageSrc={mainimage}
                                    zoomPosition="right"
                                    zoomContainerBorder="1px solid #ccc"
                                    zoomContainerBoxShadow="0 4px 8px rgba(0,0,0,0.3)"
                                    style={{ width: '400px', height: '400px' }}
                                />
                                <div className="row mt-1">
                                    <h3>{product.title}</h3>
                                    <p>{product.description}</p>
                                    <h5>Brand: {product.brand}</h5>
                                    <h5 className="w-100">Rating :  {product.rating} <i className="bi bi-star-fill text-warning"></i></h5>
                                    <h6>Price: $<span className="h2">{product.price}</span></h6>
                                    <br/><br/>     
                                    <button className="btn btn-warning mt-3 w-100" onClick={()=>{add()}}>
                                    <i className="bi bi-cart-plus"></i> Add to Card
                                    </button>
                                <ToastContainer />                       
                                </div>
                            </div>
                            <div className="col-3">
                        
                            </div>
                </div>
                
                
                </div>
               )
            }
        </div>
        
        </div>
    );
}

export default SingleProduct;
