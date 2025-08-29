import { useState, useEffect } from "react";

function Tarefa() {

    const [completed, setCompleted] = useState(false);
    const [tarefa, setTarefa] = useState('');

    useEffect(()=>{/*arrow function=função sem nome que ocorre dentro de uma variável*/
      if (completed) {/*if true=completada e executa*/
          setTarefa('Parabéns! Você concluiu a tarefa!');
      }/*else{SetTarefa('Tarefa pendente') e setCompleted(!true/completed)=Possibilita modificar várias vezes*/
    }, [completed]); /*variável de dependência do Hook useEffect, a variável de Estado completed, ou seja, sempre que o Estado completed sofrer alguma mudança, a função dentro do useEffect será executada*/

    return (
        <div>
            <h2>Componente Tarefa</h2>
            <h3>{tarefa}</h3>{/*''ou setTarefa*/}
            <p>Conclua a tarefa</p>
            <button onClick={() => setCompleted(true)}>Concluir Tarefa</button>
        </div>
    )
}

export default Tarefa