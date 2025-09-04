import { Link } from "react-router-dom";

export default function Home(){
    return (
        <div className="card">
            <h1>Exercicios - Pagamentos e Idade</h1>
            <p className="muted">Escolha um exercicio</p>
            <ul className="list">
                <li><Link to="/ex1">Ex1: Desconto (5%, 10%, 15%)</Link></li>
                <li><Link to="/ex2">Ex2: Forma de Pagamento</Link></li>
                <li><Link to="/ex3">Ex3: Idade e classificacao</Link></li>
            </ul>

        </div>
    );
}