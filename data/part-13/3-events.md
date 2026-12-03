---
path: '/part-13/3-events'
title: 'Hodisalar'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz pygame event-lari (hodisa) bilan tanish bo'lasiz
- Siz tugmalar bosilishiga javob beradigan dastur yoza olasiz
- Siz sichqoncha event-lariga javob beradigan dastur yoza olasiz

</text-box>

Hozirgacha asosiy sikllarimiz (main loop) faqat oldindan belgilangan animatsiyalarni bajardi va faqat `pygame.QUIT` turidagi event-larga javob berdi, vaholanki sikl operatsion tizimdan barcha event-lar ro'yxatini oladi. Keling, boshqa turdagi event-lar bilan ham tanishamiz.

## Event-larni qayta ishlash

Bu dastur ishlayotgan vaqtda operatsion tizim pygame dasturiga uzatgan barcha event-lar haqidagi ma'lumotni chop etadi:

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

while True:
    for event in pygame.event.get():
        print(event)
        if event.type == pygame.QUIT:
            exit()
```

Faraz qilaylik, dastur biroz vaqt ishlab turdi, so'ng yopish tugmasi bosildi. Dastur quyidagi ma'lumotni chop etadi:

```x
<Event(4-MouseMotion {'pos': (495, 274), 'rel': (495, 274), 'buttons': (0, 0, 0), 'window': None})>
<Event(4-MouseMotion {'pos': (494, 274), 'rel': (-1, 0), 'buttons': (0, 0, 0), 'window': None})>
<Event(4-MouseMotion {'pos': (492, 274), 'rel': (-2, 0), 'buttons': (0, 0, 0), 'window': None})>
<Event(4-MouseMotion {'pos': (491, 274), 'rel': (-1, 0), 'buttons': (0, 0, 0), 'window': None})>
<Event(5-MouseButtonDown {'pos': (491, 274), 'button': 1, 'window': None})>
<Event(6-MouseButtonUp {'pos': (491, 274), 'button': 1, 'window': None})>
<Event(2-KeyDown {'unicode': 'a', 'key': 97, 'mod': 0, 'scancode': 38, 'window': None})>
<Event(3-KeyUp {'key': 97, 'mod': 0, 'scancode': 38, 'window': None})>
<Event(2-KeyDown {'unicode': 'b', 'key': 98, 'mod': 0, 'scancode': 56, 'window': None})>
<Event(3-KeyUp {'key': 98, 'mod': 0, 'scancode': 56, 'window': None})>
<Event(2-KeyDown {'unicode': 'c', 'key': 99, 'mod': 0, 'scancode': 54, 'window': None})>
<Event(3-KeyUp {'key': 99, 'mod': 0, 'scancode': 54, 'window': None})>
<Event(12-Quit {})>
```

Birinchi bir nechta event-lar sichqonchadan foydalanishga tegishli, so'ng klaviaturadan kelgan ba'zi event-lar bor, va nihoyat oxirgi event dasturni yopadi. Har bir event-ning kamida turi (type) bor, lekin ular sichqoncha ko'rsatkichining joylashuvi yoki bosilgan tugma kabi boshqa aniqlovchi ma'lumotlarni ham berishi mumkin.

Event tavsiflarini [pygame hujjatlarida](https://www.pygame.org/docs/ref/event.html) topishingiz mumkin, lekin ba'zan yuqoridagi kod bilan event-larni chop etib, o'zingiz javob bermoqchi bo'lgan narsa yuz berganda qaysi event paydo bo'lishini qidirish osonroq bo'ladi.

## Klaviatura event-lari

Bu dastur foydalanuvchi klaviaturadagi o'ng yoki chap strelka tugmasini bosgan event-larni qayta ishlay oladi. Dastur qaysi tugma bosilganini chop etadi.

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

while True:
    for event in pygame.event.get():
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_LEFT:
                print("left")
            if event.key == pygame.K_RIGHT:
                print("right")

        if event.type == pygame.QUIT:
            exit()
```

`pygame.K_LEFT` va `pygame.K_RIGHT` constant-lari (konstanta) chap va o'ng strelka tugmalariga ishora qiladi. Klaviaturadagi turli tugmalar uchun pygame constant-lari [pygame hujjatlarida](https://www.pygame.org/docs/ref/key.html#key-constants-label) keltirilgan.

