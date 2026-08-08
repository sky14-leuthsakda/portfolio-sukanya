<script>
  import { contactLinks } from "../../data/contact.js";

  export let name = "Sukanya Leuthsakda";
  export let role = "Aspiring Full Stack Developer";

  const codeSnippet = `const developer = {
  name: "Sukanya",
  role: "Full Stack Dev",
  stack: ["JS", "Svelte", "Python"],
  passion: "Building things"
};`;
</script>

<section class="hero">
  <div class="hero-grid">

    <div class="hero-text">
      <h1>Hi, I am <span class="name-highlight">{name}</span></h1>
      <p>{role}</p>

      <div class="hero-actions">
        <a href="#projects" class="btn btn-primary">View Projects</a>

        <div class="cv-dropdown">
          <button class="btn btn-outline cv-btn">Download CV <span class="arrow">▾</span> </button>
          <div class="dropdown-menu">
            <a href="/cv-sukanya-en.pdf" download="Sukanya_CV_EN.pdf" class="dropdown-item">
            English Version
            </a>
            <a href="/cv-sukanya-lao.pdf" download="Sukanya_CV_LA.pdf" class="dropdown-item">
            Lao Version
            </a>
          </div>
        </div>
      </div>

      <div class="social-links">
        {#each contactLinks as link }
          <a href={link.url} target="_blank" rel="noopener noreferrer" class="social-icon">
            <img src={link.iconUrl} alt={link.name} />
          </a>          
        {/each}
      </div>
    </div>

    <div class="hero-visual">
      <div class="code-card">
        <div class="code-card-header">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
          <span class="filename">developer.js</span>
        </div>
        <pre class="code-body">{codeSnippet}</pre>
      </div>

      <span class="badge badge-1">⚛ React</span>
      <span class="badge badge-2">🐍 Python</span>
      <span class="badge badge-3">🟢 Node.js</span>
      <span class="badge badge-4">🔧 Git</span>
    </div>

  </div>
</section>

<style>
  .hero {
    text-align: center;
    padding: 6rem 2rem 4rem;
    position: relative;
    background: radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%);
  }
  h1 {
    font-family: var(--font-display);
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 700;
    margin-bottom: 0.75rem;
    color: var(--text-primary);
  }
  .name-highlight {
    color: var(--accent-bright);
  }
  p {
    font-family: var(--font-mono);
    font-size: 1.1rem;
    color: var(--accent-bright);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 1;
  }

  .hero-grid {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 3rem;
    align-items: center;
    text-align: left;
  }
  .hero-text {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  .hero-actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .hero-visual {
    display: flex;
    justify-content: center;
    position: relative;
    padding: 2rem 3rem;
  }

  .code-card {
    width: 100%;
    max-width: 380px;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: 10px;
    box-shadow: var(--shadow-elevated), var(--shadow-glow);
    overflow: hidden;
  }
  .code-card-header {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0.6rem 0.9rem;
    background: var(--bg-elevated);
    border-bottom: 1px solid var(--border);
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  .dot.red { background: #ff5f56; }
  .dot.yellow { background: #ffbd2e; }
  .dot.green { background: #27c93f; }

  .filename {
    margin-left: 0.5rem;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--text-secondary);
  }
  .code-body {
    margin: 0;
    padding: 1.2rem;
    font-family: var(--font-mono);
    font-size: 0.85rem;
    line-height: 1.7;
    color: var(--text-primary);
    white-space: pre-wrap;
  }
  .badge {
    position: absolute;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: 999px;
    padding: 0.4rem 0.9rem;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--text-primary);
    box-shadow: var(--shadow-elevated);
    animation: float 4s ease-in-out infinite;
  }

  .badge-1 { top: -5px; left: -10px; animation-delay: 0s; }
  .badge-2 { top: 42%; right: -15px; animation-delay: 0.8s; }
  .badge-3 { bottom: 15%; left: -20px; animation-delay: 1.6s; }
  .badge-4 { bottom: -5px; right: 40px; animation-delay:2.4s; }

  /* Container ສຳລັບ Dropdown */
.cv-dropdown {
  position: relative;
  display: inline-block;
}

.cv-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.arrow {
  font-size: 0.8rem;
  transition: transform 0.3s ease;
}

/* ເມື່ອ Hover ໃສ່ປຸ່ມ ໃຫ້ລູກສອນໝຸນ */
.cv-dropdown:hover .arrow {
  transform: rotate(180deg);
}

/* ໂຕ Menu Dropdown (ເຊື່ອງໄວ້ກ່ອນ) */
.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 0.5rem;
  background-color: #1a1a1a; /* ປັບສີພື້ນຫຼັງໃຫ້ເຂົ້າກັບ Theme ເຂັ້ມ */
  border: 1px solid #333;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
  min-width: 180px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s ease;
  z-index: 50;
  overflow: hidden;
}

/* ເມື່ອ Hover ເອົາ Mouse ມາຊີ້ ໃຫ້ສະແດງ Menu ອອກມາ */
.cv-dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

/* ແຕ່ລະ ລາຍການໃນ Dropdown */
.dropdown-item {
  display: block;
  padding: 0.75rem 1rem;
  color: #e5e5e5;
  text-decoration: none;
  font-size: 0.9rem;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.dropdown-item:hover {
  background-color: #ff2b4a; /* สีกด/Hover (เปลี่ยนตาม Accent Color ของคุณได้) */
  color: #ffffff;
}

.social-links {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}
.social-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #111;
  border: 1px solid #333;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s, transform 0.2s;
}
.social-icon:hover {
  border-color: #e63950;
  transform: translateY(-3px);
}
.social-icon img {
  width: 18px;
  height: 18px;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px);}
}

@media (max-width: 768px) {
  .hero-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-text {
    align-items: center;
  }

  .hero-actions {
    justify-content: center;
    flex-wrap: nowrap;
    gap: 0.5rem;
  }

  .hero-actions .btn {
    padding: 0.7rem 1.2rem;
    font-size: 0.85rem;
    white-space: nowrap;
  }

  .code-body {
    white-space: pre;
    overflow: auto;
    font-size: 0.75rem;
  }

  .social-links {
    justify-content: center;
  }

  .hero-visual {
  padding: 3rem 0 1rem;
  max-width: 380px;
  margin: 0 auto;
  box-sizing: border-box;
  }

  .badge-1 { top: -14px; left: 8px; }
  .badge-2 { top: auto; bottom: -14px; right: 4px; }
  .badge-3 { display: none; }
  .badge-4 { display: none; }
}
</style>