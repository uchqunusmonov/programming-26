import React from "react"
import Helmet from "react-helmet"
import Layout from "../templates/Layout"
import Container from "../components/Container"
import { withLoginStateContext } from "../contexes/LoginStateContext"

const Credits = () => (
  <Layout>
    <Container>
      <Helmet title="Material va uning mualliflari haqida" />
      <h1>Material va uning mualliflari haqida</h1>
      <p>
        Asl kursni Xelsinki universitetining{" "}
        <a
          href="https://www.helsinki.fi/en/researchgroups/data-driven-education"
          target="_blank"
          rel="noopener noreferrer"
        >
          Agile Education Research tadqiqot guruhi
        </a>{" "}
        yaratgan.
      </p>
      <h2>Kurs materiali</h2>

      <p>
        Kurs materiali va mashqlar mualliflari Erkki Kaila, Antti Laaksonen va
        Matti Luukkainen. Kursdagi bir nechta mashq Arto Hellas (né Vihavainen)
        qalamiga mansub.
      </p>
      <p>
        Kurs materiali{" "}
        <a
          href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Creative Commons BY-NC-SA 4.0
        </a>{" "}
        litsenziyasi ostida tarqatiladi, shuning uchun asl mualliflarning
        ismlari olib tashlanmasa, undan erkin foydalanishingiz va uni
        tarqatishingiz mumkin. Agar materialga o'zgartirish kiritib,
        o'zgartirilgan versiyani tarqatmoqchi bo'lsangiz, u ham xuddi shu
        litsenziya ostida bo'lishi kerak. Materialdan alohida ruxsatsiz tijorat
        maqsadlarida foydalanish taqiqlanadi.
      </p>

      <h2>O'zbekcha tarjima</h2>

      <p>
        Ushbu sayt asl kurs materialining notijorat, ta'limiy maqsaddagi
        o'zbekcha tarjimasidir. Asl kurs:{" "}
        <a
          href="https://programming-26.mooc.fi"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://programming-26.mooc.fi
        </a>
        , asl manba kodi:{" "}
        <a
          href="https://github.com/rage/programming-26"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://github.com/rage/programming-26
        </a>
        . Tarjimaga ham asl kontentning litsenziya shartlari (Creative Commons
        BY-NC-SA 4.0) tatbiq etiladi.
      </p>

      <h2>Kursda ishlatiladigan texnologiyalar</h2>

      <p>
        Kurs saytini{" "}
        <a
          href="https://github.com/nygrenh"
          target="_blank"
          rel="noopener noreferrer"
        >
          Henrik Nygren
        </a>{" "}
        va{" "}
        <a
          href="https://github.com/redande"
          target="_blank"
          rel="noopener noreferrer"
        >
          Antti Leinonen
        </a>{" "}
        yaratgan. Xelsinki universitetining{" "}
        <a
          href="https://www.helsinki.fi/en/researchgroups/data-driven-education"
          target="_blank"
          rel="noopener noreferrer"
        >
          Agile Education Research tadqiqot guruhi
        </a>{" "}
        kursda ishlatiladigan dasturlash mashqlarini yuborish muhitini (
        <a href="https://tmc.mooc.fi" target="_blank" rel="noopener noreferrer">
          Test My Code
        </a>
        ) va uning dasturlash muhitlari uchun plaginlarini, kurs materialidagi
        testlar tizimini va boshqa funksiyalarni yaratgan.
      </p>
    </Container>
  </Layout>
)

export default withLoginStateContext(Credits)