Masalan, agar foydalanuvchi o'ng strelka tugmasini ikki marta, keyin chap tugmani bir marta, so'ng yana o'ng tugmani bir marta bossa, dastur quyidagini chop etadi

```x
right
right
left
right
```

Endi bizda belgini yoki _sprite_-ni (sprayt, harakatlanuvchi tasvir) ekranda strelka tugmalari bilan o'ngga va chapga harakatlantirish uchun kerakli barcha vositalar bor. Quyidagi kod buni amalga oshiradi:

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

robot = pygame.image.load("robot.png")
x = 0
y = 480-robot.get_height()

while True:
    for event in pygame.event.get():
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_LEFT:
                x -= 10
            if event.key == pygame.K_RIGHT:
                x += 10

        if event.type == pygame.QUIT:
            exit()

    window.fill((0, 0, 0))
    window.blit(robot, (x, y))
    pygame.display.flip()
```

Strelka tugmalaridan qanday foydalanishingizga qarab, dastur ishga tushirilganda quyidagicha ko'rinishi mumkin:

<img src="pygame_move_robot.gif">

Yuqoridagi kodda sprite-ning koordinata joylashuvini saqlaydigan `x` va `y` variable-lari (o'zgaruvchi) bor. `y` variable-i sprite oynaning pastki qismida paydo bo'ladigan qilib o'rnatilgan. `y` qiymati dastur bajarilishi davomida o'zgarmaydi. Biroq `x` qiymati foydalanuvchi o'ng strelka tugmasini bosganda 10 ga ortadi, chap strelka tugmasi bosilganda esa 10 ga kamayadi.

Dastur boshqa jihatdan ancha yaxshi ishlaydi, lekin yana harakatlanmoqchi bo'lganimizda har safar tugmani qayta bosish kerak. Tugma bosib turilganda harakat uzluksiz bo'lsa yaxshiroq bo'lardi. Quyidagi dastur aynan shu imkoniyatni beradi:

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

robot = pygame.image.load("robot.png")
x = 0
y = 480-robot.get_height()

to_right = False
to_left = False

clock = pygame.time.Clock()

while True:
    for event in pygame.event.get():
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_LEFT:
                to_left = True
            if event.key == pygame.K_RIGHT:
                to_right = True

        if event.type == pygame.KEYUP:
            if event.key == pygame.K_LEFT:
                to_left = False
            if event.key == pygame.K_RIGHT:
                to_right = False

        if event.type == pygame.QUIT:
            exit()

    if to_right:
        x += 2
    if to_left:
        x -= 2

    window.fill((0, 0, 0))
    window.blit(robot, (x, y))
    pygame.display.flip()

    clock.tick(60)
```

Kodda endi `to_right` va `to_left` variable-lari bor. Ular sprite har bir lahzada o'ngga yoki chapga harakatlanishi kerakmi yoki yo'qligi haqidagi ma'lumotni saqlaydi. Foydalanuvchi strelka tugmasini bosganda, tegishli variable-da saqlangan qiymat `True` bo'ladi. Tugma qo'yib yuborilganda esa qiymat `False` ga o'zgaradi.

Soat (clock) sprite harakatlarini vaqtga moslash uchun ishlatiladi, shunda ular har sekundda 60 marta sodir bo'lishi mumkin. Agar strelka tugmasi bosilgan bo'lsa, sprite ikki piksel o'ngga yoki chapga suriladi. Bu tugma bosib turilsa, sprite sekundiga 120 piksel harakatlanishini bildiradi.

<programming-exercise name='Four directions' tmcname='part13-11_four_directions'>

Iltimos, o'yinchi klaviaturadagi strelka tugmalari bilan robotni to'rt yo'nalishda harakatlantira oladigan dastur yozing. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_four_directions.gif">

</programming-exercise>

<programming-exercise name='Four walls' tmcname='part13-12_four_walls'>

Iltimos, oldingi mashqdagi dasturni robot to'rt yo'nalishning birortasida ham oynadan tashqariga chiqib ketmaydigan qilib yaxshilang. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_four_walls.gif">

