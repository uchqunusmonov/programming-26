---
path: '/part-14/3-finishing-the-game'
title: "O'yinni yakunlash"
hidden: false
---

O'yinimiz allaqachon ancha ishlaydigan holatda, shuning uchun unga yakuniy shtrixlarni qo'shish vaqti keldi. Biz bajarilgan yurishlarni ko'rsatuvchi hisoblagich, klaviatura orqali yangi o'yin boshlash va o'yinni yopish imkoniyati hamda o'yinchi o'yinni muvaffaqiyatli yechganda xabar qo'shamiz.

## Yurishlar hisoblagichi

O'yin oynasining pastki chetiga yaqin joylashgan yurishlar hisoblagichi o'yinchi hozirgacha bajargan yurishlar sonini ko'rsatadi. Undan eng kam yurishli yechimni topish uchun foydalanish mumkin.

Hisoblagich kodga ba'zi o'zgartirishlarni talab qiladi. Birinchi navbatda, constructor-ni (konstruktor) hisoblagich uchun yetarli joy bo'ladigan va matnni chizish uchun mos shrift qo'limizda bo'ladigan qilib o'zgartiramiz:

```python
    def __init__(self):
        ...
        self.window = pygame.display.set_mode((window_width, window_height + self.scale))

        self.game_font = pygame.font.SysFont("Arial", 24)
        ...
```

Yurishlar hisoblagichi o'yin boshida nolga o'rnatiladi. Har bir yurish uni bittaga oshiradi:

```python
    def new_game(self):
        ...
        self.moves = 0
```

```python
    def move(self, move_y, move_x):
        ...
        self.moves += 1

```

Oyna mazmuni har safar yangilanganda, ekranda ko'rsatilgan bajarilgan yurishlar soni ham yangilanishi kerak:

```python
    def draw_window(self):
        ...
        game_text = self.game_font.render("Moves: " + str(self.moves), True, (255, 0, 0))
        self.window.blit(game_text, (25, self.height * self.scale + 10))
        ...
```

## Yangi o'yin va o'yindan chiqish

Keyin F2 bilan yangi o'yin boshlash va Esc bilan o'yindan chiqish uchun klaviatura buyruqlarini qo'shamiz. Ikkalasini ham amalga oshirish ancha oson:

```python
    def check_events(self):
        ...
                if event.key == pygame.K_F2:
                    self.new_game()
                if event.key == pygame.K_ESCAPE:
                    exit()
        ...
```

O'yinchi ko'rishi uchun bu imkoniyatlar haqida ma'lumot ham qo'shishimiz kerak:

```python
    def draw_window(self):
        ...
        game_text = self.game_font.render("F2 = new game", True, (255, 0, 0))
        self.window.blit(game_text, (200, self.height * self.scale + 10))

        game_text = self.game_font.render("Esc = exit game", True, (255, 0, 0))
        self.window.blit(game_text, (400, self.height * self.scale + 10))
        ...
```

## O'yinni yechish

O'yinchi har bir quti nishon kataklaridan birida bo'lganda o'yinni yechgan bo'ladi. Buni tekshirishni quyidagi method (metod) bajaradi:

```python
    def game_solved(self):
        for y in range(self.height):
            for x in range(self.width):
                if self.map[y][x] in [2, 6]:
                    return False
        return True
```

Method o'yin maydonidagi barcha kataklarni ko'rib chiqadi. Agar kataklardan birortasi 2 (bo'sh nishon katagi) yoki 6 (nishon katagidagi robot) bo'lsa, o'yin hali yechilmagan, shuning uchun method `False` qaytaradi. Agar maydonda bunday katak bo'lmasa, barcha nishon kataklarini qutilar egallagan bo'lishi kerak, o'yin yechilgan va method `True` qaytaradi.

Agar o'yinchi o'yinni yechsa, `draw_window` method-i yordamida tegishli xabarni ko'rsatishimiz kerak:

```python
    def draw_window(self):
        ...
        if self.game_solved():
            game_text = self.game_font.render("Congratulations, you solved the game!", True, (255, 0, 0))
            game_text_x = self.scale * self.width / 2 - game_text.get_width() / 2
            game_text_y = self.scale * self.height / 2 - game_text.get_height() / 2
            pygame.draw.rect(self.window, (0, 0, 0), (game_text_x, game_text_y, game_text.get_width(), game_text.get_height()))
            self.window.blit(game_text, (game_text_x, game_text_y))
        ...
```

To'liqlik uchun `move` method-ini ham o'yinchi o'yinni yechgandan keyin endi harakatlana olmaydigan qilib o'zgartiramiz:

```python
    def move(self, move_y, move_x):
        if self.game_solved():
            return
        ...
```

Biroq o'yinchi o'yin maydonini va o'yinning yakuniy holatini ko'rishda davom etadi.

## Test qilish uchun maslahat

O'yinlarni ishlab chiqishda ko'pincha o'yinning keyingi bosqichidagi biror vaziyatda nima bo'lishini tekshirishni xohlab qolasiz. Masalan, bu o'yinda o'yin yechilgan payt shunday vaziyatlardan biri.

Bunday vaziyatning to'g'ri ishlashini test qilish qiyin bo'lishi mumkin, chunki o'yinning bu nuqtasiga yetish uchun odatda o'yinni yechishingiz kerak bo'ladi. Dasturchilar sifatida biz o'yinlarimizni test qilishni osonlashtirish uchun ba'zi vaqtinchalik yengillashtirishlarni qilishimiz mumkin. Masalan, o'yinni yechishni vaqtincha osonlashtirish uchun quyidagini qo'shishimiz mumkin:

```python
    def game_solved(self):
        return True
```

Endi method doim `True` qaytaradi, ya'ni o'yin boshidanoq "yechilgan". Bu oxirgi xabar yaxshi ko'rinishini va o'yinchi yechgandan keyin maydonda endi harakatlana olmasligini tekshirishni osonlashtiradi. Bu funksionallik puxta test qilinganidan so'ng, o'zgartirishlarni bekor qilishimiz mumkin.

## O'yiningiz GitHub-dami?

O'yin endi tayyor. Agar kod va rasmlar bilan o'ynab ko'rishning oson yo'lini xohlasangiz, manba kodini GitHub-dan olishingiz mumkin:

* [https://github.com/moocfi/sokoban](https://github.com/moocfi/sokoban)

GitHub ko'plab turdagi dasturlash loyihalari uchun mashhur joy. U o'zingizning barcha dasturlash loyihalaringizning manba kodi va boshqa materiallarini saqlash uchun ham ishlatilishi mumkin, va dasturingiz git versiyalarni boshqarish tizimi orqali yuritiladi hamda uni boshqalar bilan osongina ulashish mumkin. Agar mooc.fi-ning boshqa dasturlash kurslarida davom etsangiz, git va GitHub bilan juda yaxshi tanishib olasiz.

## Qancha yurish kerak?

Bu o'yindagi maydon ancha kichik, lekin o'yin unchalik oson emas. Birinchi vazifa o'yinni shunchaki yechish, keyingi bosqich esa buni imkon qadar kam yurish bilan bajarishga urinish. Yechimga eng qisqa yo'l qanchalik qisqa?

Eng qisqa mumkin bo'lgan yechimni izlash umuman oson vazifa emas, lekin buning uchun ham hisoblash yechimlari mavjud. Ular _Data Structures and Algorithms_ kursining mavzularidan biri.
