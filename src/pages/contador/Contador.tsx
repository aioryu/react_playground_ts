import { useState } from "react"

function Contador() {

    const [valor, setValor] = useState(0);/*Declaração:[variável de Estado, setVariavel/sua função de atualização]=useState(valor inicial)*/

    function contagemClick() {
        setValor(valor + 1);
    }
    function contagemReversaClick() {
        setValor(valor - 1);
    }

    return (
      <div>
        <h2>Componente Contador</h2>
      <p>O valor atual é: {valor}</p>
      <button onClick={contagemClick}>Adicionar 1</button>
      <button onClick={contagemReversaClick}>Remover 1</button>
      </div>
    )
}

export default Contador