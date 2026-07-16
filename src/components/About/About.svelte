<script>
  const education = {
    year: "ນັກສຶກສາປີ 3",
    faculty: "ຄະນະວິທະຍາສາດທຳມະຊາດ",
    major: "ສາຂາການພັດທະນາໂປແກຣມຄອມພິວເຕີ",
    university: "ມະຫາວິທະຍາໄລແຫ່ງຊາດ"
  };
</script>

<section id="about">
  <h2>About Me</h2>

  <div class="education">
    <p>{education.year} · {education.faculty}</p>
    <p>{education.major}</p>
    <p>{education.university}</p>
    <p class="status">🎓 ກຳລັງກຽມຕົວເຂົ້າສູ່ຊ່ວງຝຶກງານ</p>
  </div>

  <div class="bio">
    <p>
      ຂ້ອຍມັກຮຽນຮູ້ຜ່ານການລົງມືເຮັດ project ຈິງ ແລະ ແກ້ບັນຫາຈິງ
      ຄວບຄູ່ໄປກັບການສ້າງພື້ນຖານທິດສະດີໃຫ້ໜັກແໜ້ນ — ຈາກ POS System ສຳລັບຮ້ານຄ້າ
      ຈົນເຖິງລະບົບຈັດການເອກະສານ (Document Management System)
      ຂ້ອຍໄດ້ຝຶກຝົນທັງ frontend, backend, ແລະ database ຢ່າງເປັນລະບົບ
    </p>
    <p>
      ນອກຈາກນີ້ ຂ້ອຍຍັງມີຄວາມສົນໃຈໃນດ້ານ ethical hacking ແລະ ກຳລັງສຶກສາ Linux
      ເປັນພື້ນຖານໄປສູ່ທັກສະ white hat hacking
    </p>
  </div>
</section>

<style>
  section {
    padding: 3rem 2rem;
    max-width: 700px;
    margin: 0 auto;
  }
  .education {
    margin-bottom: 1.5rem;
  }
  .education p {
    margin: 0.2rem 0;
    opacity: 0.85;
  }
  .status {
    margin-top: 0.5rem;
    font-weight: bold;
  }
  .bio p {
    line-height: 1.7;
    margin-bottom: 1rem;
  }
</style>