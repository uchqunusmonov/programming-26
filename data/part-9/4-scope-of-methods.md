---
path: '/part-9/4-scope-of-methods'
title: "Metodlarning ko'rinish sohasi"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Python'da method (metod)ning ko'rinishini qanday cheklash mumkinligini bilib olasiz
- Private method-larni yoza olasiz

</text-box>

Class (sinf) ichida aniqlangan method-larni ham xuddi oldingi bo'limda attribute (atribut)-larni yashirgandek yashirish mumkin. Agar method ikkita pastki chiziq `__` bilan boshlansa, mijoz (client) unga to'g'ridan-to'g'ri murojaat qila olmaydi.

Demak, texnika method-lar va attribute-lar uchun bir xil, lekin qo'llanish holatlari odatda biroz farq qiladi. Private attribute-lar ko'pincha ularga kirishni nazorat qilish uchun getter va setter method-lar bilan birga keladi. Private method-lar esa, aksincha, odatda faqat ichki foydalanish uchun mo'ljallangan bo'ladi, ya'ni mijozga bilish shart bo'lmagan jarayonlar uchun yordamchi method-lar vazifasini bajaradi.

Private method-dan class ichida boshqa istalgan method kabi foydalanish mumkin, albatta `self` prefiksini unutmasdan. Quyida elektron pochta xatlarini oluvchini ifodalovchi oddiy class keltirilgan. Unda elektron pochta manzili to'g'ri formatda ekanligini tekshiradigan private yordamchi method mavjud:

```python
class Recipient:
    def __init__(self, name: str, email: str):
        self.__name = name
        if self.__check_email(email):
            self.__email = email
        else:
            raise ValueError("The email address is not valid")

    def __check_email(self, email: str):
        # A simple check: the address must be over 5 characters long 
        # and contain a dot and an @ character
        return len(email) > 5 and "." in email and "@" in email
```

Private method-ni to'g'ridan-to'g'ri chaqirishga urinish xatoga olib keladi:

```python
peter = Recipient("Peter Emailer", "peter@example.com")
peter.__check_email("someone@example.com")
```

<sample-output>

AttributeError: 'Recipient' object has no attribute '__check_email'

</sample-output>

Class ichida bu method-ga odatdagidek murojaat qilish mumkin va undan manzilning yangi qiymatini o'rnatishda ham foydalanish mantiqan to'g'ri. Keling, elektron pochta manzili uchun getter va setter method-larni qo'shamiz:

```python
class Recipient:
    def __init__(self, name: str, email: str):
        self.__name = name
        if self.__check_email(email):
            self.__email = email
        else:
            raise ValueError("The email address is not valid")

    def __check_email(self, email: str):
        # A simple check: the address must be over 5 characters long 
        # and contain a dot and an @ character
        return len(email) > 5 and "." in email and "@" in email

    @property
    def email(self):
        return self.__email

    @email.setter
    def email(self, email: str):
        if self.__check_email(email):
            self.__email = email
        else:
            raise ValueError("The email address is not valid")
```

<text-box variant="info" name="Python'da scope va namespace">

Biz _scope_ (ko'rinish sohasi) atamasi bilan ushbu materialning [6-qismida](/part-6/4-scope-of-variables) allaqachon tanishgan edik va uni dasturning (o'zgaruvchi) nomi ko'rinadigan qismlari deb ta'riflagan edik. Bu atamaga boshqa tomondan qaraydigan bo'lsak, u dastur kodining muayyan nuqtasidan nimalar ko'rinishini ham bildiradi. Unga bog'liq yana bir atama _namespace_ (nomlar maydoni) bo'lib, u class yoki function (funksiya) ta'rifi kabi aniq belgilangan Python birligi ichida mavjud bo'lgan nomlarni anglatadi.

Method ichidagi scope class ichidagi scope-dan farq qiladi, u o'z navbatida class-ning nusxasini yaratuvchi mijoz kodidagi scope-dan ham farq qiladi. Method o'zining lokal variable-lariga, shuningdek o'zi tegishli bo'lgan class-ning attribute-lari va boshqa method-lariga, hatto ular private bo'lsa ham, murojaat qila oladi. Class ham o'zining shu a'zolariga murojaat qila oladi, lekin method-lari ichidagi lokal variable-larga to'g'ridan-to'g'ri murojaat qila olmaydi. Mijoz kodi esa faqat class-da aniqlangan public method-lar va attribute-larga, shuningdek o'zi mavjud bo'lgan muhitdagi ba'zi boshqa nomlarga murojaat qila oladi.

