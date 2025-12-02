import style from '../cart.module.css'

export default function Sidebar() {
    return (
        <div className={style.sidebar} id='sidebar'>
            <div className={style.total_card}>
                <h3>Total Price 999</h3>
                <button>Purchase</button>
            </div>
        </div>
    )
};