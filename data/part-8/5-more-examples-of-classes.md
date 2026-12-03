---
path: '/part-8/5-more-examples-of-classes'
title: 'Sinflarga ko''proq misollar'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz ko'proq imkoniyatli sinflar yarata olasiz
- Siz sinf ta'riflaringizga `__str__` metodini qo'shishni bilib olasiz

</text-box>


## 1-misol: Rectangle sinfi

Keling, ikki o'lchovli fazodagi to'rtburchakni modellashtiradigan sinfni ko'raylik:

```python
class Rectangle:
    def __init__(self, left_upper: tuple, right_lower: tuple):
        self.left_upper = left_upper
        self.right_lower = right_lower
        self.width = right_lower[0]-left_upper[0]
        self.height = right_lower[1]-left_upper[1]

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return self.width * 2 + self.height * 2

    def move(self, x_change: int, y_change: int):
        corner = self.left_upper
        self.left_upper = (corner[0]+x_change, corner[1]+y_change)
        corner = self.right_lower
        self.right_lower = (corner[0]+x_change, corner[1]+y_change)
```

Yangi `Rectangle` ikkita kortej argument bilan yaratiladi. Bu kortejlar yuqori chap burchak va pastki o'ng burchakning x va y koordinatalarini o'z ichiga oladi. Konstruktor shu qiymatlar asosida to'rtburchakning balandligi va kengligini hisoblaydi.

`area` va `perimeter` metodlari balandlik va kenglik asosida to'rtburchakning yuzi va perimetrini hisoblaydi. `move` metodi to'rtburchakni argument sifatida berilgan x va y qiymatlariga siljitadi.

To'rtburchak koordinatalar sistemasida ifodalanadi, bunda x koordinatalari chapdan o'ngga, y koordinatalari esa yuqoridan pastga o'sadi. Bu dasturlashda koordinatalar bilan ishlashning keng tarqalgan usuli, chunki kompyuter ekranining yuqori chap burchagini x va y nolga teng bo'lgan nuqta deb hisoblash ko'pincha osonroq va tabiiyroq.

Quyidagi dastur `Rectangle` sinfini sinaydi:

```python
rectangle = Rectangle((1, 1), (4, 3))
print(rectangle.left_upper)
print(rectangle.right_lower)
print(rectangle.width)
print(rectangle.height)
print(rectangle.perimeter())
print(rectangle.area())

rectangle.move(3, 3)
print(rectangle.left_upper)
print(rectangle.right_lower)
```

<sample-output>

(1, 1)
(4, 3)
3
2
10
6
(4, 4)
(7, 6)

</sample-output>

## Obyektni chop etish

O'zingiz aniqlagan sinfdan yaratilgan obyektingiz bo'lsa, `print` buyrug'ini shu obyekt bilan argument sifatida chaqirishning standart natijasi unchalik ma'lumotli emas:

```python
rectangle = Rectangle((1, 1), (4, 3))
print(rectangle)
```

Chiqish taxminan quyidagicha ko'rinishi kerak:

<sample-output>

<__main__.Rectangle object at 0x000002D7BF148A90>

</sample-output>

Tabiiyki, nima chop etilishi ustidan ko'proq nazorat istaymiz. Buni qilishning eng oson yo'li sinf ta'rifiga maxsus `__str__` metodini qo'shishdir. Uning vazifasi obyekt holatining lahzali tasvirini satr formatida qaytarishdir. Agar sinf ta'rifi `__str__` metodini o'z ichiga olsa, `print` buyrug'i bajarilganda metod qaytargan qiymat chop etiladi.

Keling, `Rectangle` sinfimizga `__str__` metodi ta'rifini qo'shaylik:

```python
class Rectangle:

    # ...the rest of the class goes here the same as above...

    # This method returns the state of the object in string format
    def __str__(self):
        return f"rectangle {self.left_upper} ... {self.right_lower}"
```

Endi `print` buyrug'i foydalanuvchi uchun qulayroq natija beradi:

```python
rectangle = Rectangle((1, 1), (4, 3))
print(rectangle)
```

<sample-output>

rectangle (1, 1) ... (4, 3)

</sample-output>

`__str__` metodi ko'pincha obyektning satr ko'rinishini `str` funksiyasi bilan shakllantirish uchun ishlatiladi, quyidagi dasturda ko'rinib turganidek:

```python
rectangle = Rectangle((1, 1), (4, 3))
str_rep = str(rectangle)
print(str_rep)
```

<sample-output>

rectangle (1, 1) ... (4, 3)

</sample-output>

