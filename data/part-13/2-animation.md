---
path: '/part-13/2-animation'
title: 'Animatsiya'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz pygame yordamida animatsiya yaratishni bilib olasiz
- Siz dastur tezligini belgilash uchun soatdan (clock) foydalana olasiz
- Siz animatsiyalaringizda asosiy trigonometrik funksiyalardan foydalana olasiz

</text-box>

Ko'plab o'yinlarda harakatlanuvchi qahramonlar bor, shuning uchun mantiqiy keyingi qadam animatsiya yaratishdir. Bir xil rasmni ekranning turli joylarida chizib, o'zgarishlarni to'g'ri vaqtga moslab, harakat illyuziyasini yaratishimiz mumkin.

## Animatsiya yaratish

Quyidagi kod pygame oynasida robot chapdan o'ngga harakatlanadigan animatsiya yaratadi:

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

robot = pygame.image.load("robot.png")

x = 0
y = 0
clock = pygame.time.Clock()

while True:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            exit()

    window.fill((0, 0, 0))
    window.blit(robot, (x, y))
    pygame.display.flip()

    x += 1
    clock.tick(60)
```

Bu ishga tushirilganda natija quyidagicha ko'rinishi kerak:

<img src="pygame_animation.gif">

Ishtirok etayotgan buyruqlarni batafsilroq ko'rib chiqamiz. Rasmning ekrandagi harakatini kuzatmoqchi bo'lsak, uning joylashuvini bilishimiz kerak, shuning uchun rasmning yuqori chap burchagi koordinatalari uchun ikkita variable (o'zgaruvchi) bor:

```python
x = 0
y = 0
```

Bundan tashqari, animatsiya tezligi aynan kerakli darajada bo'lishini ta'minlash uchun ishlatadigan soatimiz (clock) ham bor:

```python
clock = pygame.time.Clock()
```

Asosiy sikl (loop) har bir iteratsiyada rasmni uning joriy joyida chizadi:

```python
    window.fill((0, 0, 0))
    window.blit(robot, (x, y))
    pygame.display.flip()
```

Avval `fill` method-i (metod) oynani avvalgidek qora rang bilan to'ldiradi. Rang rangning RGB qiymatlarini o'z ichiga olgan tuple (kortej) sifatida beriladi. Bu holda argument (argument) `(0, 0, 0)` bo'lib, bu uch komponentaning uchalasi, ya'ni qizil, yashil va ko'k, 0 qiymatga ega ekanini bildiradi. Har bir komponent 0 dan 255 gacha qiymat olishi mumkin. Shunday qilib, agar argument sifatida `(255, 255, 255)` bersak, oq oyna hosil bo'ladi, `(255, 0, 0)` bersak esa qizil oyna hosil bo'ladi. RGB rang kodlari raqamli ranglarning asosini tashkil qiladi va ular bilan ishlash uchun internetda ko'plab vositalar bor, masalan, [RGB Color Codes Chart](https://www.rapidtables.com/web/color/RGB_Color.html).

Oyna rang bilan to'ldirilgandan so'ng, rasm `blit` method-i yordamida berilgan joyda chiziladi. Keyin oyna mazmuni `pygame.display.flip` function-i (funksiya) bilan yangilanadi.

Nihoyat, `x`-da saqlangan qiymat bittaga oshiriladi, bu esa rasmni har bir iteratsiyada bir piksel o'ngga suradi:

```python
    x += 1
```

Oxirida soatning `tick` method-i chaqiriladi:

```python
    clock.tick(60)
```

`tick` method-i animatsiya tezligini boshqaradi. `60` argumenti sikl sekundiga 60 marta bajarilishi kerakligini bildiradi, ya'ni rasm har sekundda 60 piksel o'ngga suriladi. Bu o'yinlarda ishlatiladigan _FPS_ yoki _frames per second_ (sekundiga kadrlar soni) qiymatiga taxminan mos keladi.

Asosan, `tick` method-i animatsiya har bir kompyuterda bir xil tezlikda ishlashini ta'minlaydi. Agar bunday vaqtni boshqarish bo'lmasa, animatsiya tezligi kompyuter tezligiga bog'liq bo'lib qolardi.

## Devordan qaytish

Oldingi animatsiya boshqa jihatdan a'lo edi, lekin robot devorga yetganda, u shunchaki ko'zdan g'oyib bo'lguncha davom etdi. Keling, robot devordan qaytadigan qilaylik.

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

robot = pygame.image.load("robot.png")

x = 0
y = 0
velocity = 1
clock = pygame.time.Clock()

while True:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            exit()

    window.fill((0, 0, 0))
    window.blit(robot, (x, y))
    pygame.display.flip()
    
    x += velocity
    if velocity > 0 and x+robot.get_width() >= 640:
        velocity = -velocity
    if velocity < 0 and x <= 0:
        velocity = -velocity

    clock.tick(60)
```

Yuqoridagi kod ishga tushirilganda quyidagicha ko'rinishi kerak:

<img src="pygame_animation2.gif">

Harakat yo'nalishini belgilaydigan yangi `velocity` variable-i bor. Agar qiymat noldan katta bo'lsa, harakat o'ngga, noldan kichik bo'lsa, harakat chapga yo'nalgan. Aniqroq aytganda, bu holda qiymat `1` bo'lsa, robot o'ngga, `-1` bo'lsa, robot chapga harakatlanadi.

