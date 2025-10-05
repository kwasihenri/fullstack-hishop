
var testProducts = require('../models/testProducts');
//Get all products
const getAllProducts = (request,response) =>{
    response.json(testProducts);
}
//Get products by page and number
const getProductsWithOffsetAndQty = (request,response) =>{
    const givenOffset = parseInt(request.params.offset);
    const givenQty = givenOffset+parseInt(request.params.qty)<testProducts.length? parseInt(request.params.qty): testProducts.length;

    // const fetchedProducts = testProducts.filter((_, index)=>index>=givenOffset && index<=givenOffset+givenQty);
    const fetchedProducts = testProducts.slice(givenOffset, givenOffset+givenQty)
    setTimeout(()=>{
        response.json({
            products: fetchedProducts,
            total: testProducts.length
        })
    }, 2000);
    
    
}
// Get single product
const getProductById = (request, response) =>{
    const givenId = parseInt(request.params.id);
    const foundProduct = testProducts.find(product => product.id == givenId);
    if(foundProduct){
        response.json(foundProduct);
    }else{
        response.json({message: "item not found"});
    }
}
// Update a single product
const updateProductById = (request, response) =>{
    try{
        const givenId = parseInt(request.params.id);
        var foundProduct = testProducts.find(p=>p.id === givenId);
        const productIndex = testProducts.findIndex(p=>p.id === givenId);
        if(foundProduct){
            const name = request.body.name || foundProduct.name;
            const price = request.body.price || foundProduct.price;
            const inStock = request.body.inStock || foundProduct.inStock;
            const category = request.body.category || foundProduct.category;
            foundProduct = {...foundProduct, name, price, inStock, category};
            testProducts[productIndex] = foundProduct;
            response.json(foundProduct);
        }else{
            response.status(404).json({message: "U: Product does not exist"});
        }
    }catch(error){
        response.send("an error occurred: "+error);
    }
}
const deleteProductById = (request, response)=>{
    try{
        const givenId = parseInt(request.params.id);
        const foundProduct = testProducts.find(p=>p.id === givenId);
        if(foundProduct){
            // testProducts.re(testProducts.find(p=>p.id === givenId));
            testProducts =  testProducts.filter(prod=>prod.id!=givenId);
            response.json(foundProduct);
        }else{
            response.status(404).json({message: "D: product does not exist"});
        }

    }catch(error){
        response.send("and error occurred in delete product: "+error);
    }

}

// Update a single product
const createProduct = (request, response) =>{
    try{
        // const givenId = parseInt(request.params.id);
        const newId = testProducts.length+1;
        
        const name = request.body.name || "";
        const price = request.body.price || 0.00;
        const inStock = request.body.inStock || false;
        const category = request.body.category || "";

        if(name=="") response.json({message: "product name cant be empty"})
        if(category=="") response.json({message: "product category cant be empty"})
        
        const newProduct = {
            id: newId,
            name,
            price,
            inStock,
            category
        };
        if(testProducts.push(newProduct)){
            response.status(201).json(newProduct);
        }else{
            response.json({message: "something went wrong at our side"});
        }
    }catch(error){
        response.send("an error occurred: "+error);
    }
}
module.exports = {
    getAllProducts,
    getProductById,
    updateProductById,
    deleteProductById,
    createProduct,
    getProductsWithOffsetAndQty
}







