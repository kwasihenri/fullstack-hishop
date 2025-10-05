import React, { useEffect, useState } from 'react'
import "./Home.css"
import { faBagShopping, faChainBroken, faEdit, faShop, faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Home = () => {
    const serverURL = "http://localhost:3000";
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editProduct, setEditProduct ] = useState([]);
    const [editModalOpened, setEditModalOpened ] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);

    const perPage = 5;

    const fetchProducts = async (page) => {
        setLoading(true);
        setCurrentPage(page);
        const offset = (page - 1) * perPage;
        try {
            const res = await fetch(serverURL + `/products/${offset}/${perPage}`
            );
            const data = await res.json();
            setProducts(data.products);
            setTotalProducts(data.total);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    const removeProduct = async (productId) =>{
        try{
            const response = await fetch(serverURL+"/products/"+productId, {method: "DELETE"});
            const data = await response.json();
            if(data.message){
                alert("deletion unsuccessfull")
            }else{
                setProducts(products.filter(prod=>prod.id!=productId));
                if(products.length-1==0){
                    currentPage==totalPages?fetchProducts(currentPage-1):fetchProducts(currentPage);
                }else{
                    console.log(products.length);
                }
            }
        }catch(err){
            console.error(err);
        }
    }
    const openEditModal = (productId) => {
        setEditModalOpened(true);

        setEditProduct(products.find((prod=>prod.id==productId)));
    }
    const updateProduct = async ()=>{
        const productId = editProduct.id;
        const response = await fetch(serverURL+"/products/"+productId, {method: "PUT", data: editProduct});
        // const data = await response.json();
        // console.log(data);
        console.log(response);
    }
    useEffect(()=>{
        // console.log("rerender modal");
        document.getElementById("prod-name").value = editProduct.name || "name";
        document.getElementById("prod-price").value = editProduct.price || 0.00 ;
        document.getElementById("prod-category").value = editProduct.category || "category";
        // document.getElementById("prod-stock").value = editProduct.name;
    }, [editProduct]);

    useEffect(() => {
        fetchProducts(currentPage);
    }, [currentPage]);

    const totalPages = Math.ceil(totalProducts / perPage);

    return (

        <>
            <header>
                <FontAwesomeIcon className="shop-icon" icon={faShop} />
                <h1>Welcome to HiShop</h1>
            </header>
            
            <main className={editModalOpened? "": "scrollable"}>
                <div className="edit-modal" style={editModalOpened? {display: "block"}: {display: "none"}}>
                    <form onSubmit={(e)=>e.preventDefault()} className="edit-form">
                        <input onChange={(e)=>setEditProduct((prev)=>{return {...prev, name: e.target.value}})} id="prod-name" type="text" placeholder="name" defaultValue="product name" />
                        <input onChange={(e)=>setEditProduct((prev)=>{return {...prev, price: e.target.value}})} id="prod-price" type="number" step={0.01} placeholder="price" defaultValue={0.00} />
                        <select onChange={(e)=>setEditProduct((prev)=>{return {...prev, inStock: e.target.value}})} id="prod-stock">
                            <option defaultValue={editProduct.inStock}>{editProduct.inStock? "Instock": "Out of stock"} </option>
                            <option value={!editProduct.inStock}>{!editProduct.inStock? "Instock": "Out of stock"} </option>
                        </select>
                        <input onChange={(e)=>setEditProduct((prev)=>{return {...prev, category: e.target.value}})} id="prod-category" type="text" placeholder="category" defaultValue="product category" />
                        <button onClick={()=>updateProduct()} type="submit">Update Product</button>
                    </form>
                </div>
                {loading?(
                    <section className="loader-container">
                        <div className="loader2"></div>
                        <p>loading items...</p>
                    </section>
                ):(
                    <section className="all-products">
                        <div className="products">
                            {
                                products.length==0?
                                (
                                    <div className="empty-products">
                                        <FontAwesomeIcon className="fa-icon" icon={faChainBroken}/>
                                        <p>Oops, Something might be wrong</p>
                                        <p>Products Are Currently empty</p>
                                    </div>
                                ):
                                products.map((product)=>{
                                    return (
                                        <div className="product-card" key={product.id}>
                                            <div className="product-image">
                                                <img src="#" alt={product.name} />
                                            </div>
                                            <h3 className="product-name">{product.name}</h3>
                                            <p className="product-price">Ghc{product.price}</p>
                                            {product.inStock?(
                                                <p className="product-stock in-stock">in stock</p>
                                            ):(
                                                <p className="product-stock out-of-stock">out of stock</p>
                                            )}
                                            <div className="product-actions">
                                                <button onClick={()=>removeProduct(product.id)} style={{backgroundColor: "orange"}} className="btn delete"><FontAwesomeIcon icon={faTrash}/></button>
                                                <button onClick={()=>openEditModal(product.id)} style={{backgroundColor: "green"}} className="btn edit"><FontAwesomeIcon icon={faEdit}/></button>
                                                <button style={{backgroundColor: "#233223"}} className="btn add-to-cart"><FontAwesomeIcon icon={faBagShopping}/></button>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    
                        <div className="pages-box">
                            {
                                Array.from({length: totalPages}, (_,i)=>i+1).map((page)=>(
                                    <button 
                                    key={page}
                                    onClick={()=>setCurrentPage(page)}
                                    className={page==currentPage?"active":""}
                                    >{page}</button>
                                ))
                            }
                        </div>
                    </section>
                )}
                
                

            </main>

            <footer>
                all rights reserved | &copy;{new Date().getFullYear()} | DevRen Software Solutions
            </footer>
        </>

    )
}

export default Home