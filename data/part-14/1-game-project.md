---
path: '/part-14/1-game-project'
title: "O'yin loyihasi"
hidden: false
---

Ushbu qismda biroz kattaroq o'yin yaratish uchun pygame-dan foydalanamiz. Bu klassik Sokoban o'yinining varianti bo'lib, unda o'yinchi robotni katakli maydonda harakatlantiradi va qutilarni imkon qadar kamroq yurish bilan to'g'ri joylarga itaradi.

Yakuniy natija quyidagicha ko'rinadi:

<img src="game.png">

## O'yin xaritasi

Keling, o'yinda ishlatiladigan xaritani chizishdan boshlaymiz. O'yin `Sokoban` class-ida (sinf) amalga oshiriladi, u o'yinni o'ynash uchun zarur bo'lgan barcha funksionallikni o'z ichiga oladi. Birinchi bosqichda class mazmuni quyidagicha:

```python
import pygame

class Sokoban:
    def __init__(self):
        pygame.init()
        
        self.load_images()
        self.new_game()
        
        self.height = len(self.map)
        self.width = len(self.map[0])
        self.scale = self.images[0].get_width()

        window_height = self.scale * self.height
        window_width = self.scale * self.width
        self.window = pygame.display.set_mode((window_width, window_height))

        pygame.display.set_caption("Sokoban")

        self.main_loop()

    def load_images(self):
        self.images = []
        for name in ["floor", "wall", "target", "box", "robot", "done", "target_robot"]:
            self.images.append(pygame.image.load(name + ".png"))

    def new_game(self):
        self.map = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
                    [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1],
                    [1, 2, 3, 0, 0, 0, 1, 0, 0, 1, 2, 3, 0, 0, 0, 0, 1],
                    [1, 0, 0, 1, 2, 3, 0, 2, 3, 0, 0, 0, 1, 0, 0, 0, 1],
                    [1, 0, 4, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1],
                    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]]

    def main_loop(self):
        while True:
            self.check_events()
            self.draw_window()

    def check_events(self):
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                exit()

    def draw_window(self):
        self.window.fill((0, 0, 0))

        for y in range(self.height):
            for x in range(self.width):
                square = self.map[y][x]
                self.window.blit(self.images[square], (x * self.scale, y * self.scale))

        pygame.display.flip()

if __name__ == "__main__":
    Sokoban()
```

Dastur ishga tushirilganda o'yinning boshlang'ich holati bilan oyna ko'rsatilishi kerak. Keling, buni amalga oshiradigan kodni batafsilroq ko'rib chiqamiz.

## Konstruktor

Class-ning constructor-i (konstruktor) pygame module-larini (modul) hamda o'yindagi muhim variable-lar (o'zgaruvchi) va ma'lumotlar tuzilmalarini ishga tushiradi. U shuningdek o'yinning asosiy sikl method-ini (metod) chaqiradi.

```python
    def __init__(self):
        pygame.init()
        
        self.load_images()
        self.new_game()
        
        self.height = len(self.map)
        self.width = len(self.map[0])
        self.scale = self.images[0].get_width()

        window_height = self.scale * self.height
        window_width = self.scale * self.width
        self.window = pygame.display.set_mode((window_width, window_height))

        pygame.display.set_caption("Sokoban")

        self.main_loop()
```

`load_images` method-i o'yinda ishlatiladigan rasmlarni `images` nomli list-ga (ro'yxat) yuklaydi. `new_game` method-i `map` nomli ikki o'lchamli list yaratadi, u o'yin boshida o'yin maydonining holatini o'z ichiga oladi.

`height` va `width` variable-lari o'yin maydoni o'lchamlariga qarab boshlang'ich qiymat oladi. `scale` variable-i maydondagi bitta katak tomonining uzunligini saqlaydi. Har bir rasm aynan bir xil o'lchamli kvadrat bo'lgani uchun, barcha kataklarning o'lchami shu bitta variable bilan ifodalanadi, va uning qiymati uchun birinchi rasmning eni yetarli. Xuddi shu qiymatdan butun maydonning eni va bo'yini hisoblash mumkin, bu esa o'yin maydonini ko'rsatish uchun mos o'lchamdagi oyna yaratishga imkon beradi.

