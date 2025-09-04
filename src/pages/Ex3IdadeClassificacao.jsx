import { useState } from "react";

export default function Ex3IdadeClassificacao(){
    const [ano, setAno] = useState('')
    const [saida, setSaida] = useState(null)

    const calcular = (e) => {
        e.preventDefault()
        const atual = new Date().getFullYear()
        const nasc = parseInt(ano, 10)
        if (!nasc) {setSaida(null); return}

        const idade = Math.max(0, atual - nasc)
        let classe = ''
        if(idade<12) classe = 'Criança'
        else if(idade<18) classe = 'Adolescente'
        else if(idade<60) classe = 'Adulto'
        else classe = 'Idoso'

        setSaida({idade,classe,atual})
    }
    return (
        <div className="card">
            <h2>Ex3 * Idade e Classificação</h2>
            <form onSubmit={calcular} className="form-grid">
                <label>Ano de nascimento</label>
                <input type="number" value={ano} onChange={e => setAno(e.target.value)} placeholder="Ex.:1990"/>
                <button type="submit">Calcular</button>
            
            </form>

            {saida && (
                <div className="result">
                    Idade ao final de {saida.atual}: <strong>{saida.idade}</strong> * Classificação: <strong>{saida.classe}</strong>
                </div>
            )}
        </div>
    );
}