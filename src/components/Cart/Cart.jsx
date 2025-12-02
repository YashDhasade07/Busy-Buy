import style from './cart.module.css'
import Sidebar from './Sidebar/Sidebar'
import Product from './Product/Product'
export default function Cart() {
    return (
        <div className={style.cart}>
            <Sidebar />
            <div className={style.product_container}>
                <Product />
                <Product />
                <Product />
                <Product />
                <Product />
            </div>
        </div>
    )
};
