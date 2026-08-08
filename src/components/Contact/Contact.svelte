<script>
  import { scrollReveal } from '../../lib/scrollReveal.js';
  import heroIllustration from '../../assets/hero-illustration.svg.svg';

  let name = "";
  let email = "";
  let message = "";

  const myEmail = "sukanya28988lsd@gmail.com";

  function handleSubmit() {
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
  }
</script>

<section id="contact" class="contact-section">
  <div class="contact-inner">
    <div class="contact-heading" use:scrollReveal>
      <p class="section-label">CONTACT</p>
      <h2>Get In Touch</h2>
      <p class="contact-sub">ມີໂຄງການ ຫຼື ຄຳຖາມ? ສົ່ງຂໍ້ຄວາມຫາຂ້ອຍໄດ້ເລີຍ</p>
    </div>

    <div class="contact-grid">
      <div class="contact-info" use:scrollReveal>
        <div class="code-card">
          <div class="code-card-header">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="filename">contact.json</span>
          </div>
          <div class="contact-photo">
            <img src={heroIllustration} alt="Contact illustration">
          </div>
          <pre class="code-body">{`{
            email: "sukanya28988lsd@gmail.com",
            location: "Vientiane, Laos",
            status: "open to internship",
            response: "within 24 hours"
        }`}</pre>
        </div>
    </div>

      <form class="contact-form" use:scrollReveal={{ delay: 150 }} on:submit|preventDefault={handleSubmit}>
        <div class="form-group">
          <label for="name">Name</label>
          <input
             type="text"
             id="name"
             bind:value={name}
             placeholder="ຊື່ຂອງເຈົ້າ"
             required
          />
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input 
            type="email"
            id="email"
            bind:value={email}
            placeholder="your@email.com"
            required
          />
        </div>

        <div class="form-group">
          <label for="message">Message</label>
          <textarea
            id="message"
            bind:value={message}
            placeholder="ຂຽນຂ້ຄວາມຂອງເຈົ້າ..."
            rows="5"
            required
            ></textarea>
        </div>

        <button type="submit" class="btn btn-primary submit-btn">Send Message</button>
      </form>
    </div>
  </div>
</section>

<style>
  .contact-section {
    padding: 5rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }
  .contact-inner {
    max-width: 1000px;
    margin: 0 auto;
  }
  .contact-heading {
    text-align: center;
    margin-bottom: 3rem;
  }
  .section-label {
    color: var(--accent-bright);
    font-family: var(--font-mono);
    letter-spacing: 2px;
    font-size: 0.85rem;
  }
  .contact-sub {
    color: var(--text-secondary);
  }

  .contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: stretch;
  }

 .code-card {
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  box-shadow: var(--shadow-elevated), var(--shadow-glow);
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
  }

  .code-card-header {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0.6rem 0.9rem;
    background: var(--bg);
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
  line-height: 1.8;
  color: var(--text-primary);
  white-space: pre-wrap;
  flex: 1;
  }
  .contact-photo {
  padding: 1rem 1.2rem 0;
  }
  .contact-photo img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: contain;
  padding: 0.5rem 0;
  }

  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }
  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  label {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--text-secondary);
  }
  input, textarea {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0.8rem 1rem;
    color: var(--text-primary);
    font-family: inherit;
    font-size: 0.95rem;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
  }
  input:focus, textarea:focus {
    outline: none;
    border-color: var(--accent-bright);
    box-shadow: 0 0 0 3px var(--accent-glow);
  }
  textarea {
    resize: vertical;
  }
  .submit-btn {
    width: 100%;
    justify-content: center;
    margin-top: 0.5rem;
  }

  @media (max-width: 768px) {
    .contact-grid {
      grid-template-columns: 1fr;
    }
  }
</style>