## Rasmlarni yuklash

`load_images` method-i o'yinda ishlatiladigan barcha rasmlarni yuklaydi:

```python
    def load_images(self):
        self.images = []
        for name in ["floor", "wall", "target", "box", "robot", "done", "target_robot"]:
            self.images.append(pygame.image.load(name + ".png"))
```

O'yinda quyidagi rasmlardan foydalaniladi:

### Pol katagi

<img src="floor.png">

* Fayl nomi: `floor.png`
* List-dagi o'rni: 0

### Devor katagi

<img src="wall.png">

* Fayl nomi: `wall.png`
* List-dagi o'rni: 1

### Nishon katagi

<img src="target.png">

* Fayl nomi: `target.png`
* List-dagi o'rni: 2
* Robot qaysidir qutini shu katakka olib borishi kerak

### Quti

<img src="box.png">

* Fayl nomi: `box.png`
* List-dagi o'rni: 3

### Robot

<img src="robot.png">

* Fayl nomi: `robot.png`
* List-dagi o'rni: 4

### Nishon katagidagi quti

<img src="done.png">

* Fayl nomi: `done.png`
* List-dagi o'rni: 5
* Quti nishon katagiga olib borilgan

### Nishon katagidagi robot

<img src="target_robot.png">

* Fayl nomi: `target_robot.png`
* List-dagi o'rni: 6
* Robot bo'sh nishon katagida ham bo'lishi mumkin 

## Maydonni yaratish

`new_game` method-i o'yin maydonining boshlang'ich holatini yaratadi:

```python
    def new_game(self):
        self.map = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
                    [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1],
                    [1, 2, 3, 0, 0, 0, 1, 0, 0, 1, 2, 3, 0, 0, 0, 0, 1],
                    [1, 0, 0, 1, 2, 3, 0, 2, 3, 0, 0, 0, 1, 0, 0, 0, 1],
                    [1, 0, 4, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1],
                    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]]
```

Method `map` nomli ikki o'lchamli list yaratadi, u qaysi rasm qayerga qo'yilishini belgilash uchun rasmlarning _o'z_ list-idagi tartib raqamlaridan foydalanadi. Shu tarzda o'yin har bir vaqtda o'yin maydoni holatining yozuvini saqlaydi.

Eslatma: boshida maydondagi barcha joylar 0 dan 4 gacha bo'lgan sonni o'z ichiga oladi. 5 va 6 raqamlari kirmaydi, chunki boshida hech bir quti yoki robot nishon katagida emas.

## Asosiy sikl

`main_loop` method-i ancha qisqa. U har bir iteratsiyada ikkita method-ni chaqiradi: `check_events` oldingi iteratsiyadan beri to'plangan event-larni (hodisa) ko'rib chiqadi, `draw_window` method-i esa oyna mazmunini yangilaydi.

```python
    def main_loop(self):
        while True:
            self.check_events()
            self.draw_window()

    def check_events(self):
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                exit()

    def draw_window(self):
        self.window.fill((0, 0, 0))

        for y in range(self.height):
            for x in range(self.width):
                square = self.map[y][x]
                self.window.blit(self.images[square], (x * self.scale, y * self.scale))

        pygame.display.flip()
```

Bu bosqichda o'yin haqiqatda qayta ishlaydigan yagona event o'yin oynasini yopish, masalan, yopish tugmasi orqali. Shunda o'yin Python-ning `exit` function-ini (funksiya) chaqirib tugaydi.

`draw_window` method-i har safar chaqirilganda butun o'yin maydoni matritsasi aylanib chiqiladi va maydondagi har bir katakka mos rasm to'g'ri joyda chiziladi.

Eslatma: o'yinda x va y koordinatalari ikki xil usulda ishlatiladi. Ikki o'lchamli list-ning index-lari (indeks) bilan ishlaganda, avval y koordinatasini berish mantiqiy, chunki y qator raqamiga, x esa ustun raqamiga ishora qiladi. Boshqa tomondan, pygame method-laridan foydalanganda, odatda avval x beriladi, chunki grafika bilan ishlaganda, shuningdek matematik kontekstlarda ham ko'pincha shunday bo'ladi.
