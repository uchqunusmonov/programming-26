---
path: '/part-9/3-encapsulation'
title: 'Inkapsulyatsiya'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Encapsulation (inkapsulyatsiya) nimani anglatishini bilib olasiz
- Private attribute (atribut)-larni yarata olasiz
- Attribute-laringiz uchun getter va setter-larni yaratishni bilib olasiz

</text-box>

Object oriented programming (obyektga yo'naltirilgan dasturlash)da _mijoz_ (client) atamasi class (sinf) yoki class-ning instance (nusxa)-laridan foydalanadigan dasturni bildiradi. Class mijozga _xizmatlar_ ko'rsatadi, ular orqali mijoz class asosida yaratilgan object (obyekt)-larga murojaat qila oladi. Bunda maqsadlar quyidagilar:

1) class va/yoki object-lardan foydalanish mijoz nuqtai nazaridan imkon qadar sodda bo'lishi
2) har qanday object-ning _yaxlitligi_ (integrity) doimo saqlanishi

Object yaxlitligi object-ning _holati_ (state) doimo maqbul bo'lib qolishini anglatadi. Amalda bu object attribute-larining qiymatlari doimo maqbul bo'lishini bildiradi. Masalan, sanani ifodalovchi object-da oy qiymati hech qachon 13 bo'lmasligi kerak, talabani modellashtiruvchi object-da to'plangan o'quv kreditlari qiymati hech qachon manfiy son bo'lmasligi kerak va hokazo.

Keling, Student nomli class-ni ko'rib chiqamiz:

```python
class Student:
    def __init__(self, name: str, student_number: str):
        self.name = name
        self.student_number = student_number
        self.study_credits = 0

    def add_credits(self, study_credits):
        if study_credits > 0:
            self.study_credits += study_credits
```

`Student` object-i o'z mijozlariga `add_credits` method (metod)-ini taqdim etadi, u mijozga talabaning umumiy kreditiga ma'lum miqdordagi kreditni qo'shish imkonini beradi. Method argument sifatida uzatilgan qiymat noldan katta ekanligini tekshiradi. Quyidagi kod o'quv kreditlarini uch marta qo'shadi:

```python
sally = Student("Sally Student", "12345")
sally.add_credits(5)
sally.add_credits(5)
sally.add_credits(10)
print("Study credits:", sally.study_credits)
```

<sample-output>

Study credits: 20

</sample-output>

Method ta'rifiga qaramay, `study_credits` attribute-iga baribir to'g'ridan-to'g'ri murojaat qilish mumkin. Bu object yaxlitligi yo'qoladigan noto'g'ri holatga olib kelishi mumkin:

```python
sally = Student("Sally Student", "12345")
sally.study_credits = -100
print("Study credits:", sally.study_credits)
```

<sample-output>

Study credits: -100

</sample-output>

## Inkapsulyatsiya {#encapsulation}

Object oriented programming tillarining keng tarqalgan xususiyati shundaki, class-lar odatda o'z attribute-larini har qanday potentsial mijozlardan yashira oladi. Yashirilgan attribute-lar odatda _private_ deb ataladi. Python'da bu maxfiylik attribute nomining boshiga ikkita pastki chiziq `__` qo'shish orqali erishiladi:

```python
class CreditCard:
    # the attribute number is private, while the attribute name is accessible
    def __init__(self, number: str, name: str):
        self.__number = number
        self.name = name
```

Private attribute mijozga to'g'ridan-to'g'ri ko'rinmaydi. Unga murojaat qilishga urinish xatoga olib keladi. Yuqoridagi misolda `name` attribute-iga osongina murojaat qilish va uni o'zgartirish mumkin:

```python
card = CreditCard("123456","Randy Riches")
print(card.name)
card.name = "Charlie Churchmouse"
print(card.name)
```

<sample-output>

Randy Riches
Charlie Churchmouse

</sample-output>

Karta raqamini chop etishga urinish esa xatoga olib keladi:

```python
card = CreditCard("123456","Randy Riches")
print(card.__number)
```

<sample-output>

AttributeError: 'CreditCard' object has no attribute '__number'

</sample-output>

Attribute-larni mijozlardan yashirish _encapsulation_ deb ataladi. Nomidan ko'rinib turibdiki, attribute "kapsula ichiga yopiladi". Shunda mijozga object-da saqlangan ma'lumotlarga murojaat qilish va ularni qayta ishlash uchun mos interfeys taqdim etiladi.

