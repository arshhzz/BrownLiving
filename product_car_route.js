const express = require('express');
const app = express();
app.use(express.json());
const portno = 3000;
const products = [
    { id: 1, name: 'Laptop', price: 999.99 },
    { id: 2, name: 'Smartphone', price: 499.99 },
    { id: 3, name: 'Tablet', price: 299.99 }
];

app.post('/cart', (req, res) => {
  try{
    const { productId, quantity } = req.body;
  
    const product = products.find(p => p.id === productId);

    if(!product) return res.status(400).json({ error: 'We can find what you are looking for'});

    const total = product.price * quantity;
    return res.json({
      "total": total
    })
  } catch(err) {  
    return res.json({
      "error": "An error occurred"
    })
  }

});

app.get('/products', (req, res) => {
  res.json(products);
});

app.listen(portno, () => {
    console.log(`Server is running on ${portno}`);
});