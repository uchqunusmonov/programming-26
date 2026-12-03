---
path: '/part-13/1-pygame'
title: 'Pygame'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz kompyuteringizga pygame library (kutubxona) o'rnatgan bo'lasiz
- Siz pygame oynasini yaratishni va dasturdan chiqishni bilib olasiz
- Siz faylda saqlangan rasmni pygame oynasida ishlata olasiz

</text-box>

Ushbu kurs materialining oxirgi ikki qismida pygame library bilan yaqindan tanishamiz. Bu o'yinlarni dasturlash uchun mo'ljallangan Python library-si. U grafik elementlarni yaratishga, klaviatura va sichqonchadan keladigan event-larni (hodisa) qayta ishlashga hamda o'yinlar uchun zarur bo'lgan boshqa imkoniyatlarni amalga oshirishga yordam beradi.

## pygame-ni o'rnatish

### Linux

Command line (buyruqlar satri) oynasini oching, `pip3 install pygame` deb yozing va `enter` tugmasini bosing.

<img src="pygame_linux.png">

Bu pygame library-sini kompyuteringizga o'rnatishi kerak.

### Windows

Menyuni ochib, `cmd` deb yozing va `enter` tugmasini bosib Windows terminalini oching:

<img src="13_1_1.png">

Buyruqlar satri interpretatori oynasi ochilishi kerak. `pip3 install pygame` deb yozing va `enter` tugmasini bosing.

Bu pygame library-sini kompyuteringizga o'rnatishi kerak.

O'rnatish uchun tizim administratori huquqlari kerak bo'lishi mumkin. Agar yuqoridagi usul ishlamasa, terminal ilovasini administrator sifatida ishga tushirib ko'ring: Windows menyusini oching, CMD ilovasini toping, ustiga sichqonchaning o'ng tugmasini bosing va "Run as administrator" (administrator sifatida ishga tushirish) ni tanlang.

