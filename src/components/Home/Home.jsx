import Search from './Search/Search';
import styles from './home.module.css';
import Product from './Product/Product';
import Sidebar from './SideBar/Sidebar';
export default function Home() {
    return (
        <div className={styles.home}>
            <Sidebar />
            <Search />
            <div className={styles.product_container}>
                {/* {products.map(item => (
                    <Product />
                    ))} */}
                <Product />
                <Product />
                <Product />
                <Product />
                <Product />
                <Product />
                <Product />
            </div>
        </div>
    )
}