Sinflar uchun aniqlanishi mumkin bo'lgan pastki chiziqli maxsus metodlar yana ko'p. `__str__` metodiga ancha o'xshashlaridan biri `__repr__` metodidir. Uning vazifasi obyekt holatining texnik tasvirini taqdim etishdir. Biz bu metodga keyinroq duch kelamiz.

<programming-exercise name='Stopwatch' tmcname='part08-13_stopwatch'>

Mashq shablonida `Stopwatch` sinfi uchun quyidagi skelet bor:

```python
class Stopwatch:
    def __init__(self):
        self.seconds = 0
        self.minutes = 0
```

Iltimos, sinf ta'rifini quyidagicha ishlaydigan qilib to'ldiring:

```python
watch = Stopwatch()
for i in range(3600):
    print(watch)
    watch.tick()
```

<sample-output>

00:00
00:01
00:02
... many more lines printed out
00:59
01:00
01:01
... many, many more lines printed out
59:58
59:59
00:00
00:01

</sample-output>

Demak, `tick` metodi sekundomerga bir soniya qo'shadi. Soniyalar va daqiqalar uchun maksimal qiymat 59. Sinf ta'rifingiz shuningdek sekundomer holatining satr ko'rinishini qaytaradigan `__str__` metodini ham o'z ichiga olishi kerak, yuqoridagi misolda ko'rsatilganidek.

**Maslahat:** `tick` metodini sinash osonroq bo'lishi uchun konstruktorda soniyalar va daqiqalarning boshlang'ich qiymatlarini vaqtincha 59 ga yaqinroq qiymatga o'rnatishingiz mumkin. Agar boshlang'ich qiymatlarni o'zgartirsangiz, topshirishdan oldin ularni qaytarib qo'yishni unutmang.

</programming-exercise>

<programming-exercise name='Clock' tmcname='part08-14_clock'>

Iltimos, `Stopwatch` sinfingiz imkoniyatlarini kengaytiradigan `Clock` nomli yangi sinf aniqlang. U quyidagicha ishlashi kerak:

```python
clock = Clock(23, 59, 55)
print(clock)
clock.tick()
print(clock)
clock.tick()
print(clock)
clock.tick()
print(clock)
clock.tick()
print(clock)
clock.tick()
print(clock)
clock.tick()
print(clock)

clock.set(12, 5)
print(clock)
```

<sample-output>
23:59:55
23:59:56
23:59:57
23:59:58
23:59:59
00:00:00
00:00:01
12:05:00
</sample-output>

Yuqorida ko'rganingizdek, konstruktor soatlar, daqiqalar va soniyalar uchun boshlang'ich qiymatlarni argument sifatida qabul qilishi va ularni mos ravishda o'rnatishi kerak. `tick` metodi soatga bir soniya qo'shadi. `set` metodi soatlar va daqiqalar uchun yangi qiymatlarni o'rnatadi va _soniyalarni nolga o'rnatadi_.

</programming-exercise>

<programming-exercise name='LunchCard' tmcname='part08-15_lunchcard'>

Helsinki universitetining talabalar oshxonasi Unicafe'da talabalar tushlik uchun maxsus debet karta bilan to'lashlari mumkin.

Ushbu mashqda siz oshxona debet kartasi taqdim etadigan funksiyalarni taqlid qilish maqsadida `LunchCard` nomli sinf yozasiz.

### Yangi sinf tuzilishi

Iltimos, `LunchCard` nomli yangi sinf yarating.

Avval sinf uchun konstruktorni yozing. U kartadagi boshlang'ich balansni argument sifatida qabul qilishi va uni atribut sifatida saqlashi kerak. Bu quyidagi skeletda sizga tayyor berilgan.

Keyin balansni o'z ichiga olgan satrni qaytaradigan `__str__` metodini yozing: "The balance is X euros". Mavjud balans bir o'nlik xona aniqligida chop etilishi kerak. Foydalanish uchun quyidagi misolga qarang.

Sinf uchun skelet amalga oshirish:

```python
class LunchCard:
    def __init__(self, balance: float):
        self.balance = balance

    def __str__(self):
        pass
```

Foydalanish misoli:

```python
card = LunchCard(50)
print(card)
```

Yuqoridagini bajarish quyidagi chiqishni berishi kerak:

<sample-output>

The balance is 50.0 euros

</sample-output>

### Tushlik uchun to'lash

Iltimos, LunchCard sinfingizda quyidagi metodlarni amalga oshiring:

- `eat_lunch` kartadagi balansdan 2.60 yevro ayiradi
- `eat_special` kartadagi balansdan 4.60 yevro ayiradi

Sinfingizni sinash uchun quyidagi asosiy funksiyadan foydalanishingiz mumkin:

