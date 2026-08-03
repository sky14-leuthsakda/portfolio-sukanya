<script>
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
  <p class="section-label">CONTACT</p>
  <h2>Get In Touch</h2>
  <p class="contact-sub">ມີໂຄງການ ຫຼື ຄຳຖາມ? ສົ່ງຂໍ້ຄວາມຫາຂ້ອຍໄດ້ເລີຍ</p>

  <form class="contact-form" on:submit|preventDefault={handleSubmit}>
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

    <button type="submit" class="submit-btn">Send Message</button>
  </form>
</section>

<style>
  .contact-section {
    padding: 5rem 2rem;
    max-width: 600px;
    margin: 0 auto;
    text-align: center;
  }
  .section-label {
    color: #e63950;
    font-family: monospace;
    letter-spacing: 2px;
    font-size: 0.85rem;
  }
  .contact-sub {
    color: #888;
    margin-bottom: 2.5rem;
  }
  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    text-align: left;
  }
  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  label {
    font-family: monospace;
    font-size: 0.85rem;
    color: #aaa;
  }
  input, textarea {
    background: #0d0d0d;
    border: 1px solid #333;
    border-radius: 8px;
    padding: 0.8rem 1rem;
    color: #eee;
    font-family: inherit;
    font-size: 0.95rem;
    transition: border-color 0.2s, background 0.2s;
  }
  input:focus, textarea:focus {
    outline: none;
    border-color: #e63950;
    background: #150a0c;
  }
  textarea {
    resize: vertical;
  }
  .submit-btn {
    background: #e63950;
    border: none;
    color: #fff;
    font-weight: 600;
    padding: 0.9rem 1.5rem;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1rem;
    margin-top: 0.5rem;
    transition: background 0.2s, transform 0.2s;
  }
  .submit-btn:hover {
    background: #ff2b4a;
    transform: translateY(-2px);
  }
</style>