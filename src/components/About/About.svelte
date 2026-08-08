<script>
    import { scrollReveal } from "../../lib/scrollReveal.js";

    export let profileImage = "/images/profile.jpg";
</script>

<section id="about">
  <div class="container about-grid">
    <div class="photo-card card" use:scrollReveal>
      <div class="terminal-dots">
        <span class="dot red"></span>
        <span class="dot yellow"></span>
        <span class="dot green"></span>
        <span class="file-name">profile.jpg</span>
      </div>
      <div class="photo-wrapper">
        <img src={profileImage} alt="Sukanya Leuthsakda">
      </div>
    </div>

    <div class="bio-content" use:scrollReveal={{ delay: 150 }}>
      <span class="eyebrow">about me</span>
      <h2>About Me</h2>

      <p class="meta-line">
        <span class="key">status</span>: <span class="val">"ນັກສຶກສາປີ 3"</span>
      </p>
      <p class="meta-line">
        <span class="key">university</span>: <span class="val">"ມະຫາວິທະຍາໄລແຫ່ງຊາດ"</span>
      </p>
      <p class="meta-line">
        <span class="key">faculty</span>: <span class="val">"ຄະນະວິທະຍາສາດທຳມະຊາດ, ສາຂາ ການພັດທະນາໂປຣແກຣມຄອມພິວເຕີ"</span>
      </p>

      <p class="bio-text">
        ຂ້ອຍມັກຮຽນຮູ້ຜ່ານການລົງມືເຮັດ project ຈິງ ແລະ ແກ້ບັນຫາຈິງ
        ຄວບຄູ່ໄປກັບການສ້າງພື້ນຖານທິດສະດີໃຫ້ໜັກແໜ້ນ — ຈາກ POS System ສຳລັບຮ້ານຄ້າ
        ຈົນເຖິງລະບົບຈັດການເອກະສານ Document Management System
        ຂ້ອຍໄດ້ຝຶກຝົນທັງ frontend, backend, ແລະ database ຢ່າງເປັນລະບົບ
      </p>
      <p class="bio-text">
         ນອກຈາກນີ້ ຂ້ອຍຍັງມີຄວາມສົນໃຈໃນດ້ານ ethical hacking ແລະ ກຳລັງສຶກສາ Linux
        ເປັນພື້ນຖານໄປສູ່ທັກສະ white hat hacking
      </p>

      <div class="quick-stats">
        <div class="stat">
          <span class="stat-num">2+</span>
           <span class="stat-label">PROJECTS</span>
        </div>
        <div class="stat">
          <span class="stat-num">4+</span>
          <span class="stat-label">TECH STACKS</span>
        </div>
        <div class="stat">
          <span class="stat-num">3RD</span>
          <span class="stat-label">YEAR STUDENT</span>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  #about {
    max-width: 1200px;
    margin:  0 auto;
  }

  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 9rem;
    align-items: start;
  }

  .photo-card {
    padding: 0;
    overflow: hidden;
  }

  .terminal-dots {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.75rem 1rem;
    background: rgba(0, 0, 0, 0.3);
    border-bottom: 1px solid var(--border);
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  .dot.red {background: #ff5f56; }
  .dot.yellow {background: #ffbd2e; }
  .dot.green {background: #27c93f; }

  .file-name {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--text-secondary);
    margin-left: 0.5rem;
  }

  .photo-wrapper {
    position: relative;
    aspect-ratio: 1 / 1.15;
    overflow: hidden;
  }

  .photo-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 10%;
    filter: grayscale(40%) contrast(1.15) brightness(0.9);
    transition: filter 0.4s ease;
  }


  .photo-wrapper::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 60%, var(--accent-glow) 100%);
  pointer-events: none;
  }

  .photo-card:hover img {
    filter: grayscale(0%) contrast(1);
  }

  .meta-line {
    font-family: var(--font-mono);
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
  }

  .key { color: var(--accent-bright); }
  .val { color: var(--text-secondary); }

   .bio-content h2 {
    font-size: 2rem;
    margin: 0.5rem 0 1.5rem;
  }

  .bio-text {
    margin-bottom: 1.2rem;
  }

  .quick-stats {
  display: flex;
  gap: 2.5rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
  }

  .stat {
    display: flex;
    flex-direction: column;
  }

  .stat-num {
    font-family: var(--font-display);
    font-size: 2rem;
    color: var(--accent-bright);
    font-weight: 600;
    line-height: 1;
  }

  .stat-label {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-secondary);
    letter-spacing: 0.05em;
    margin-top: 0.4rem;
  }

  @media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
    }
  }
</style>