</programming-exercise>

<programming-exercise name='Two players' tmcname='part13-13_two_players'>

Iltimos, ikki o'yinchi har biri o'z robotini boshqaradigan dastur yozing. O'yinchilardan biri strelka tugmalaridan, ikkinchisi esa, masalan, w-s-a-d tugmalaridan foydalanishi kerak. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_two_players.gif">

</programming-exercise>

## Sichqoncha event-lari

Quyidagi kod sichqoncha ko'rsatkichi oyna ichida bo'lganda sichqoncha tugmasi bosilgan event-larga javob beradi:

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

while True:
    for event in pygame.event.get():
        if event.type == pygame.MOUSEBUTTONDOWN:
            print("you pressed the button number", event.button, "at location", event.pos)

        if event.type == pygame.QUIT:
            exit()
```

Bu dastur bajarilishi taxminan quyidagicha ko'rinishi kerak:

```x
you pressed the button number 1 at location (82, 135)
you pressed the button number 1 at location (369, 135)
you pressed the button number 1 at location (269, 297)
you pressed the button number 3 at location (515, 324)
```

1-raqamli tugma sichqonchaning chap tugmasini, 3-raqamli tugma esa o'ng tugmasini bildiradi. 

Keyingi dastur sichqoncha event-larini qayta ishlashni va ekranga rasm chizishni birlashtiradi. Foydalanuvchi sichqoncha ko'rsatkichi oyna chegarasi ichida bo'lganda sichqoncha tugmasini bossa, shu joyda robot rasmi chiziladi. 

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

robot = pygame.image.load("robot.png")

while True:
    for event in pygame.event.get():
        if event.type == pygame.MOUSEBUTTONDOWN:
            x = event.pos[0]-robot.get_width()/2
            y = event.pos[1]-robot.get_height()/2

            window.fill((0, 0, 0))
            window.blit(robot, (x, y))
            pygame.display.flip()

        if event.type == pygame.QUIT:
            exit()
```

Dastur bajarilishi quyidagicha ko'rinishi mumkin:

<img src="pygame_cursor.gif">

Quyidagi dastur robot sprite-i sichqoncha ko'rsatkichiga ergashadigan animatsiyani o'z ichiga oladi. Sprite-ning joylashuvi `robot_x` va `robot_y` variable-larida saqlanadi. Sichqoncha harakatlanganda, uning joylashuvi `target_x` va `target_y` variable-larida saqlanadi. Agar robot bu joyda bo'lmasa, u tegishli yo'nalishda harakatlanadi.

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

robot = pygame.image.load("robot.png")

robot_x = 0
robot_y = 0
target_x = 0
target_y = 0

clock = pygame.time.Clock()

while True:
    for event in pygame.event.get():
        if event.type == pygame.MOUSEMOTION:
            target_x = event.pos[0]-robot.get_width()/2
            target_y = event.pos[1]-robot.get_height()/2

        if event.type == pygame.QUIT:
            exit(0)

    if robot_x > target_x:
        robot_x -= 1
    if robot_x < target_x:
        robot_x += 1
    if robot_y > target_y:
        robot_y -= 1
    if robot_y < target_y:
        robot_y += 1

    window.fill((0, 0, 0))
    window.blit(robot, (robot_x, robot_y))
    pygame.display.flip()

    clock.tick(60)
```

Dasturning bajarilishi taxminan quyidagicha ko'rinishi kerak:

<img src="pygame_cursor2.gif">

<programming-exercise name='Robot and mouse' tmcname='part13-14_robot_and_mouse'>

Iltimos, robot sichqoncha ko'rsatkichiga ergashadigan dastur yozing, shunda robotning markazi doimo to'g'ridan-to'g'ri sichqoncha ko'rsatkichida bo'ladi. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_robot_cursor.gif">

</programming-exercise>

<programming-exercise name='The location of the robot' tmcname='part13-15_robot_location'>

Iltimos, robot oyna ichida tasodifiy joyda paydo bo'ladigan dastur yozing. O'yinchi sichqoncha bilan robotni bosganda, robot yangi joyga o'tadi. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_robot_location.gif">

</programming-exercise>
