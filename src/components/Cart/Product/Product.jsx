import styles from '../cart.module.css';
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
            <div className={styles.quantity}>
                <button>-</button>
                <p>1</p>
                <button>+</button>
            </div>
            <button className={styles.remove}>Remove</button>
        </div>
    )
}