import { useState } from "react";
import { FaBrain, FaCode, FaGraduationCap, FaCalendarAlt, FaBuilding } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

const experienceData = [
  {
    role: "LLM Trainer & Data Annotator",
    company: "Turing",
    period: "December 2025 – January 2026",
    category: "ai",
    tags: ["LLM Training", "CUA", "SQL", "Python", "Automation"],
    bullets: [
      "Partnered with AI research teams to train and refine agentic models executing desktop and browser-based automation workflows.",
      "Engineered gold-standard reasoning trajectories for CUA models, illustrating environment setup, command-line executions, and SQL/Python analytical pipelines.",
      "Diagnosed key failure modes in tool invocation and decision-making logic, refining prompt structures and agent training data to enhance execution safety and speed.",
      "Structured event-level logging (clicks, keystrokes, system state changes) to guarantee 100% technical reproducibility across Linux and Windows target platforms."
    ]
  },
  {
    role: "Data Annotator & Quality Assurance (QA) Evaluator",
    company: "SME Careers",
    period: "AI Alignment & QA",
    category: "ai",
    tags: ["SFT", "RLHF", "QA Auditing", "Error Analysis"],
    bullets: [
      "Curate and annotate domain-specific datasets to optimize supervised fine-tuning (SFT) and reinforcement learning from human feedback (RLHF).",
      "Execute rigorous quality control and quantitative error analysis on LLM responses to ensure factual precision and alignment with task safety parameters.",
      "Audit screen recordings and agent trajectories to enforce compliance with evaluation rubrics, ensuring high data fidelity.",
      "Validate dataset integrity across multi-turn interactions by measuring task verifiability, technical clarity, and execution accuracy."
    ]
  },
  {
    role: "AI Data Contributor & LLM Evaluation Specialist",
    company: "Mercor & Independent Remote AI Projects",
    period: "March 2025 – February 2026",
    category: "ai",
    tags: ["LLM Benchmarking", "CUA Trajectories", "Linux", "Bash", "RLHF"],
    bullets: [
      "Accelerate AI model training and evaluation workflows across Mercor and independent research engagements by authoring high-precision technical demonstrations and multi-modal annotated datasets.",
      "Benchmark model capabilities across complex coding, multi-step reasoning, and system administration tasks to diagnose critical failure cases.",
      "Develop structured annotation schemas and deterministic evaluation environments that elevate model output accuracy and reliability.",
      "Simulate end-to-end computer-use agent trajectories within isolated Linux environments covering advanced bash scripting and system operations."
    ]
  },
  {
    role: "Software Engineer (Open-Source Contributor)",
    company: "Rust-Bitcoin Ecosystem",
    period: "February 2026 – Present",
    category: "engineering",
    tags: ["Rust", "Bitcoin RPC", "Cryptography", "Open Source"],
    bullets: [
      "Engineer open-source Bitcoin infrastructure tools using Rust, optimizing cryptographic and networking performance.",
      "Develop and review idiomatic, memory-safe Rust modules supporting high-throughput Bitcoin RPC protocols and wallet functionality.",
      "Expand test suite coverage and draft detailed developer documentation to increase library robustness and reduce integration friction.",
      "Drive technical design discussions and peer reviews across distributed open-source developer communities via GitHub."
    ]
  },
  {
    role: "Software Engineer (Open-Source Contributor)",
    company: "Drips",
    period: "March 2025 – November 2025",
    category: "engineering",
    tags: ["Backend Infrastructure", "Web3", "Developer Tooling", "Testing"],
    bullets: [
      "Contributed to high-throughput backend infrastructure, Web3 integrations, and developer tooling across distributed open-source repositories.",
      "Architected and submitted pull requests implementing performance optimizations and feature additions aligned with core repository standards.",
      "Streamlined API documentation and code maintainability, drastically reducing onboarding complexity for incoming open-source contributors.",
      "Expanded unit test suites to elevate crate reliability and minimize regression risk in production releases."
    ]
  },
  {
    role: "Software Engineer (Open-Source Contributor)",
    company: "Only Dust",
    period: "July 2024 – October 2025",
    category: "engineering",
    tags: ["Rust", "TypeScript", "Starknet", "Ethereum", "DeFi"],
    bullets: [
      "Designed and optimized high-performance Rust backend services and TypeScript integrations for Web3/DeFi applications on Starknet and Ethereum.",
      "Enhanced memory safety and asynchronous concurrency patterns in Rust microservices, achieving significant reductions in task execution latency.",
      "Refactored legacy codebases to introduce modern architectural patterns, boosting system reliability by 30%."
    ]
  },
  {
    role: "Software Engineer",
    company: "African Leadership Experience (ALX)",
    period: "April 2023 – June 2024",
    category: "engineering",
    tags: ["Full-Stack", "CI/CD", "Datadog APM", "Databases"],
    bullets: [
      "Architected and deployed a full-stack, full-lifecycle AirBnB web application platform using modern backend and database solutions.",
      "Automated build, test, and deployment workflows by building robust CI/CD pipelines, accelerating release cycles.",
      "Configured Datadog for real-time application performance monitoring (APM) and server health metrics, establishing targeted log alerts for proactive fault detection."
    ]
  }
];

