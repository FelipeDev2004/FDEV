import {
  FaGithub,
  FaLinkedin,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaGitAlt,
  FaDatabase
} from 'react-icons/fa'
import {
  Mail,
  GraduationCap,
  Code2,
  Brain,
  Languages,
  Target
} from 'lucide-react'
import { useState, useEffect } from "react"

import './App.css'

function App() {
  const [menuAberto, setMenuAberto] = useState(false)
  const frases = [
    'Desenvolvedor em formação',
    'Estudante de Ciência da Computação',
    'Estudante de ADS',
    'Entusiasta de Redes e Infraestrutura'
  ]

  const [texto, setTexto] = useState('')
  const [indice, setIndice] = useState(0)
  const [apagando, setApagando] = useState(false)

  useEffect(() => {
    const frase = frases[indice]

    const timer = setTimeout(() => {
      if (!apagando && texto === frase) {
        setApagando(true)
      } else if (apagando && texto === '') {
        setApagando(false)
        setIndice((indice + 1) % frases.length)
      } else {
        setTexto(
          frase.substring(
            0,
            texto.length + (apagando ? -1 : 1)
          )
        )
      }
    }, !apagando && texto === frase ? 2000 : apagando ? 40 : 80)

    return () => clearTimeout(timer)
  }, [texto, indice, apagando])
useEffect(() => {
  const elementos = document.querySelectorAll(
    '.about, .skill-card, .project-card, .certificate-card, .contact'
  )

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 }
  )

  elementos.forEach((elemento) => {
    elemento.classList.add('reveal')
    observer.observe(elemento)
  })

  return () => observer.disconnect()
}, [])
  return (
    <main>
      <header className="navbar">
        <a href="#inicio" className="logo">FDEV.</a>

        <button
          className="menu-toggle"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
        >
          {menuAberto ? '✕' : '☰'}
        </button>

        <nav className={menuAberto ? 'nav-open' : ''}>
          <a href="#inicio" onClick={() => setMenuAberto(false)}>Início</a>
          <a href="#sobre" onClick={() => setMenuAberto(false)}>Sobre</a>
          <a href="#habilidades" onClick={() => setMenuAberto(false)}>Habilidades</a>
          <a href="#projetos" onClick={() => setMenuAberto(false)}>Projetos</a>
          <a href="#certificados" onClick={() => setMenuAberto(false)}>Certificados</a>
          <a href="#contato" onClick={() => setMenuAberto(false)}>Contato</a>
        </nav>

      </header>
      <section className="hero" id="inicio">
        <div className="availability">
          <span className="online-dot"></span>
          Disponível para projetos e oportunidades
        </div>

        <p>Olá, eu sou</p>

        <h1>Felipe Barbosa da Silva</h1>

        <h2 className="typing">
          {texto}<span className="cursor">|</span>
        </h2>

        <p>
          Apaixonado por tecnologia e pela criação
          de soluções para problemas reais.
        </p>
        <div className="hero-buttons">
          <div className="social-links">
            <a href="https://github.com/FelipeDev2004"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub">
              <FaGithub />
            </a>

            <a href="https://linkedin.com/in/felipe-barbosa-da-silva-b004a3267/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn">
              <FaLinkedin />
            </a>

            <a href="mailto:ffelipebarbosasiilva@gmail.com"
              aria-label="E-mail">
              <Mail />
            </a>
          </div>

          <a href="#projetos" className="btn-primary">
            Meus projetos
          </a>

          <a href="#sobre" className="btn-secondary">
            Sobre mim
          </a>
          <a
            href="/curriculo.pdf"
            download
            className="btn-secondary"
          >
            Baixar currículo ↓
          </a>
        </div>
      </section>
      <section className="about" id="sobre">
        <span className="section-label">
          01 — MINHA TRAJETÓRIA
        </span>

        <h2>Minha trajetória na tecnologia.</h2>

        <p>
          Desde criança, sempre fui fascinado por computadores.
          O que inicialmente era curiosidade se transformou em
          uma paixão pela tecnologia e pela descoberta de como
          as coisas funcionam.
        </p>

        <p>
          <p>
            Atualmente, curso Ciência da Computação e Análise
            e Desenvolvimento de Sistemas, conciliando minha
            formação acadêmica com o desenvolvimento de projetos
            próprios e soluções voltadas para necessidades reais,
            incluindo um sistema de inventário implementado
            em uma empresa.
          </p>.
        </p>

        <p>
          Tenho interesse em desenvolvimento de sistemas,
          redes, infraestrutura e segurança da informação.
          Busco minha primeira oportunidade profissional em TI,
          onde possa aplicar meus conhecimentos, enfrentar
          novos desafios e continuar evoluindo.
        </p>

        <p>
          Acredito que a tecnologia não se resume a escrever
          códigos, mas a compreender problemas e construir
          soluções que façam a diferença.
        </p>
      </section>
      <section className="skills" id="habilidades">
        <span className="section-label">
          02 — CONHECIMENTOS
        </span>

        <h2>Competências profissionais.</h2>

        <div className="skills-grid">

          <article className="skill-card">
            <h3><GraduationCap /> Formação acadêmica</h3>

            <h4>Ciência da Computação</h4>
            <p>Universidade Cruzeiro do Sul</p>
            <p>Cursando — Conclusão prevista: 2029</p>

            <br />

            <h4>Análise e Desenvolvimento de Sistemas</h4>
            <p>Gran Faculdade</p>
            <p>Cursando — Conclusão prevista: 2028</p>
          </article>

          <article className="skill-card">
            <h3><Code2 /> Hard Skills</h3>

            <div className="tech-grid">
              <div className="tech-item">
                <FaHtml5 color="#e34f26" />
                <span>HTML5</span>
              </div>

              <div className="tech-item">
                <FaCss3Alt color="#1572b6" />
                <span>CSS3</span>
              </div>

              <div className="tech-item">
                <FaJs color="#f7df1e" />
                <span>JavaScript</span>
              </div>

              <div className="tech-item">
                <FaReact color="#61dafb" />
                <span>React</span>
              </div>

              <div className="tech-item">
                <FaPhp color="#8993be" />
                <span>PHP</span>
              </div>

              <div className="tech-item">
                <FaDatabase color="#38bdf8" />
                <span>SQL</span>
              </div>

              <div className="tech-item">
                <FaGitAlt color="#f05032" />
                <span>Git</span>
              </div>

              <div className="tech-item">
                <FaGithub color="#ffffff" />
                <span>GitHub</span>
              </div>
            </div>

            <div className="tags">
              <span>VS Code</span>
              <span>Postman</span>
              <span>Excel básico</span>
              <span>Manutenção de computadores</span>
              <span>Engenharia de Prompt</span>
            </div>
          </article>

          <article className="skill-card">
            <h3><Brain /> Soft Skills</h3>

            <div className="soft-skills">
              {[
                'Proatividade',
                'Persistência',
                'Curiosidade tecnológica',
                'Resolução de problemas',
                'Aprendizado contínuo'
              ].map(skill => (
                <p key={skill}>✓ {skill}</p>
              ))}
            </div>
          </article>

          <article className="skill-card">
            <h3><Languages /> Idiomas</h3>
            <p>Português — Nativo</p>
            <p>Inglês — Básico</p>
          </article>

          <article className="skill-card">
            <h3><Target /> Áreas de interesse</h3>

            <div className="tags">
              <span>Redes</span>
              <span>Infraestrutura</span>
              <span>NOC</span>
              <span>SOC</span>
              <span>Cybersecurity</span>
              <span>Desenvolvimento Web</span>
            </div>
          </article>

        </div>
      </section>

      <section className="projects" id="projetos">
        <span className="section-label">
          03 — PORTFÓLIO
        </span>

        <h2>Projetos em destaque.</h2>

        <div className="projects-grid">

          <article className="project-card">
            <span className="status completed">
              Publicado
            </span>
            <img
              src="/financeflow.png"
              alt="Dashboard do FinanceFlow"
              className="project-image"
            />
            <h3>FinanceFlow</h3>

            <p>
              Sistema de gestão financeira pessoal com
              controle de receitas, despesas, saldo
              e histórico de transações.
            </p>

            <div className="tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>CSS</span>
              <span>Vercel</span>
            </div>

            <a
              href="https://finance-flow-mu-murex.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Acessar projeto ↗
            </a>
            <a
  href="https://github.com/FelipeDev2004/finance-flow"
  target="_blank"
  rel="noopener noreferrer"
  className="source-link"
>
  <FaGithub /> Código-fonte
</a>
          </article>

<article className="project-card featured-project">

  <span className="featured-label">
    ★ PROJETO EM DESTAQUE
  </span>

  <span className="status completed">
    ● Em utilização
  </span>

  <h3>CH Comércio</h3>

  <p>
    Sistema de inventário desenvolvido e implantado
    em um ambiente empresarial real.
  </p>

  <div className="project-details">
    <h4>Problema identificado</h4>
    <p>
      Dificuldade de comunicação entre funcionários
      e proprietários na reposição de mercadorias.
    </p>

    <h4>Solução desenvolvida</h4>
    <p>
      Sistema digital para registrar produtos faltantes
      e facilitar o envio de informações aos proprietários.
    </p>

    <h4>Resultados</h4>
    <p>
      Melhoria na comunicação interna e no acompanhamento
      das necessidades do estoque.
    </p>
  </div>

  <div className="tags">
    <span>Projeto real</span>
    <span>Gestão de estoque</span>
    <span>Sistema web</span>
  </div>

  <span className="private-project">
    Sistema privado de uso empresarial.
  </span>

</article>

          <article className="project-card">
            <span className="status developing">
              Em desenvolvimento
            </span>

            <h3>LexPrime</h3>

            <p>
              Portal jurídico voltado ao acompanhamento
              de processos e à comunicação entre
              escritórios de advocacia e seus clientes.
            </p>

            <div className="tags">
              <span>Portal jurídico</span>
              <span>Sistema web</span>
            </div>
          </article>

        </div>
      </section>
      <section className="certificates" id="certificados">
        <span className="section-label">
          04 — QUALIFICAÇÕES
        </span>

        <h2>Certificados e qualificações.</h2>

        <p className="certificates-description">
          255 horas de formação complementar pela
          Gran Faculdade.
        </p>

        <div className="certificates-grid">
          {[
            ['Engenharia de Prompt', 30, 'engenharia-de-prompt'],
            ['Inteligência Artificial na Prática', 30, 'inteligencia-artificial'],
            ['Tecnologia da Informação', 15, 'tecnologia-da-informacao'],
            ['Liderança', 30, 'lideranca'],
            ['Empreendedorismo', 30, 'empreendedorismo'],
            ['Posicionamento Profissional', 30, 'posicionamento-profissional'],
            ['Educação Financeira', 30, 'educacao-financeira'],
            ['Carreira e Protagonismo', 30, 'carreira-e-protagonismo'],
            ['Performance e Relações no Trabalho', 30, 'performance-e-relacoes-no-trabalho']
          ].map(([nome, horas, arquivo]) => (
            <article className="certificate-card" key={arquivo}>
              <span className="certificate-icon">🎓</span>

              <h3>{nome}</h3>

              <p>Gran Faculdade · {horas} horas</p>

              <a
                href={`/certificados/${arquivo}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visualizar certificado ↗
              </a>
            </article>
          ))}
        </div>
      </section>



      <section className="contact" id="contato">
        <span className="section-label">
          05 — CONTATO
        </span>

        <h2>Tem um projeto em mente?</h2>

        <p>
          Estou aberto a oportunidades profissionais,
          novos projetos, parcerias e desafios tecnológicos.
          Vamos construir algo juntos?
        </p>

        <div className="contact-availability">
          <span className="online-dot"></span>
          Disponível para oportunidades
        </div>

        <div className="contact-links">
          <a href="mailto:ffelipebarbosasiilva@gmail.com">
            Vamos conversar
          </a>

          <a
            href="https://github.com/FelipeDev2004"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href="https://linkedin.com/in/felipe-barbosa-da-silva-b004a3267/">
            LinkedIn
          </a>
        </div>

        <p>João Pessoa — PB, Brasil</p>
      </section>


      <footer className="footer">
        <p>
          © 2026 Felipe Silva — Desenvolvido com React.
        </p>
      </footer>
      <a href="#inicio" className="back-to-top">
  ↑ Início
</a>
    </main>
  )
}

export default App
