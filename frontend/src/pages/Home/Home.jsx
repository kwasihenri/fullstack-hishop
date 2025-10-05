import React, { useEffect, useState } from 'react'
import "./Home.css"
import { faShop } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Home = () => {
    const serverURL = "http://localhost:3000";
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);

    const perPage = 5;

    const fetchProducts = async (page) => {
        setLoading(true);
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
            <main>
                <section className="all-products">
                    {loading ? (
                        <div className="loader-container">
                            <div className="loader"></div>
                            <p>Loading products...</p>
                        </div>
                    ) : (
                        products.map((product) => (
                            <div key={product.id} className="product-card">
                                <div className="product-image">
                                    <img
                                        // src={`https://via.placeholder.com/150?text=${encodeURIComponent(
                                        //     product.name
                                        // )}`}
                                        src="https://picsum.photos/seed/picsum/150/150"
                                        alt={product.name}
                                    />
                                </div>
                                <div className="product-info">
                                    <h3 className="product-name">{product.name}</h3>
                                    <p className="product-category">{product.category}</p>
                                    <p className="product-price">Ghc{product.price.toFixed(2)}</p>
                                    <p
                                        className={`product-stock ${product.inStock ? "in-stock" : "out-of-stock"
                                            }`}
                                    >
                                        {product.inStock ? "In Stock ✅" : "Out of Stock ❌"}
                                    </p>
                                </div>
                                <button
                                    className="buy-button"
                                    disabled={!product.inStock}
                                    onClick={() => alert(`Buying ${product.name}`)}
                                >
                                    {product.inStock ? "Buy Now" : "Unavailable"}
                                </button>
                            </div>
                        ))
                    )}
                </section>

                <div className="pages-box">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={currentPage === page ? "active" : ""}
                        >
                            {page}
                        </button>
                    ))}
                </div>
            </main>

            <footer>
                all rights reserved | &copy;{new Date().getFullYear()} | DevRen Software Solutions
            </footer>
        </>

    )
}

export default Home