pygame-ni o'rnatish va undan foydalanish uchun Python o'rnatilgan joy path-ga (yo'l) qo'shilgan bo'lishi kerak, buni [shu yerda](https://www.mooc.fi/en/installation/vscode/#python3) ko'rsatilganidek bajaring.

### Mac

_Terminal_-ni oching, masalan, yuqori o'ng burchakdagi lupa belgisi orqali:

<img src="13-1-2.png">

Qidiruv vositasi ochilishi kerak. `terminal` deb yozing va `enter` tugmasini bosing:

<img src="13-1-3.png">

Quyidagini yozing va `enter` tugmasini bosing:

`pip3 install pygame`

<img src="13-1-4.png">

Bu pygame library-sini kompyuteringizga o'rnatishi kerak.

## Birinchi dasturingiz

Mana pygame o'rnatilishi to'g'ri ishlayotganini tekshirish uchun oddiy program (dastur):

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

window.fill((0,0,0))
pygame.display.flip()

while True:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            exit()
```

Bu dastur ishga tushirilganda oyna ko'rsatilishi kerak:

<img src="pygame_first.gif">

Dastur faqat oynani ko'rsatishdan iborat va foydalanuvchi oynani yopguncha ishlaydi.

Buning uchun zarur bo'lgan qadamlarni batafsilroq ko'rib chiqamiz. Birinchi qator pygame library-sini ishlatishga tayyorlaydi: `import pygame`. Keyingi buyruq `pygame.init` pygame module-larini (modul) ishga tushiradi, undan keyingisi esa `pygame.display.set_mode` function-i (funksiya) yordamida oyna yaratadi.

```python
pygame.init()
window = pygame.display.set_mode((640, 480))
```

`set_mode` function-i oyna o'lchamlarini argument (argument) sifatida qabul qiladi. `(640, 480)` tuple-i (kortej) oyna eni 640 piksel, bo'yi esa 480 piksel ekanini bildiradi. `window` variable nomi (o'zgaruvchi) orqali keyinchalik oynaga murojaat qilish mumkin, masalan, unga biror narsa chizish uchun.

Quyidagi ikki buyruq aynan shuni bajaradi:

```python
window.fill((0, 0, 0))
pygame.display.flip()
```

`fill` method-i (metod) oynani argument sifatida berilgan rang bilan to'ldiradi. Bu holda rang qora bo'lib, u `(0, 0, 0)` tuple-idagi RGB qiymati sifatida berilgan. `pygame.display.flip` oyna mazmunini yangilaydi.

Ushbu boshlang'ich buyruqlardan so'ng dasturning _asosiy sikli_ (main loop) boshlanadi:

```python
while True:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            exit()
```

Asosiy sikl operatsion tizim dasturga uzatgan barcha event-larni qayta ishlaydi. Har bir iteratsiyada `pygame.event.get` function-i oldingi iteratsiyadan beri to'plangan event-lar ro'yxatini (list) qaytaradi.

Yuqoridagi misolda dastur faqat `pygame.QUIT` turidagi event-larni qayta ishlaydi. Bu event, masalan, oyna burchagidagi yopish tugmasi bosilganda yuzaga keladi. Agar `pygame.QUIT` event-i yuzaga kelsa, dastur `exit` function-i orqali tugaydi.

Dasturingiz `pygame.QUIT` event-ini qayta ishlamasa nima bo'lishini sinab ko'rishingiz mumkin. Bunda yopish tugmasini bosish hech narsa qilmaydi, bu esa foydalanuvchini chalkashtiradi. Dastur buyruqlar satridan ishga tushirilgani uchun, uni baribir buyruqlar satridan Control+C bilan to'xtatishingiz mumkin.

## Rasm qo'shish

Oynaga rasm qo'shamiz:

```python
import pygame

pygame.init()
window = pygame.display.set_mode((640, 480))

robot = pygame.image.load("robot.png")

window.fill((0, 0, 0))
window.blit(robot, (100, 50))
pygame.display.flip()

while True:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            exit()
```

Dastur `robot.png` faylida saqlangan quyidagi robot rasmidan foydalanadi:

<img src="robot.png">

`robot.png` fayli dasturingizning manba kodi bilan bir xil papkada bo'lishi kerak, aks holda dastur uni topa olmaydi. Ushbu qismdagi mashq (exercise) shablonlarida rasmlar mashq papkasida tayyor turibdi.

Oyna endi quyidagicha ko'rinishi kerak:

<img src="pygame_pic.gif">

`pygame.image.load` function-i `robot.png` faylidagi rasmni yuklaydi va unga havola (reference) ni `robot` nomli variable-da saqlaydi. `blit` method-i rasmni `(100, 50)` joyida chizadi, `pygame.display.flip` function-i esa avvalgidek oyna mazmunini yangilaydi. `(100, 50)` joy rasmning _yuqori chap burchagi_ oyna ichida shu joyda ekanini bildiradi.

pygame-da koordinatalar boshi `(0, 0)` oynaning yuqori chap burchagida joylashgan. x koordinatalari o'ngga qarab, y koordinatalari esa pastga qarab ortadi, shuning uchun pastki o'ng burchakning koordinatalari `(640, 480)` bo'ladi. Bu, masalan, matematikada koordinatalar odatda qanday qo'llanilishiga teskari, lekin dasturlash sohasida ancha keng tarqalgan va unga ko'nikib olish foydali.

Rasmni yuklaganingizdan keyin, uni bir oyna ichida ko'p marta ishlatishingiz mumkin. Quyidagi kod robot rasmini uch xil joyda chizadi:

```python
window.blit(robot, (0, 0))
window.blit(robot, (300, 0))
window.blit(robot, (100, 200))
```

Natijada oyna quyidagicha ko'rinishi kerak:

<img src="pygame_pic2.gif">

Bu yerda rasmning joyini uning oyna markazida turadigan qilib belgilaymiz:

```python
width = robot.get_width()
height = robot.get_height()
window.blit(robot, (320-width/2, 240-height/2))
```

Oyna endi quyidagicha ko'rinishi kerak:

<img src="pygame_pic3.gif">

`get_width` method-i rasmning enini, `get_height` method-i esa bo'yini qaytaradi, ikkalasi ham piksellarda. Oynaning markazi uning eni va bo'yining yarmida, ya'ni `(320, 240)` joyda. Shundan rasmning yuqori chap burchagi uchun mos joyni hisoblash mumkin, shunda rasm aynan markazda turadi.

<text-box variant='hint' name='Pygame mashqlari'>

Kursning ushbu qismidagi mashqlar uchun avtomatik testlar yo'q, chunki natijalar ko'z bilan tekshiriladi. Yechimingizni serverga yuborganingizda, test amalga oshirilishidan qat'i nazar, ballar avtomatik beriladi. Yechimingizni faqat tayyor bo'lganda va mashq tavsifiga mos kelganda yuboring. Mashqlarda avtomatik testlar bo'lmasligi mumkin, lekin kurs xodimlari baribir yechimingizni ko'radi. Shuningdek, to'liq bo'lmagan yechimni TMC Paste-ga yuborish ham avtomatik ball beradi, shuning uchun ushbu qismdagi mashqlar bo'yicha yordam so'rayotganda undan foydalanmaslik kerak. Kursning yordam kanallarida yordam so'rayotganda [Pastebin.com](https://pastebin.com/) yoki boshqa internet pastebin xizmatidan foydalanishingiz mumkin.

Agar yechimingiz mashq tavsifiga aniq mos kelmasa, ushbu qismdagi mashqlar uchun berilgan ballarni yo'qotishingiz mumkin.

</text-box>

<programming-exercise name='Four robots' tmcname='part13-01_four_robots'>

Iltimos, oynaning to'rt burchagining har biriga bittadan robot chizadigan dastur yozing. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_four.gif">

</programming-exercise>

<programming-exercise name='Robots in a row' tmcname='part13-02_robots_row'>

Iltimos, bir qatorda o'nta robot chizadigan dastur yozing. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_row.gif">

</programming-exercise>

<programming-exercise name='A hundred robots' tmcname='part13-03_hundred_robots'>

Iltimos, yuzta robot chizadigan dastur yozing: o'nta qator, har bir qatorda o'ntadan robot. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_hundred.gif">

</programming-exercise>

<programming-exercise name='Random robots' tmcname='part13-04_random_robots'>

Iltimos, tasodifiy joylarda _mingta_ robot chizadigan dastur yozing. Yakuniy natija quyidagicha ko'rinishi kerak:

<img src="pygame_thousand.gif">

</programming-exercise>
