interface homeProps{ /*interface é usada para descrever a estrutura (neste caso as propriedades e os respectivos tipos de dado) de um objeto, função ou classe que poderá ser estendido ou implementado*/
  titulo: string;
  texto: string;
}

function Home(props: homeProps){/*ao adicionar o Componente Home em outro Componente, obrigatoriamente deveremos adicionar no argumento do Componente um Objeto do tipo homeProps, contendo as propriedades preenchidas com algum valor*/
  return(/*retornará o HTML e o CSS, que será renderizado no navegador*/
    <div>
      <h2>{props.titulo}</h2>{/* exibindo apenas o valor dos atributos(titulo e texto)*/}
      <p>{props.texto}</p>
    </div>
  );
}

export default Home;