import { useState } from "react";

export default function Ex1Desconto(){
    const [valor, setValor] = useState('')
    const [prec, setPrec] = useState('5')
    const [resultado, setResultado] = useState(null)

    const calcular = (e) => {
        e.preventDefault()
        const v = Math.max(0, parseFloat(valor) || 0)
        const p = parseFloat(prec) /100
        const desconto = v * p
        const final = v - desconto
        setResultado({desconto, final}) 
    }


    return (
        <div className="card">
            <h2>Ex1 * Desconto por seleção</h2>
            <form onSubmit={calcular} className="form-grid">
                <label>Valor a pagar (R$)</label>
                <input type="number" min='0' step='any' value={valor} onChange={e => setValor(e.target.value)}/>

                <label>Percentual de desconto</label>
                <select value={prec} onChange={e => setPrec(e.target.value)}>
                    <option value="5">5%</option>
                    <option value="10">10%</option>
                    <option value="15">15%</option>
                </select>

                <button type="submit">Calcular</button>
            </form>

            {resultado && (
                <div className="result">
                    Desconto: <strong>R$ {resultado.desconto.toFixed(2)}</strong>
                    Valor final: <strong>R$ {resultado.final.toFixed(2)}</strong>
                </div>
            )}

        </div>


    );


}