Keling, yana bitta inkapsulyatsiya qilingan attribute qo'shamiz: kredit kartadagi balans. Bu safar mijozga balansga murojaat qilish va uni o'zgartirish imkonini beruvchi ochiq (public) method-larni ham qo'shamiz:

```python
class CreditCard:
    def __init__(self, number: str, name: str, balance: float):
        self.__number = number
        self.name = name
        self.__balance = balance

    def deposit_money(self, amount: float):
        if amount > 0:
            self.__balance += amount

    def withdraw_money(self, amount: float):
        if amount > 0 and amount <= self.__balance:
            self.__balance -= amount

    def retrieve_balance(self):
        return self.__balance
```

```python
card = CreditCard("123456", "Randy Riches", 5000)
print(card.retrieve_balance())
card.deposit_money(100)
print(card.retrieve_balance())
card.withdraw_money(500)
print(card.retrieve_balance())
# The following will not work because the balance is not sufficient
card.withdraw_money(10000)
print(card.retrieve_balance())
```

<sample-output>

5000
5100
4600
4600

</sample-output>

Balansni to'g'ridan-to'g'ri o'zgartirib bo'lmaydi, chunki attribute private, lekin qiymatni o'zgartirish uchun `deposit_money` va `withdraw_money` method-larini qo'shdik. `retrieve_balance` method-i balansda saqlangan qiymatni qaytaradi. Method-lar object yaxlitligini saqlash uchun ba'zi oddiy tekshiruvlarni o'z ichiga oladi: masalan, kartadan balansdan ortiq pul yechib bo'lmaydi.

<programming-exercise name='Avtomobil' tmcname='part09-09_car'>

Iltimos, ikkita private, _inkapsulyatsiya qilingan_ variable (o'zgaruvchi)ga ega `Car` nomli class yarating: bakdagi benzin miqdori (0 dan 60 litrgacha) va odometr ko'rsatkichi (kilometrlarda). Avtomobil har bir kilometrga bir litr benzin sarflaydi.

Class shuningdek quyidagi method-larni ham o'z ichiga olishi kerak:

- `fill_up()` bakni to'ldiradi
- `drive(km:int)` avtomobilni ko'rsatilgan masofaga yoki bakdagi benzin yetgancha haydaydi
- `__str__` avtomobilning string (satr) ko'rinishini quyidagi misollarga muvofiq qaytaradi

Class qanday ishlatilishiga misol:

```python
car = Car()
print(car)
car.fill_up()
print(car)
car.drive(20)
print(car)
car.drive(50)
print(car)
car.drive(10)
print(car)
car.fill_up()
car.fill_up()
print(car)
```

<sample-output>

Car: odometer reading 0 km, petrol remaining 0 litres
Car: odometer reading 0 km, petrol remaining 60 litres
Car: odometer reading 20 km, petrol remaining 40 litres
Car: odometer reading 60 km, petrol remaining 0 litres
Car: odometer reading 60 km, petrol remaining 0 litres
Car: odometer reading 60 km, petrol remaining 60 litres

</sample-output>

**Eslatma:** sizdan qolgan benzin miqdori va odometr ko'rsatkichini inkapsulyatsiya qilish talab etiladi. Ularga class-ning o'z method-laridan tashqaridan to'g'ridan-to'g'ri murojaat qilish imkoni bo'lmasligi kerak.

</programming-exercise>

## Private attribute-lar, Python va object oriented programming haqida qisqa eslatma

Agar internetda manbalarni qidirsangiz, attribute-larni yashirish uchun pastki chiziq `__` belgisini aylanib o'tish yo'llariga duch kelishingiz mumkin. Hech bir Python attribute-i haqiqiy ma'noda private emas va bu Python yaratuvchilari tomonidan ataylab shunday qilingan. Boshqa tomondan, Python dasturchisidan odatda class-larda belgilangan ko'rinish qoidalariga rioya qilishi kutiladi, ularni aylanib o'tish esa alohida harakat talab qiladi. Java kabi boshqa object oriented programming tillarida private variable-lar ko'pincha haqiqatan yashirilgan bo'ladi va Python'dagi private variable-larni ham shunday deb tasavvur qilganingiz ma'qul.

## Getter va setter-lar {#getters-and-setters}

Object oriented programming'da attribute-larga murojaat qilish va ularni o'zgartirishga bag'ishlangan method-lar odatda _getter_ va _setter_ deb ataladi. Barcha Python dasturchilari "getter" va "setter" atamalarini ishlatavermaydi, lekin quyida bayon etilgan _property_ (xususiyat) tushunchasi juda o'xshash, shuning uchun biz bu yerda umume'tirof etilgan object oriented programming terminologiyasidan foydalanamiz.

Demak, yuqorida biz private attribute-larga murojaat qilish uchun ba'zi public method-lar yaratdik, lekin attribute-larga murojaat qilishning yanada sodda, "pythonic" usuli ham bor. Keling, bitta private `money` attribute-iga ega `Wallet` nomli oddiy class-ni ko'rib chiqamiz:

```python
class Wallet:
    def __init__(self):
        self.__money = 0
```

Private attribute-ga murojaat qilish uchun `@property` decorator (dekorator) yordamida getter va setter method-larni qo'shishimiz mumkin:

```python
class Wallet:
    def __init__(self):
        self.__money = 0

    # A getter method
    @property
    def money(self):
        return self.__money

    # A setter method
    @money.setter
    def money(self, money):
        if money >= 0:
            self.__money = money
```

Avval hamyonda hozir mavjud pul miqdorini qaytaruvchi getter method-ni aniqlaymiz. Keyin yangi qiymat manfiy emasligini ta'minlagan holda money attribute-ining yangi qiymatini o'rnatuvchi setter method-ni aniqlaymiz.

Yangi method-lardan quyidagicha foydalanish mumkin:

```python
wallet = Wallet()
print(wallet.money)

wallet.money = 50
print(wallet.money)

wallet.money = -30
print(wallet.money)
```

<sample-output>

0
50
50

</sample-output>

Mijoz nuqtai nazaridan bu yangi method-lardan foydalanish attribute-ga to'g'ridan-to'g'ri murojaat qilishdan farq qilmaydi. Qavslar shart emas, aksincha, xuddi variable-ga qiymat berayotgandek `wallet.money = 50` deb yozish to'liq maqbul. Darhaqiqat, maqsad attribute-ning ichki amalga oshirilishini yashirish (ya'ni inkapsulyatsiya qilish) va object-da saqlangan ma'lumotlarga murojaat qilish va ularni o'zgartirishning oson usulini taklif qilish edi.

