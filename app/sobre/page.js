export default function Sobre() {
  return (
    <section className="pagina">
      <h1>Sobre</h1>

      <div className="card">
       Tenho 26 anos, moro em Pernambuco e sempre fui fascinado pela forma como a comunicação visual
       impacta o nosso dia a dia. Isso me levou ao Design Gráfico, profissão que exerço hoje com muito orgulho. 
       No entanto, minha curiosidade me instigou a entender o que acontece por trás das telas: como aquelas artes
       e layouts ganham vida e interatividade na internet?
       Foi essa provocação que me fez ingressar no curso de Sistemas para Internet na UNICAP. 
       Hoje, me posiciono na fronteira entre a arte e o código, transformando ideias criativas em sites e aplicações reais.
      </div>

      <div className="card">
        <div style={{ display: "flex", justifyContent: "center" }}>
            <img
            src="/react.png"
            alt="Tecnologias"
            style={{ width: "300px" }}
            />
        </div>
</div>

      <div className="card">
        Ferramentas do projeto
      </div>
    </section>
  );
}