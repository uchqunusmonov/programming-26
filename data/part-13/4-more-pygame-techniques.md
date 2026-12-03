---
path: '/part-13/4-more-pygame-techniques'
title: "Pygame'ning qo'shimcha usullari"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz pygame oynasining sarlavhasini o'rnatishni bilib olasiz
- Siz pygame yordamida shakllar chiza olasiz
- Siz oynangizda matnni qanday ko'rsatishni bilib olasiz

</text-box>

## Oyna sarlavhasi

Agar "pygame window" o'rniga oyna sarlavhasida dasturning haqiqiy nomi bo'lsa, dasturlaringiz professionalroq ko'rinadi. Sarlavha `pygame.display.set_caption` function-i (funksiya) yordamida o'rnatiladi:

```python
pygame.display.set_caption("Great Adventure")
```

## Shakllar chizish

Quyidagi dastur ekranda to'rtburchak, doira va chiziq chizadi:

```python
import pygame

pygame.init()
display = pygame.display.set_mode((640, 480))
display.fill((0, 0, 0))

pygame.draw.rect(display, (0, 255, 0), (50, 100, 200, 250))
pygame.draw.circle(display, (255, 0, 0), (200, 150), 40)
pygame.draw.line(display, (0, 0, 255), (80, 120), (300, 160), 2)

pygame.display.flip()

while True:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            exit()
```

Yuqoridagi kod ishga tushirilganda quyidagicha ko'rinishi kerak:

<img src="pygame_shapes.gif">

## Matn chizish

pygame-da matn ikki bosqichda chiziladi: avval kerakli matnni o'z ichiga olgan rasm yaratamiz, so'ng bu rasm ekranga chiziladi. Bu quyidagicha ishlaydi:

```python
import pygame

pygame.init()
display = pygame.display.set_mode((640, 480))
display.fill((0, 0, 0))

game_font = pygame.font.SysFont("Arial", 24)
text = game_font.render("Moikka!", True, (255, 0, 0))
display.blit(text, (100, 50))
pygame.display.flip()

while True:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            exit()
```

Yuqoridagi kod ishga tushirilganda quyidagicha ko'rinishi kerak:

<img src="pygame_text.gif">

Bu yerda `pygame.font.SysFont` method-i (metod) 24 o'lchamdagi Arial tizim shriftidan foydalanadigan shrift obyektini (object) yaratadi. Keyin `render` method-i berilgan matnning berilgan rangdagi rasmini yaratadi. Bu rasm avvalgidek `blit` method-i bilan oynada chiziladi.

Eslatma: turli tizimlarda turli shriftlar mavjud bo'ladi. Agar bu dastur bajarilayotgan tizimda Arial shrifti bo'lmasa, garchi Arial ko'pchilik tizimlarda mavjud bo'lgan juda keng tarqalgan shrift bo'lsa ham, uning o'rniga standart tizim shrifti ishlatiladi. Agar o'yiningiz uchun ma'lum bir shrift albatta kerak bo'lsa, shrift faylini o'yin papkasiga qo'shib, uning joylashuvini `pygame.font.Font` method-iga ko'rsatishingiz mumkin.

## Mashqlar

Mana kurs materialining ushbu qismida o'rganganlaringizni mashq qilish uchun yana bir nechta murakkabroq mashqlar.

<programming-exercise name='Clock' tmcname='part13-16_clock'>

Iltimos, tizim vaqtini ko'rsatadigan soat siferblatini namoyish etuvchi dastur yozing. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_clock.gif">

</programming-exercise>

<programming-exercise name='Asteroids' tmcname='part13-17_asteroids'>

Iltimos, osmondan asteroidlar tushadigan o'yin yarating. O'yinchi robotni chapga va o'ngga harakatlantiradi va tushayotgan toshlarni yig'ishga harakat qiladi. O'yinchi yig'ilgan har bir asteroid uchun bir ball oladi, umumiy ballar soni esa oynaning yuqori qismida ko'rsatiladi. O'yinchi asteroidni o'tkazib yuborganda o'yin tugaydi. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_asteroids.gif">

Eslatma: yuqoridagi animatsiya kursning fincha versiyasidan olingan. Yuqorida ko'rsatilgan fincha "Pisteet" so'zi o'rniga "Points" so'zidan foydalanishingiz mumkin.

Mashq shablonida asteroid uchun `rock.png` rasmi mavjud.

</programming-exercise>

Iltimos, kursning ushbu qismi bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="9b57c7ea-8983-507f-93e7-243be766e2ad"></quiz>