Oldingi misolda kichik muammo bor: mijozga money attribute-iga manfiy qiymat o'rnatish muvaffaqiyatsiz bo'lgani haqida xabar berilmaydi. Berilgan qiymat aniq noto'g'ri bo'lsa, odatda exception (istisno) ko'tarib, mijozga shu haqda bildirish yaxshi g'oya. Bu holda exception turi berilgan qiymat maqbul emasligini bildirish uchun ehtimol `ValueError` bo'lishi kerak.

Mana class-ning yaxshilangan versiyasi va uni sinash uchun ba'zi kod:

```python
class Wallet:
    def __init__(self):
        self.__money = 0

    # A getter method
    @property
    def money(self):
        return self.__money

    # A setter method
    @money.setter
    def money(self, money):
        if money >= 0:
            self.__money = money
        else:
            raise ValueError("The amount must not be below zero")
```

```python
wallet.money = -30
print(wallet.money)
```

<sample-output>

ValueError: The amount must not be below zero

</sample-output>

**Eslatma:** getter method, ya'ni `@property` decorator, setter method-dan oldin kiritilishi kerak, aks holda class bajarilganda xato yuzaga keladi. Buning sababi `@property` decorator mijozga taqdim etiladigan "attribute" nomini belgilaydi. `.setter` bilan qo'shilgan setter method esa unga shunchaki yangi funksionallik qo'shadi.

<programming-exercise name='Yozuv' tmcname='part09-10_recording'>

Iltimos, bitta yozuvni modellashtiruvchi `Recording` nomli class yarating. Class-da bitta private variable bo'lishi kerak: integer (butun son) turidagi `__length`.

Iltimos, quyidagilarni amalga oshiring:

* uzunlikni argument sifatida qabul qiluvchi constructor (konstruktor)
* yozuv uzunligini qaytaruvchi `length` getter method-i
* yozuv uzunligini o'rnatuvchi setter method

Class-dan quyidagicha foydalanish mumkin bo'lishi kerak:

```python
the_wall = Recording(43)
print(the_wall.length)
the_wall.length = 44
print(the_wall.length)
```

<sample-output>

43
44

</sample-output>


Agar constructor yoki setter method uchun argument noldan kichik bo'lsa, bu `ValueError` ko'tarishi kerak.

Agar exception-larni ko'tarish bo'yicha eslatma kerak bo'lsa, kurs materialining [6-qismiga](/part-6/3-errors#raising-exceptions) qarang.

</programming-exercise>

Quyidagi misolda ikkita private attribute-ga ega class va ikkalasi uchun getter va setter-lar keltirilgan. Iltimos, dasturni argument sifatida turli qiymatlar berib sinab ko'ring:

