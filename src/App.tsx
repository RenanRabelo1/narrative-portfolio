import { useState } from "react";

const sections = [
  ["Início", "inicio"],
  ["História", "historia"],
  ["Hobbies", "hobbies"],
  ["Coleção", "colecao"],
] as const;

const hobbies = [
  {
    id: "golf",
    number: "01 / precisão",
    title: "Golfe",
    summary: "O silêncio antes do swing é o mais próximo de paz que Remi conhece.",
    story: "No campo, Remi esquece o barulho do porto. Cada tacada é uma conversa curta com o vento: força demais perde a bola, cautela demais nunca a tira do lugar.",
    thought: "A distância não importa. O que decide tudo é saber quando soltar.",
  },
  {
    id: "cards",
    number: "02 / sorte",
    title: "Cartas",
    summary: "Cartas marcadas, possibilidades abertas e nenhuma partida casual.",
    story: "Para Remi, uma mesa de cartas não é sobre vencer depressa. É onde ele observa mãos, silêncios e apostas — e aprende quem continua quando a sorte sai da sala.",
    thought: "O blefe mais perigoso é o que a gente conta para si mesmo.",
  },
  {
    id: "sake",
    number: "03 / ritual",
    title: "Sakê",
    summary: "Um brinde pelo que ficou atrás e pelo que ainda não foi revelado.",
    story: "O primeiro gole vem só depois da travessia. Remi usa esse ritual para deixar o dia baixar a guarda e lembrar que até uma rota incerta merece uma pausa.",
    thought: "Brindar não apaga o passado. Só ensina o peso certo para carregá-lo.",
  },
] as const;

const collection = [
  {
    id: "rings",
    marker: "01 / juramentos",
    title: "Os sete anéis",
    text: "Sete peças, sete passagens e um pacto que Remi ainda não conta por inteiro.",
    thought: "Cada anel é um lembrete de que promessas não precisam ser visíveis para continuar apertando a mão de alguém.",
  },
  {
    id: "shells",
    marker: "02 / marés",
    title: "Conchas",
    text: "Marés diferentes deixam sua assinatura em cada uma delas.",
    thought: "Nenhuma concha parece pequena depois que você escuta o mar que ficou preso ali dentro.",
  },
  {
    id: "coins",
    marker: "03 / probabilidades",
    title: "Moedas da sorte",
    text: "Nenhuma é gasta antes de decidir o que vale mais: sorte ou história.",
    thought: "Não é superstição. É lembrar que uma escolha pode caber na palma da mão.",
  },
  {
    id: "diaries",
    marker: "04 / confidencial",
    title: "Diários",
    text: "Portos, rostos, dívidas e presságios que não devem cair em mãos erradas.",
    thought: "Nos diários, Remi não tenta parecer corajoso. É o único lugar onde ele deixa as palavras hesitarem.",
  },
  {
    id: "axe",
    marker: "05 / aço e terra",
    title: "Rompe Terras",
    text: "Uma peça de batalha com força suficiente para abrir caminho — ou encerrá-lo.",
    thought: "A lâmina não é um troféu. É a lembrança de que abrir passagem sempre cobra alguma coisa de quem a segura.",
  },
] as const;

