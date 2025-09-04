import { NavLink } from "react-router-dom";
const cls = ({ isActive }) => isActive? 'tab active' : 'tab'

export default function Nav(){
    return (
        <nav>
            <div className="nav-inner">
                <NavLink to="/" className={cls}>Inicio</NavLink>
                <NavLink to="/ex1" className={cls}>Ex1 * Desconto</NavLink>
                <NavLink to="/ex2" className={cls}>Ex2 * Pagamento</NavLink>
                <NavLink to="/ex3" className={cls}>Ex3 * Idade</NavLink>

            </div>
        </nav>
    );
}