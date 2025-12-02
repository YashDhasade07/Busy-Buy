import styles from '../home.module.css';
let product = {
    name: 'Product Name',
    price: 200,
    image: 'https://placehold.co/150'
}
export default function Product() {
    return (
        <div className={styles.product_card}>
            <img src={product.image || 'https://via.placeholder.com/150'} alt={product.name || 'Product'} />
            <h1>{product.name || 'Product Name'}</h1>
            <p>{product.price || '200'}</p>
            <button className={styles.add_to_cart_button}>Add to Cart</button>
        </div>
    )
}