export default function App() {
  const [isNight, setIsNight] = useState(false);
  const [themeTransition, setThemeTransition] = useState<"day" | "night" | null>(null);
  const [selectedHobby, setSelectedHobby] = useState<(typeof hobbies)[number]["id"] | null>(null);
  const [selectedItem, setSelectedItem] = useState<(typeof collection)[number]["id"] | null>(null);

  const activeHobby = hobbies.find((hobby) => hobby.id === selectedHobby);
  const activeItem = collection.find((item) => item.id === selectedItem);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleTheme = () => {
    const nextTheme = isNight ? "day" : "night";
    setThemeTransition(nextTheme);
    window.setTimeout(() => setIsNight(nextTheme === "night"), 430);
    window.setTimeout(() => setThemeTransition(null), 1100);
  };

  return (
    <main className={isNight ? "site night" : "site"}>
      {themeTransition && <div aria-hidden="true" className={`theme-reveal theme-reveal--${themeTransition}`} />}

      <nav className="navigation" aria-label="Navegação principal">
        <a className="brand" href="#inicio">Remi</a>
        <div className="nav-links">
          {sections.map(([label, id]) => (
            <button key={id} onClick={() => goTo(id)} type="button">{label}</button>
          ))}
        </div>
      </nav>

      <section className="hero" id="inicio">
        <p className="eyebrow">arquivo de bordo · nassau</p>
        <h1>Remi, entre o mar<br />e <em>as possibilidades.</em></h1>
        <p className="lede">Um arquivo narrativo sobre rotas, pequenas superstições e tudo que um bucaneiro escolhe guardar.</p>
        <button className="primary" onClick={() => goTo("historia")} type="button">Abrir arquivo</button>
      </section>

      <section className="story" id="historia">
        <div>
          <p className="eyebrow">capítulo um</p>
          <h2>Quando a rota<br />muda de <em>cor.</em></h2>
          <p>Remi aprendeu a ler o vento, as cartas e os silêncios. Cada um conta uma história diferente quando a luz começa a virar.</p>
          <button className="secondary" onClick={toggleTheme} type="button">
            {isNight ? "Abrir o dia" : "Abrir a noite"}
          </button>
        </div>
        <div className="orb" aria-hidden="true"><span /><span /><span /></div>
      </section>

      <section className="hobbies-section" id="hobbies">
        <p className="eyebrow">hobbies · as marés entre missões</p>
        <h2>Pequenos <em>vícios.</em></h2>
        <div className={activeHobby ? "hobby-layout is-open" : "hobby-layout"}>
          <div className="hobby-grid">
            {hobbies.map((hobby) => (
              <button
                aria-expanded={selectedHobby === hobby.id}
                className={`hobby-card ${hobby.id}${selectedHobby === hobby.id ? " is-active" : ""}`}
                key={hobby.id}
                onClick={() => setSelectedHobby(hobby.id)}
                type="button"
              >
                <span>{hobby.number}</span>
                <h3>{hobby.title}</h3>
                <p>{hobby.summary}</p>
              </button>
            ))}
          </div>

          {activeHobby && (
            <aside aria-live="polite" className="story-card" key={activeHobby.id}>
              <button aria-label={`Fechar história sobre ${activeHobby.title}`} className="close-card" onClick={() => setSelectedHobby(null)} type="button">×</button>
              <span className="detail-marker">caderno de bordo · {activeHobby.number}</span>
              <h3>{activeHobby.title}</h3>
              <p>{activeHobby.story}</p>
              <blockquote>“{activeHobby.thought}”</blockquote>
            </aside>
          )}
        </div>
      </section>

      <section className="collection" id="colecao">
        <p className="eyebrow">coleção · coisas que a maré não levou</p>
        <h2>O que <em>fica.</em></h2>
        <div className="collection-grid">
          {collection.map((item, index) => (
            <button
              aria-expanded={selectedItem === item.id}
              className={`card collection-card collection-card--${item.id}${selectedItem === item.id ? " active" : ""}`}
              key={item.id}
              onClick={() => setSelectedItem(item.id)}
              type="button"
            >
              <span>{item.marker}</span>
              <i aria-hidden="true" className={`item-mark item-mark--${index + 1}`} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </button>
          ))}
        </div>

        {activeItem && (
          <aside aria-live="polite" className="thought-card" key={activeItem.id}>
            <button aria-label={`Fechar pensamento sobre ${activeItem.title}`} className="close-card" onClick={() => setSelectedItem(null)} type="button">×</button>
            <span className="detail-marker">o que Remi pensa</span>
            <h3>{activeItem.title}</h3>
            <p>{activeItem.thought}</p>
          </aside>
        )}
      </section>

      <footer>Arquivo de Remi · navegue pelas histórias e coleções.</footer>
    </main>
  );
}
