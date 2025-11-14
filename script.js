document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.querySelector('.products');

    const products = [
        {
            name: 'Product 1',
            image: 'https://via.placeholder.com/200',
            price: '19.99'
        },
        {
            name: 'Product 2',
            image: 'https://via.placeholder.com/200',
            price: '29.99'
        },
        {
            name: 'Product 3',
            image: 'https://via.placeholder.com/200',
            price: '39.99'
        },
        {
            name: 'Product 4',
            image: 'https://via.placeholder.com/200',
            price: '49.99'
        }
    ];

    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('product');

        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button>Add to Cart</button>
        `;

        productsContainer.appendChild(productElement);
    });
});