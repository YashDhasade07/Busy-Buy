import style from './sidebar.module.css'

export default function Sidebar() {
    return (
        <div className={style.sidebar} id='sidebar'>
            <div className={style.filter_card}>
                <h3>Filter</h3>
                <input type='range' />
                <h3>Category</h3>
                <div>
                    <div><input className={style.input} type="checkbox" id="mensFashion" name="mensFashion" /><label htmlFor="mensFashion">Men's Clothing</label></div>
                    <div><input className={style.input} type="checkbox" id="womensFashion" name="womensFashion" /><label htmlFor="womensFashion">Women's Clothing</label></div>
                    <div><input className={style.input} type="checkbox" id="jewelery" name="jewelery" /><label htmlFor="jewelery">Jewelery</label></div>
                    <div><input className={style.input} type="checkbox" id="electronics" name="electronics" /><label htmlFor="electronics">Electronics</label></div>
                </div>
            </div>
        </div>
    )
};
