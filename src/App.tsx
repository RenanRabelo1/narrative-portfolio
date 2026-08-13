import { useState } from "react";

const sections = [
  ["Início", "inicio"],
  ["História", "historia"],
  ["Coleção", "colecao"],
] as const;

const cards = [
  { title: "Primeiro registro", text: "Um ponto de partida para apresentar uma ideia, uma pessoa ou um projeto." },
  { title: "Ponto de virada", text: "Use este bloco para dar ritmo a uma narrativa ou organizar uma linha do tempo." },
  { title: "Próximo capítulo", text: "Transforme o modelo em portfólio, diário de viagem ou arquivo pessoal." },
];

export default function App() {
  const [activeCard, setActiveCard] = useState(0);
  const [isNight, setIsNight] = useState(false);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className={isNight ? "site night" : "site"}>
      <nav className="navigation" aria-label="Navegação principal">
        <a className="brand" href="#inicio">Arquivo</a>
        <div className="nav-links">
          {sections.map(([label, id]) => (
            <button key={id} onClick={() => goTo(id)}>{label}</button>
          ))}
        </div>
      </nav>

      <section className="hero" id="inicio">
        <p className="eyebrow">modelo de narrativa digital</p>
        <h1>Conte uma história<br /><em>com intenção.</em></h1>
        <p className="lede">Uma base React leve para construir páginas pessoais, portfólios e experiências editoriais.</p>
        <button className="primary" onClick={() => goTo("historia")}>Explorar estrutura</button>
      </section>

      <section className="story" id="historia">
        <div>
          <p className="eyebrow">capítulo um</p>
          <h2>Ritmo, contraste<br />e <em>clareza.</em></h2>
          <p>Estruture o conteúdo em blocos curtos. A interface cuida da hierarquia visual, enquanto o texto permanece totalmente seu.</p>
          <button className="secondary" onClick={() => setIsNight((value) => !value)}>
            {isNight ? "Usar tema claro" : "Usar tema escuro"}
          </button>
        </div>
        <div className="orb" aria-hidden="true"><span /><span /><span /></div>
      </section>

      <section className="collection" id="colecao">
        <p className="eyebrow">blocos reutilizáveis</p>
        <h2>Peças que<br /><em>se conectam.</em></h2>
        <div className="cards">
          {cards.map((card, index) => (
            <button
              className={index === activeCard ? "card active" : "card"}
              key={card.title}
              onClick={() => setActiveCard(index)}
            >
              <span>0{index + 1}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </button>
          ))}
        </div>
      </section>

      <footer>Feito para ser adaptado ao seu conteúdo.</footer>
    </main>
  );
}