```python
card = LunchCard(50)
print(card)

card.eat_lunch()
print(card)

card.eat_special()
card.eat_lunch()
print(card)
```

Bu quyidagi chiqishni berishi kerak:

<sample-output>

The balance is 50.0 euros
The balance is 47.4 euros
The balance is 40.2 euros

</sample-output>

Balans hech qachon noldan past sonlarga yetmasligiga ishonch hosil qiling:

```python
card = LunchCard(4)
print(card)

card.eat_lunch()
print(card)

card.eat_lunch()
print(card)
```

<sample-output>

The balance is 4.0 euros
The balance is 1.4 euros
The balance is 1.4 euros

</sample-output>

Agar kartada tushlik uchun to'lashga yetarli pul bo'lmasa, tushlik narxi balansdan ayirilmasligi kerak.

### Kartaga pul qo'yish

`LunchCard` sinfingizda `deposit_money` metodini amalga oshiring.

Metod kartadagi balansni argument sifatida berilgan miqdorga oshiradi.

```python
card = LunchCard(10)
print(card)
card.deposit_money(15)
print(card)
card.deposit_money(10)
print(card)
card.deposit_money(200)
print(card)
```

<sample-output>

The balance is 10.0 euros
The balance is 25.0 euros
The balance is 35.0 euros
The balance is 235.0 euros

</sample-output>

