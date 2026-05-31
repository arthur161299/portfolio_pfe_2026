export default function Home() {
  return (
    <section className="pagina">
      <h1>Meu Portfólio</h1>

      <p>
        Bem-vindo ao meu portfólio.
      </p>

      <div className="card">
        <div style={{display:"flex", justifyContent: "center"}}>
        <img src="/foto.jfif" style={{width:"200px"}}/>
        </div>
      </div>

      <div className="card">
        Prazer, Arthur aqui!

Sou um designer gráfico de 26 anos que decidiu mergulhar de cabeça no código. Atualmente, sou estudante de Sistemas para Internet na Católica de Pernambuco, onde transformo minha bagagem visual em interfaces dinâmicas e funcionais.

Acredito que o design e o desenvolvimento front-end andam de mãos dadas. Aqui no meu portfólio, você vai encontrar um pouco dessa mistura: projetos que prezam pela beleza, usabilidade e performance.
      </div>
    </section>
  );
}