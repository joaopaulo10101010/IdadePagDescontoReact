import { useState } from "react";

export default function Ex2FormaPagamento(){
    const [valor, setValor] = useState('')
    const [forma,setForma] = useState('avista')
    const [saida, setSaida] = useState(null)

    const calcular = (e) => {
        e.preventDefault()
        const v = Math.max(0, parseFloat(valor) || 0)
        let fator = 1, situacao = ''

        switch(forma){
            case 'avista': fator = 0.98; situacao = 'Pagamento a vista (2% de desconto)'; break
            case 'debito': fator = 1; situacao = 'Pagamento no debito (sem desconto)'; break
            case '2x': fator = 1.01; situacao = 'Pagamento em 2x (1% de desconto)'; break
            case '3x': fator = 1.02; situacao = 'Pagamento em 3x (2% de desconto)'; break
            
        }

        const total = v * fator
        setSaida({total,situacao})
    }

    return(
        <div className="card">
            <h2>Ex2 * Forma de pagamento</h2>
            <form onSubmit={calcular} className="form-grid">
                <label>Valor a pagar(R$)</label>
                <input type="number" min='0' step='any' value={valor} onChange={e => setValor(e.target.value)}/>

                <label>Forma</label>
                <select value={forma} onChange={e => setForma(e.target.value)}>
                    <option value="avista">A vista</option>
                    <option value="debito">Debito</option>
                    <option value="2x">Em 2x</option>
                    <option value="3x">Em 3x</option>
                </select>
                <button type='submit'>Calcular</button>
            </form>

            {saida && (
                <>
                    <div className="result">Valor final: <strong>R$ {saida.total.toFixed(2)}</strong></div>
                    <p className="muted" style={{marginTop: 8}}>{saida.situacao}</p>
                </>
            )}
        </div>
    );
}