Metod noldan kichik argumentlarni `ValueError` turidagi [istisno chiqarish](/part-6/3-errors#raising-exceptions) orqali hisobga olishi kerak:

```python
card = LunchCard(10)
card.deposit_money(-10)
```

<sample-output>

File "testi.py", line 3, in lunchcard
ValueError: You cannot deposit an amount of money less than zero

</sample-output>

**Diqqat:** bu metod istisno _chiqarishi_ (raise) kerak. Istisnolarni chiqarish bo'yicha ko'rsatmalar uchun [6-qismga](/part-6/3-errors#raising-exceptions) qarang. Hech qanday sharoitda metodning o'zi biror narsa chop etmasligi kerak, yuqoridagi misol Python interpretatori istisnoga duch kelganda chiqargan natijadir.

### Bir nechta karta

Iltimos, quyidagi voqealar ketma-ketligini o'z ichiga olgan asosiy funksiya yozing:

- Piter uchun tushlik kartasini yarating. Kartadagi boshlang'ich balans 20 yevro.
- Greys uchun tushlik kartasini yarating. Kartadagi boshlang'ich balans 30 yevro.
- Piter maxsus taom yeydi
- Greys oddiy tushlik qiladi
- _Har bir kartadagi balansni chop eting (alohida qatorlarda, qator boshida egasining ismi bilan)_
- Piter 20 yevro qo'yadi
- Greys maxsus taom yeydi
- _Har bir kartadagi balansni chop eting (alohida qatorlarda, qator boshida egasining ismi bilan)_
- Piter oddiy tushlik qiladi
- Piter oddiy tushlik qiladi
- Greys 50 yevro qo'yadi
- _Har bir kartadagi balansni chop eting (alohida qatorlarda, qator boshida egasining ismi bilan)_

Asosiy dastur tanasi

```python
peters_card = LunchCard(20)
graces_card = LunchCard(30)
# the rest of your main function
```

Asosiy funksiyangiz aynan quyidagini chop etishi kerak:

<sample-output>

Peter: The balance is 15.4 euros
Grace: The balance is 27.4 euros
Peter: The balance is 35.4 euros
Grace: The balance is 22.8 euros
Peter: The balance is 30.2 euros
Grace: The balance is 72.8 euros

</sample-output>

</programming-exercise>

## 2-misol: Vazifalar ro'yxati

Quyidagi `TaskList` sinfi vazifalar ro'yxatini modellashtiradi:

```python
class TaskList:
    def __init__(self):
        self.tasks = []

    def add_task(self, name: str, priority: int):
        self.tasks.append((priority, name))

    def get_next(self):
        self.tasks.sort()
        # The list method pop removes and returns the last item in a list
        task = self.tasks.pop()
        # Return the name of the task (the second item in the tuple)
        return task[1]

    def number_of_tasks(self):
        return len(self.tasks)

    def clear_tasks(self):
        self.tasks = []
```

`add_task` metodi ro'yxatga yangi vazifa qo'shadi. Har bir vazifaga shuningdek vazifalarni saralash uchun ishlatiladigan ustuvorlik (priority) biriktirilgan. `get_next` metodi ro'yxatdagi eng yuqori ustuvorlikka ega vazifani olib tashlaydi va qaytaradi. Shuningdek, ro'yxatdagi vazifalar sonini qaytaradigan `number_of_tasks` metodi va nihoyat vazifalar ro'yxatini tozalaydigan `clear_tasks` metodi bor.

Obyekt ichida vazifalar ro'yxatda saqlanadi. Har bir vazifa vazifaning ustuvorligi va nomini o'z ichiga olgan kortejdir. Ustuvorlik qiymati birinchi saqlanadi, shunda ro'yxat saralanganda eng yuqori ustuvorlikka ega vazifa ro'yxatdagi oxirgi element bo'ladi. Shuning uchun eng yuqori ustuvorlikdagi elementni olish va olib tashlash uchun oddiygina `pop` metodidan foydalanishimiz mumkin.

Iltimos, vazifalar ro'yxati ishlayotgan quyidagi dasturga qarang:

```python
tasks = TaskList()
tasks.add_task("studying", 50)
tasks.add_task("exercise", 60)
tasks.add_task("cleaning", 10)
print(tasks.number_of_tasks())
print(tasks.get_next())
print(tasks.number_of_tasks())
tasks.add_task("date", 100)
print(tasks.number_of_tasks())
print(tasks.get_next())
print(tasks.get_next())
print(tasks.number_of_tasks())
tasks.clear_tasks()
print(tasks.number_of_tasks())
```

<sample-output>

3
exercise
2
3
date
studying
1
0

</sample-output>

<programming-exercise name='Series' tmcname='part08-16_series'>

### Series nomli sinf

Iltimos, quyidagi funksionallikka ega `Series` nomli sinf yozing:

```python
dexter = Series("Dexter", 8, ["Crime", "Drama", "Mystery", "Thriller"])
print(dexter)
```

<sample-output>

Dexter (8 seasons)
genres: Crime, Drama, Mystery, Thriller
no ratings

</sample-output>

Konstruktor serialning nomini, fasllar sonini va janrlar ro'yxatini argument sifatida qabul qilishi kerak.

**Maslahat:** satrlarni o'z ichiga olgan ro'yxatdan, yozuvlar orasida o'zingiz tanlagan ajratuvchi belgi bilan satr hosil qilish kerak bo'lganda, `join` metodidan quyidagicha foydalanishingiz mumkin:

```python
genre_list = ["Crime", "Drama", "Mystery", "Thriller"]
genre_string = ", ".join(genre_list)
print(genre_string)
```

<sample-output>

Crime, Drama, Mystery, Thriller

</sample-output>

### Baholar qo'shish

Iltimos, istalgan serial obyektiga 0 dan 5 gacha baho qo'shish imkonini beradigan `rate(rating: int)` metodini amalga oshiring. Shuningdek, `__str__` metodini ham, agar baholar mavjud bo'lsa, metod qo'shilgan baholar sonini va ularning bir o'nlik xonagacha yaxlitlangan o'rtachasini chop etadigan qilib o'zgartirishingiz kerak bo'ladi.

```python
dexter = Series("Dexter", 8, ["Crime", "Drama", "Mystery", "Thriller"])
dexter.rate(4)
dexter.rate(5)
dexter.rate(5)
dexter.rate(3)
dexter.rate(0)
print(dexter)
```

<sample-output>

Dexter (8 seasons)
genres: Crime, Drama, Mystery, Thriller
5 ratings, average 3.4 points

</sample-output>

### Seriallarni qidirish

Iltimos, seriallar ro'yxati bo'ylab qidirish imkonini beradigan ikkita funksiyani amalga oshiring: `minimum_grade(rating: float, series_list: list)` va `includes_genre(genre: str, series_list: list)`.

Yangi metodlardan foydalanishga misol:

```python
s1 = Series("Dexter", 8, ["Crime", "Drama", "Mystery", "Thriller"])
s1.rate(5)

s2 = Series("South Park", 24, ["Animation", "Comedy"])
s2.rate(3)

s3 = Series("Friends", 10, ["Romance", "Comedy"])
s3.rate(2)

series_list = [s1, s2, s3]

print("a minimum grade of 4.5:")
for series in minimum_grade(4.5, series_list):
    print(series.title)

print("genre Comedy:")
for series in includes_genre("Comedy", series_list):
    print(series.title)
```

<sample-output>

a minimum rating of 4.5:
Dexter
genre Comedy:
South Park
Friends

</sample-output>

Yuqoridagi kod va ushbu mashq uchun avtomatik testlar sinfingiz `title` atributini o'z ichiga oladi deb hisoblaydi. Agar serial nomiga murojaat qilish uchun boshqa atribut nomidan foydalangan bo'lsangiz, topshirishdan oldin uni o'zgartiring.

</programming-exercise>

Iltimos, ushbu haftaning materiallari bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="e56e0522-daf3-5ab3-922a-0b23870a6e97"></quiz>

