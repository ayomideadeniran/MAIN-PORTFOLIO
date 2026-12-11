import { useState } from "react";
import { useSpring, animated } from "react-spring";
import { useInView } from "react-intersection-observer";

import {
  SiRust,
  SiPython,
  SiNodedotjs,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiCplusplus,
  SiSolidity,
  SiEthereum,
  SiJavascript,
  SiTailwindcss,
  SiGithub,
  SiFigma,
  SiAdobephotoshop,
  SiCanva,
  SiDocker,
  SiKubernetes,
  SiPostgresql,
  SiRedis,
  SiMysql,
  SiLinux,
  SiAmazonwebservices,
  SiNginx,
  SiFlask,
  SiGraphql,
  SiGnubash,
  SiGithubactions,
  SiAnsible,
  SiTableau,
  SiOpenai,
  SiBitcoin
} from "react-icons/si";
import { FaBrain, FaChartBar } from "react-icons/fa";
import { TbBrandCpp, TbRobot, TbPrompt } from "react-icons/tb";

const skills = [
  // AI & Data Annotation
  { name: "LLM Benchmarking", category: "ai", icon: <SiOpenai /> },
  { name: "RLHF & SFT", category: "ai", icon: <FaBrain /> },
  { name: "CUA Agents", category: "ai", icon: <TbRobot /> },
  { name: "Prompt Engineering", category: "ai", icon: <TbPrompt /> },

  // Programming & Backend
  { name: "Rust (Tokio/Actix)", category: "backend", icon: <SiRust /> },
  { name: "Python (Flask/Asyncio)", category: "backend", icon: <SiPython /> },
  { name: "C / C++", category: "backend", icon: <SiCplusplus /> },
  { name: "TypeScript", category: "backend", icon: <SiTypescript /> },
  { name: "JavaScript", category: "backend", icon: <SiJavascript /> },
  { name: "Node.js & Express", category: "backend", icon: <SiNodedotjs /> },
  { name: "Flask", category: "backend", icon: <SiFlask /> },
  { name: "GraphQL & REST", category: "backend", icon: <SiGraphql /> },
  { name: "Bash / Shell", category: "backend", icon: <SiGnubash /> },

  // Web3 & Blockchain
  { name: "Bitcoin RPC", category: "backend", icon: <SiBitcoin /> },
  { name: "Cairo (Starknet)", category: "backend", icon: <TbBrandCpp /> },
  { name: "Solidity", category: "backend", icon: <SiSolidity /> },
  { name: "Web3.js", category: "backend", icon: <SiEthereum /> },

  // Databases, DevOps & Analytics
  { name: "PostgreSQL", category: "infra", icon: <SiPostgresql /> },
  { name: "MongoDB", category: "infra", icon: <SiMongodb /> },
  { name: "Redis", category: "infra", icon: <SiRedis /> },
  { name: "MySQL", category: "infra", icon: <SiMysql /> },
  { name: "Docker", category: "infra", icon: <SiDocker /> },
  { name: "Kubernetes", category: "infra", icon: <SiKubernetes /> },
  { name: "Linux Admin", category: "infra", icon: <SiLinux /> },
  { name: "AWS & Cloud", category: "infra", icon: <SiAmazonwebservices /> },
  { name: "NGINX", category: "infra", icon: <SiNginx /> },
  { name: "Ansible", category: "infra", icon: <SiAnsible /> },
  { name: "GitHub Actions", category: "infra", icon: <SiGithubactions /> },
  { name: "Tableau & Power BI", category: "infra", icon: <SiTableau /> },
  { name: "Excel & Analytics", category: "infra", icon: <FaChartBar /> },

  // Frontend & Design
  { name: "React.js", category: "frontend", icon: <SiReact /> },
  { name: "Next.js", category: "frontend", icon: <SiNextdotjs /> },
  { name: "Express.js", category: "backend", icon: <SiExpress /> },
  { name: "Tailwind CSS", category: "frontend", icon: <SiTailwindcss /> },
  { name: "Git & GitHub", category: "infra", icon: <SiGithub /> },
  { name: "Figma", category: "frontend", icon: <SiFigma /> },
  { name: "Photoshop", category: "frontend", icon: <SiAdobephotoshop /> },
  { name: "Canva", category: "frontend", icon: <SiCanva /> }
];

const categories = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & LLM" },
  { id: "backend", label: "Systems & Web3" },
  { id: "infra", label: "Data & Cloud" },
  { id: "frontend", label: "Frontend & Design" }
];

function Skill() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const sectionAnimationProps = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0)" : "translateY(40px)",
    config: { mass: 1, tension: 140, friction: 22 }
  });

  const visibleSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <div>
      <section className="skills section" id="skills" ref={ref}>
        <animated.div
          style={sectionAnimationProps}
          className="skills__container container grid"
        >
          <div className="skills__data">
            <h3 className="section__subtitle">
              Core <span>Capabilities</span>
            </h3>

            <h2 className="section__title">My Skills</h2>

            <p className="skills__description">
              Spanning AI alignment &amp; LLM evaluation (RLHF, SFT, CUA
              trajectories), systems engineering in Rust, Python &amp; C/C++,
              Web3/Bitcoin infrastructure, cloud DevOps, BI analytics, and
              UI/UX design.
            </p>

            <a href="#projects" className="button">
              See Projects
            </a>
            <br />
            <a
              target="_blank"
              rel="noreferrer"
              href="https://www.canva.com/design/DAG7ydnqfEU/99TJ1YYajC_7RfL3bA73pg/view?utm_content=DAG7ydnqfEU&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h6cfdabf1bf"
              className="button"
              style={{ marginTop: "10px" }}
            >
              MY RESUME
            </a>
          </div>

          <div className="skills__content">
            <div className="skills__tabs" role="tablist" aria-label="Skill category filter">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`skills__tab ${activeCategory === cat.id ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="skills__grid">
              {visibleSkills.map((skill) => (
                <div key={skill.name} className="skills__item">
                  <span className="skills__icon">{skill.icon}</span>
                  <span className="skills__name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </animated.div>
      </section>
    </div>
  );
}

export default Skill;