Class-ning o'z tarkibidagi hamma narsaga murojaat qila olmasligi g'ayritabiiy tuyulishi mumkin, ammo bu yaxlitlikni ta'minlash uchun zarur. Masalan, agar bir class ichidagi turli method-lar o'xshash vazifalarni bajarsa, ularda bir xil lokal variable nomidan foydalanish mantiqan to'g'ri bo'lishi mumkin. Agar class method-lar ichidagi barcha lokal variable-larga to'g'ridan-to'g'ri murojaat qila olganda, ularni turlicha nomlashga to'g'ri kelardi, aks holda qaysi joyda variable-ning qaysi versiyasi nazarda tutilayotgani noaniq bo'lardi. `self` bilan e'lon qilingan attribute-lar misolida biz yordamchi variable-lar method tashqarisida ko'rinmasligi kerakligini ko'rdik, shuning uchun variable-larni attribute yoki global variable sifatida qo'shish to'g'ri yechim emas. Dasturning turli qismlaridagi nomlarni bir-biridan ajratib turishning yo'li bo'lishi kerak, namespace-lar aynan shu uchun mavjud.

Namespace g'oyasi bir xil nom turli funksiyalar, class-lar yoki modul-larda bir vaqtning o'zida qanday qilib tinch-totuv yashashini tushunishga yordam beradi. Agar nom ma'lum bir namespace-ga, masalan method ta'rifiga tegishli bo'lsa, unga uning tashqarisidan to'g'ridan-to'g'ri murojaat qilib bo'lmaydi, shuning uchun boshqa namespace o'sha nomdan foydalana olmasligi uchun hech qanday sabab yo'q. Namespace va scope-larni puxta o'zlashtirish malakali dasturchi bo'lishning muhim sharti va bu kursda siz buni ko'p mashq qilasiz.

</text-box>

## Menga private method kerakmi?

Quyidagi misolda `DeckOfCards` class-i 52 ta kartadan iborat dastaning modeli hisoblanadi. Unda aralashtirilgan yangi karta dastasini yaratuvchi `__reset_deck` yordamchi method-i bor. Private method hozircha faqat constructor method-ida chaqiriladi, shuning uchun uning amalga oshirilishini to'g'ridan-to'g'ri constructor-ga joylash ham mumkin edi. Biroq alohida method ishlatish kodni o'qishni osonlashtiradi va kerak bo'lsa, bu funksionallikdan keyinroq boshqa method-larda foydalanish imkonini ham beradi.

```python
from random import shuffle

class DeckOfCards:
    def __init__(self):
        self.__reset_deck()

    def __reset_deck(self):
        self.__deck = []
        # Add all 52 cards to the deck
        suits = ["spades", "hearts", "clubs", "diamonds"]
        for suit in suits:
            for number in range(1, 14):
                self.__deck.append((suit, number))
        # Shuffle the deck
        shuffle(self.__deck)

    def deal(self, number_of_cards: int):
        hand = []
        # Move the top cards in the deck to the hand
        for i in range(number_of_cards):
            hand.append(self.__deck.pop())
        return hand
```

Keling, class-ni sinab ko'ramiz:

```python
deck = DeckOfCards()
hand1 = deck.deal(5)
print(hand1)
hand2 = deck.deal(5)
print(hand2)
```

Qo'llar tasodifiy hosil qilinganligi sababli, quyida faqat nima chop etilishi mumkinligiga misol keltirilgan:

<sample-output>

[('spades', 7), ('spades', 11), ('hearts', 7), ('diamonds', 3), ('spades', 4)]
[('clubs', 8), ('spades', 12), ('diamonds', 13), ('clubs', 11), ('spades', 10)]

</sample-output>

Private method-lar odatda private attribute-larga qaraganda kamroq uchraydi. Qoida sifatida, mijozga method-ga to'g'ridan-to'g'ri murojaat qilish kerak bo'lmasa, uni yashirish lozim. Bu ayniqsa mijoz method-ni chaqirib, object yaxlitligiga salbiy ta'sir ko'rsatishi mumkin bo'lgan hollarda muhim.

<programming-exercise name='Xizmat haqi' tmcname='part09-12_service_charge'>

Iltimos, bank hisobini ifodalovchi `BankAccount` nomli class yarating. Class quyidagilarni o'z ichiga olishi kerak:

* argument sifatida egasining ismi (str), hisob raqami (str) va balansni (float) qabul qiluvchi constructor
* hisobga pul qo'yish uchun `deposit(amount: float)` method-i
* hisobdan pul yechish uchun `withdraw(amount: float)` method-i
* hisob balansini qaytaruvchi `balance` getter method-i

Class shuningdek quyidagi private method-ni ham o'z ichiga olishi kerak:

* `__service_charge()`, hisobdagi balansni bir foizga kamaytiradi. `deposit` yoki `withdraw` method-laridan biri chaqirilganda, bu method ham chaqirilishi kerak. Xizmat haqi faqat asosiy amal tugagandan keyin (ya'ni ko'rsatilgan summa balansga qo'shilgandan yoki undan ayirilgandan keyin) hisoblanadi va ayiriladi.

Class ta'rifidagi barcha data attribute-lar private bo'lishi kerak.

Class-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
account = BankAccount("Randy Riches", "12345-6789", 1000)
account.withdraw(100)
print(account.balance)
account.deposit(100)
print(account.balance)

```

<sample-output>

891.0
981.09

</sample-output>


</programming-exercise>