```python
class Player:
    def __init__(self, name: str, player_number: int):
        self.__name = name
        self.__player_number = player_number

    @property
    def name(self):
        return self.__name

    @name.setter
    def name(self, name: str):
        if name != "":
            self.__name = name
        else:
            raise ValueError("The name may not be an empty string")

    @property
    def player_number(self):
        return self.__player_number

    @player_number.setter
    def player_number(self, player_number: int):
        if player_number > 0:
            self.__player_number = player_number
        else:
            raise ValueError("The player number must be a positive integer")
```

```python
player = Player("Betty Ballmer", 10)
print(player.name)
print(player.player_number)

player.name = "Buster Ballmer"
player.player_number = 11
print(player.name)
print(player.player_number)
```

<sample-output>

Betty Ballmer
10
Buster Ballmer
11

</sample-output>

Ushbu bo'limni yakunlash uchun oddiy kundalikni modellashtiruvchi class-ni ko'rib chiqamiz. Barcha attribute-lar private, lekin ular turlicha interfeyslar orqali qayta ishlanadi: kundalik egasi uchun getter va setter method-lar bor, kundalik yozuvlari esa "an'anaviy" method-lar bilan qayta ishlanadi. Bu holda mijozga kundalikning ichki data structure (ma'lumotlar tuzilmasi)ga har qanday murojaatni taqiqlash mantiqan to'g'ri. Mijozga faqat public method-lar to'g'ridan-to'g'ri ko'rinadi.

Encapsulation shuningdek, public interfeys o'zgarishsiz qolsa, class-ning ichki amalga oshirilishini xohlagancha o'zgartirish imkonini beradi. Mijozga ichki data structure list-larga, dictionary (lug'at)-larga yoki mutlaqo boshqa narsaga asoslanganligini bilish yoki bu haqda qayg'urish shart emas.

```python
class Diary:
    def __init__(self, owner: str):
        self.__owner = owner
        self.__entries = []

    @property
    def owner(self):
        return self.__owner

    @owner.setter
    def owner(self, owner):
        if owner != "":
            self.__owner = owner
        else:
            raise ValueError("The owner may not be an empty string")

    def add_entry(self, entry: str):
        self.__entries.append(entry)

    def print_entries(self):
        print("A total of", len(self.__entries), "entries")
        for entry in self.__entries:
            print("- " + entry)
```

```python
diary = Diary("Peter")
diary.add_entry("Today I ate porridge")
diary.add_entry("Today I learned object oriented programming")
diary.add_entry("Today I went to bed early")
diary.print_entries()
```

<sample-output>

A total of 3 entries
- Today I ate porridge
- Today I learned object oriented programming
- Today I went to bed early

</sample-output>

<programming-exercise name='Ob-havo stansiyasi' tmcname='part09-11_weather_station'>

Iltimos, ob-havo haqidagi kuzatuvlarni saqlash uchun ishlatiladigan `WeatherStation` nomli class yarating. Class quyidagi public a'zolarga ega bo'lishi kerak:

* stansiya nomini argument sifatida qabul qiluvchi constructor
* kuzatuvni list-ning oxirgi elementi sifatida qo'shuvchi `add_observation(observation: str)` nomli method
* list-ga qo'shilgan eng oxirgi kuzatuvni qaytaruvchi `latest_observation()` nomli method. Agar hali kuzatuvlar bo'lmasa, method _bo'sh satr_ qaytarishi kerak.
* qo'shilgan kuzatuvlarning umumiy sonini qaytaruvchi `number_of_observations()` nomli method
* stansiya nomini va qo'shilgan kuzatuvlarning umumiy sonini quyidagi misolga muvofiq qaytaruvchi `__str__` method-i.

Barcha attribute-lar inkapsulyatsiya qilingan bo'lishi kerak, shuning uchun ularga to'g'ridan-to'g'ri murojaat qilib bo'lmaydi. Class-ni qanday amalga oshirishingiz o'zingizga bog'liq, faqat public interfeys yuqorida tasvirlanganidek bo'lsa bas.

Class qanday ishlatilishiga misol:

```python
station = WeatherStation("Houston")
station.add_observation("Rain 10mm")
station.add_observation("Sunny")
print(station.latest_observation())

station.add_observation("Thunderstorm")
print(station.latest_observation())

print(station.number_of_observations())
print(station)
```

<sample-output>

Sunny
Thunderstorm
3
Houston, 3 observations

</sample-output>

</programming-exercise>
