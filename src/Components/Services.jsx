import { useTrail, animated } from "react-spring";
import { useInView } from "react-intersection-observer";
import ScrollReveal from "./ScrollReveal";

function Services() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const services = [
    {
      icon: "ri-robot-line",
      title: "AI Training, RLHF & LLM Evaluation",
      desc: "Partnering with AI labs (**Turing, SME Careers, Mercor**) to author gold-standard datasets, **RLHF/SFT alignment**, qualitative/quantitative error analysis, and rubric QA auditing."
    },
    {
      icon: "ri-terminal-box-line",
      title: "Computer-Using Agents (CUA)",
      desc: "Simulating, annotating, and validating end-to-end **desktop & browser agent trajectories** across Linux and Windows with 100% reproducible event logging and bash/SQL/Python pipelines."
    },
    {
      icon: "ri-server-line",
      title: "Systems & Backend Engineering",
      desc: "Architecting high-throughput, memory-safe web services and APIs using **Rust (Tokio, Actix-web, Serde)**, **Python (Asyncio, Flask, PyTest)**, **Node.js**, REST, and GraphQL."
    },
    {
      icon: "ri-shield-keyhole-line",
      title: "Web3, Bitcoin & Open-Source",
      desc: "Engineering Bitcoin RPC & wallet infrastructure (**Rust-Bitcoin Ecosystem**), **Cairo** smart contracts on Starknet, and DeFi tooling across **Drips** and **Only Dust**."
    },
    {
      icon: "ri-database-2-line",
      title: "Cloud, DevOps & BI Analytics",
      desc: "Managing **PostgreSQL, MongoDB, Redis, Docker, Kubernetes, NGINX, AWS & Ansible**, plus turning metrics into insights with **Power BI, Tableau, SQL & Excel**."
    },
    {
      icon: "ri-pantone-line",
      title: "Full-Stack Web & Creative UI/UX",
      desc: "Building polished **React, Next.js & Tailwind CSS** interfaces paired with **Figma** wireframing/prototyping, **Photoshop**, and **Canva** visual branding."
    }
  ];

  const trail = useTrail(services.length, {
    from: { opacity: 0, transform: "translateY(40px)" },
    to: {
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(40px)"
    },
    config: { mass: 1, tension: 260, friction: 40 },
    delay: 150
  });

  return (
    <div>
      <section className="services section" id="services" ref={ref}>
        <div className="container">
          <ScrollReveal>
            <h3 className="section__subtitle">
              What I <span>Deliver</span>
            </h3>
            <h2 className="section__title">Services &amp; Focus Areas</h2>
          </ScrollReveal>

          <div className="services__container grid">
            {trail.map((props, index) => (
              <animated.article key={index} style={props} className="services__card">
                <i className={`${services[index].icon} services__icon`} />
                <h3 className="services__title">{services[index].title}</h3>
                <p className="services__description">
                  {services[index].desc.split("**").map((part, i) =>
                    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                  )}
                </p>
              </animated.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