Quyidagi qatorlar robotni yon devorlardan qaytaradi:

```python
    if velocity > 0 and x+robot.get_width() >= 640:
        velocity = -velocity
    if velocity < 0 and x <= 0:
        velocity = -velocity
```

Agar tezlik noldan katta bo'lsa, ya'ni robot o'ngga harakatlanayotgan bo'lsa va rasmning o'ng chekkasi oynaning o'ng chekkasidan o'tib ketsa, yo'nalish teskarisiga o'zgaradi va robot chapga harakatlana boshlaydi. Xuddi shunday, agar tezlik noldan kichik bo'lsa, ya'ni robot chapga harakatlanayotgan bo'lsa va rasmning chap chekkasi oynaning chap chekkasiga yetsa, yo'nalish yana teskarisiga o'zgaradi va robot yana o'ngga harakatlana boshlaydi.

Bu robotni oynaning chap chekkasidan o'ng chekkasigacha, so'ng yana chapga, undan keyin yana o'ngga harakatlantiradi va bu cheksiz takrorlanadi.

## Aylanish

Yana bir animatsiya yaratamiz. Bu safar robot oyna markazi atrofida doira bo'ylab _aylanishi_ kerak:

```python
import pygame
import math

pygame.init()
window = pygame.display.set_mode((640, 480))

robot = pygame.image.load("robot.png")

angle = 0
clock = pygame.time.Clock()

while True:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            exit()

    x = 320+math.cos(angle)*100-robot.get_width()/2
    y = 240+math.sin(angle)*100-robot.get_height()/2

    window.fill((0, 0, 0))
    window.blit(robot, (x, y))
    pygame.display.flip()

    angle += 0.01
    clock.tick(60)
```

Yuqoridagi kod ishga tushirilganda quyidagicha ko'rinishi kerak:

<img src="pygame_rotation.gif">

Nisbatan aniq doira bo'ylab aylanish ba'zi asosiy trigonometrik funksiyalar yordamida amalga oshiriladi. `angle` variable-i robot joylashuvining oyna markaziga va u orqali o'tuvchi gorizontal chiziqqa nisbatan burchagini saqlaydi. Robot joylashuvi koordinatalarini hisoblash uchun Python math module-idagi (modul) sinus va kosinus funksiyalaridan foydalaniladi:

```python
        x = 320+math.cos(angle)*100-robot.get_width()/2
        y = 240+math.sin(angle)*100-robot.get_height()/2
```

Robot oyna markazi atrofida radiusi 100 bo'lgan doira bo'ylab aylanadi. Bu holatda gipotenuza doira radiusidir. Kosinus funksiyasi to'g'ri burchakli uchburchakning _qo'shni_ katetining gipotenuzaga nisbatini beradi, ya'ni u bizga joylashuvning `x` koordinatasini beradi. Sinus funksiyasi _qarama-qarshi_ katetning uzunligini, ya'ni `y` koordinatasini beradi. Keyin joylashuv rasm o'lchamiga moslashtiriladi, shunda doira markazi oyna markazida bo'ladi.

Har bir iteratsiyada `angle` qiymati 0.01 ga oshiriladi. Radianlardan foydalanayotganimiz uchun to'liq aylana 2π ga teng, bu taxminan 6.28. Robotning to'liq aylana bo'ylab yurishi uchun taxminan 628 iteratsiya kerak bo'ladi, sekundiga 60 iteratsiya bilan bu 10 soniyadan sal ko'proq vaqt oladi.

<programming-exercise name='Vertical movement' tmcname='part13-05_vertical_movement'>

Iltimos, robot cheksiz sikl bo'ylab yuqoriga va pastga harakatlanadigan animatsiya yarating. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_vertical.gif">

</programming-exercise>

<programming-exercise name='Round the perimeter' tmcname='part13-06_round_the_perimeter'>

Iltimos, robot oyna perimetri bo'ylab yuradigan animatsiya yarating. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_perimeter.gif">

</programming-exercise>

<programming-exercise name='Two robots' tmcname='part13-07_two_robots'>

Iltimos, ikkita robot chapga va o'ngga oldinga-orqaga harakatlanadigan animatsiya yarating. Pastdagi robot yuqoridagisidan ikki barobar tez harakatlanishi kerak. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_move2.gif">

</programming-exercise>

<programming-exercise name='Robots in a circle' tmcname='part13-08_robot_circle'>

Iltimos, o'nta robot doira bo'ylab aylanadigan animatsiya yarating. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_circle.gif">

</programming-exercise>

<programming-exercise name='Bouncing ball' tmcname='part13-09_bouncing_ball'>

Iltimos, to'p oyna chekkalaridan qaytadigan animatsiya yarating. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_bounce.gif">

Mashq shablonida `ball.png` rasmi mavjud.

</programming-exercise>

<programming-exercise name='Robot invasion' tmcname='part13-10_robot_invasion'>

Iltimos, robotlar osmondan tasodifiy tushadigan animatsiya yarating. Robot yerga yetganda, u chapga yoki o'ngga harakatlana boshlaydi va oxirida ekrandan chiqib ketadi. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_invasion.gif">

</programming-exercise>
