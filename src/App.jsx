import React, { useState } from 'react';
import { projects, skills } from './data.js';

const github = 'https://github.com/K0fner';

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a className="wordmark" href="#inicio" aria-label="Enzo, voltar ao início">enzo<span>.</span></a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#projetos">Projetos</a>
        </nav>
        <a className="nav-contact" href="#contato">Contato</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="line" /> OLÁ, EU SOU O ENZO</p>
        <h1 id="hero-title">Ideias ganham forma <em>quando eu programo.</em></h1>
        <p className="hero-description">Sou Enzo Corrêa Frederico, estudante de Análise e Desenvolvimento de Sistemas. Estou construindo minha trajetória em desenvolvimento web e banco de dados, um projeto de cada vez.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projetos">Conheça meus projetos</a>
          <a className="text-link" href="#sobre">Saiba mais sobre mim <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="portrait-wrap">
        <div className="portrait-frame">
          <img src="https://avatars.githubusercontent.com/u/203692036?v=4" alt="Foto de perfil de Enzo Corrêa Frederico" />
        </div>
        <div className="portrait-caption"><span className="caption-dot" /> Estudante de ADS <span>·</span> Brasil</div>
        <div className="portrait-decoration" aria-hidden="true">&lt;/&gt;</div>
      </div>
      <div className="hero-footer"><span>PORTFÓLIO / 2026</span><span>DESENVOLVIMENTO WEB &amp; DADOS</span></div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="section about-section">
      <div className="container about-grid">
        <SectionHeading label="01 / QUEM SOU" title={<>Curiosidade para aprender. <span>Vontade de criar.</span></>} />
        <div className="about-text">
          <p>Curso Análise e Desenvolvimento de Sistemas e gosto de entender como uma ideia se transforma em uma aplicação que funciona de verdade.</p>
          <p>Meus estudos passam por interfaces, programação web e organização de dados. Tenho praticado com projetos de aula e procuro evoluir tanto na escrita do código quanto na forma de explicar minhas escolhas.</p>
          <div className="about-note"><span>MEU FOCO AGORA</span><strong>Aprender, experimentar e construir uma base sólida em desenvolvimento de software.</strong></div>
        </div>
      </div>
    </section>
  );
}

function SkillTabs() {
  const categories = Object.keys(skills);
  const [selected, setSelected] = useState(categories[0]);

  return (
    <section id="habilidades" className="section skills-section">
      <div className="container">
        <SectionHeading label="02 / O QUE ESTUDO" title="Ferramentas no meu caminho." description="Tecnologias que já utilizei ou estou aprendendo na faculdade e em projetos práticos." />
        <div className="skills-layout">
          <div className="skill-tabs" role="tablist" aria-label="Categorias de habilidades">
            {categories.map((category) => (
              <button
                key={category}
                id={`tab-${categories.indexOf(category)}`}
                className={`skill-tab ${selected === category ? 'active' : ''}`}
                type="button"
                role="tab"
                aria-selected={selected === category}
                aria-controls="skill-panel"
                onClick={() => setSelected(category)}
              >
                {category}<span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <div id="skill-panel" className="skill-panel" role="tabpanel" aria-labelledby={`tab-${categories.indexOf(selected)}`}>
            <p className="panel-label">EM APRENDIZADO / {selected.toUpperCase()}</p>
            <div className="skill-list">{skills[selected].map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}</div>
            <p className="panel-footnote">A prática é o que transforma conhecimento em experiência.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, expanded, onToggle }) {
  return (
    <article className={`project-card ${expanded ? 'expanded' : ''}`}>
      <div className="project-top"><span>{project.eyebrow}</span><span>{project.number}</span></div>
      <div className="project-visual" aria-hidden="true"><span>{project.id === 'express' ? '{ }' : 'SELECT *'}</span><span className="project-visual-shape" /></div>
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <button className="project-toggle" type="button" aria-expanded={expanded} aria-controls={`details-${project.id}`} onClick={onToggle}>
          {expanded ? 'Ocultar detalhes' : 'Conhecer o projeto'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
        {expanded && <div className="project-details" id={`details-${project.id}`}><p>{project.details}</p>{project.link && <a href={project.link} target="_blank" rel="noopener noreferrer">{project.linkText} <span aria-hidden="true">↗</span></a>}</div>}
      </div>
    </article>
  );
}

function Projects() {
  const [openProject, setOpenProject] = useState(null);
  return (
    <section id="projetos" className="section projects-section">
      <div className="container">
        <SectionHeading label="03 / NA PRÁTICA" title="Projetos & aprendizados." description="Um pouco do que já construí e estudei até aqui." />
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} expanded={openProject === project.id} onToggle={() => setOpenProject(openProject === project.id ? null : project.id)} />)}</div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" className="contact-section">
      <div className="container contact-grid">
        <div><p className="eyebrow">04 / VAMOS CONVERSAR</p><h2>O próximo projeto começa <em>com uma conversa.</em></h2></div>
        <div className="contact-action"><p>Quer conhecer meus códigos ou acompanhar meu aprendizado? Meu perfil no GitHub está logo aqui.</p><a className="button button-light" href={github} target="_blank" rel="noopener noreferrer">Visitar meu GitHub <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>
  );
}

export default function App() {
  return <><Header /><main><Hero /><About /><SkillTabs /><Projects /><Contact /></main><footer className="site-footer"><div className="container"><span>© 2026 Enzo Corrêa Frederico</span><a href="#inicio">Voltar ao topo ↑</a></div></footer></>;
}