const educationData = [
  {
    degree: "Software Engineering Diploma",
    institution: "African Leadership Experience (ALX)",
    period: "April 2023 – June 2024",
    description:
      "Completed rigorous 12-month full-stack software engineering program covering backend systems, DevOps, data structures, and algorithms."
  },
  {
    degree: "Coursework Certificate in Introduction to Psychology",
    institution: "Yale University",
    period: "January 2024 – May 2024",
    description:
      "Studied foundational cognitive science, human perception, decision-making, and behavioral psychology to inform AI alignment and user-centric design."
  }
];

function Experience() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredExperience =
    activeTab === "all"
      ? experienceData
      : experienceData.filter((item) => item.category === activeTab);

  return (
    <section className="experience section" id="experience">
      <div className="container">
        <ScrollReveal>
          <h3 className="section__subtitle">
            My <span>Journey</span>
          </h3>
          <h2 className="section__title">Experience &amp; Education</h2>

          <div className="experience__tabs" role="tablist" aria-label="Experience filter">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "all"}
              className={`experience__tab ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All Roles
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "ai"}
              className={`experience__tab ${activeTab === "ai" ? "active" : ""}`}
              onClick={() => setActiveTab("ai")}
            >
              <FaBrain /> AI Training &amp; Evaluation
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "engineering"}
              className={`experience__tab ${activeTab === "engineering" ? "active" : ""}`}
              onClick={() => setActiveTab("engineering")}
            >
              <FaCode /> Software &amp; Web3
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "education"}
              className={`experience__tab ${activeTab === "education" ? "active" : ""}`}
              onClick={() => setActiveTab("education")}
            >
              <FaGraduationCap /> Education
            </button>
          </div>
        </ScrollReveal>

        {activeTab !== "education" && (
          <div className="experience__grid">
            {filteredExperience.map((item, index) => (
              <article key={`${item.company}-${index}`} className="experience__card">
                <div className="experience__header">
                  <div>
                    <span className="experience__badge">
                      {item.category === "ai" ? (
                        <>
                          <FaBrain /> AI Training &amp; LLM Eval
                        </>
                      ) : (
                        <>
                          <FaCode /> Engineering &amp; Web3
                        </>
                      )}
                    </span>
                    <h3 className="experience__role">{item.role}</h3>
                    <p className="experience__company">
                      <FaBuilding /> {item.company}
                    </p>
                  </div>
                  <span className="experience__period">
                    <FaCalendarAlt /> {item.period}
                  </span>
                </div>

                <ul className="experience__bullets">
                  {item.bullets.map((bullet, bIndex) => (
                    <li key={bIndex}>{bullet}</li>
                  ))}
                </ul>

                <div className="experience__tags">
                  {item.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="projects__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {(activeTab === "all" || activeTab === "education") && (
          <div className="experience__education-block">
            <h3 className="experience__subheading">
              <FaGraduationCap /> Education &amp; Credentials
            </h3>
            <div className="experience__education-grid">
              {educationData.map((edu, index) => (
                <article key={index} className="experience__card experience__card--edu">
                  <div className="experience__header">
                    <div>
                      <h4 className="experience__role">{edu.degree}</h4>
                      <p className="experience__company">
                        <FaBuilding /> {edu.institution}
                      </p>
                    </div>
                    <span className="experience__period">
                      <FaCalendarAlt /> {edu.period}
                    </span>
                  </div>
                  <p className="experience__edu-desc">{edu.description}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Experience;
