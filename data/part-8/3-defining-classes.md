---
path: '/part-8/3-defining-classes'
title: "Sinflarni aniqlash"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz o'z class (sinf)laringizni aniqlashni bilib olasiz
- Siz o'zingiz aniqlagan sinflar asosida obyektlar yarata olasiz
- Siz constructor (konstruktor) yozishni bilib olasiz
- Siz `self` parametr nomi bilan tanish bo'lasiz
- Siz atribut (attribute)lar nima ekanini va ulardan qanday foydalanilishini bilib olasiz

</text-box>

Sinf `class` kalit so'zi bilan aniqlanadi. Sintaksis quyidagicha:

```python
class NameOfClass:
    # class defition goes here
```

Sinflar odatda _PascalCase_ uslubida, ya'ni _UpperCamelCase_ nomi bilan ham tanilgan uslubda nomlanadi. Bu sinf nomidagi barcha so'zlar bo'shliqsiz birga yoziladi va har bir so'z bosh harf bilan boshlanadi degani. Quyidagi sinf nomlari ushbu qoidaga amal qiladi:

* `Weekday`
* `BankAccount`
* `LibraryDatabase`
* `PythonCourseGrades`

Bitta sinf ta'rifi bitta butunlikni ifodalashi kerak, uning mazmuni qandaydir tarzda atomik tarzda bog'langan bo'lishi lozim. Murakkabroq dasturlarda sinflar boshqa sinflarning a'zolarini o'z ichiga olishi mumkin. Masalan, `Course` sinfi `Lecture`, `ExerciseSession` va hokazo sinflarning obyektlarini o'z ichiga olishi mumkin.

Keling, sinf ta'rifining skeletini ko'raylik. Hozircha funksionallik yetishmaydi.

```python
class BankAccount:
    pass
```

Yuqoridagi kod bo'lagi Python'ga bu yerda `BankAccount` nomli sinf aniqlanayotganini bildiradi. Sinf hozircha hech qanday funksionallikni o'z ichiga olmaydi, ammo shunga qaramay sinf asosida obyekt yaratishimiz mumkin.

Keling, `BankAccount` obyektiga ikkita o'zgaruvchi qo'shiladigan dasturni ko'raylik: `balance` va `owner`. Obyektga biriktirilgan har qanday o'zgaruvchilar uning _atributlari_ (attributes) yoki aniqroq aytganda, _ma'lumot atributlari_ (data attributes), ba'zan esa _nusxa o'zgaruvchilari_ (instance variables) deb ataladi. 

Obyektga biriktirilgan atributlarga obyekt orqali murojaat qilish mumkin:

```python
class BankAccount:
    pass

peters_account = BankAccount()
peters_account.owner = "Peter Python"
peters_account.balance = 5.0

print(peters_account.owner)
print(peters_account.balance)
```

<sample-output>

Peter Python
5.0

</sample-output>

Ma'lumot atributlariga faqat ular biriktirilgan obyekt orqali murojaat qilish mumkin. `BankAccount` sinfi asosida yaratilgan har bir `BankAccount` obyekti ma'lumot atributlariga biriktirilgan o'z qiymatlariga ega. Bu qiymatlarga tegishli obyektga murojaat qilish orqali erishish mumkin:

```python
account = BankAccount()
account.balance = 155.50

print(account.balance) # This refers to the data attribute balance attached to the account
print(balance) # THIS CAUSES AN ERROR, as there is no such independent variable available, and the object reference is missing
```

## Konstruktor qo'shish

Yuqoridagi misolda biz sinfning yangi instance (nusxa)sini sinfning konstruktor metodini `NameOfClass()` tarzida chaqirish orqali yaratish mumkinligini ko'rdik. Yuqorida biz ma'lumot atributlarini obyektga alohida biriktirdik, ammo atributlarning bu boshlang'ich qiymatlarini obyekt yaratilayotganda to'g'ridan-to'g'ri berish ko'pincha qulayroq. Yuqoridagi misolda avval bizda bu atributlarsiz `BankAccount` obyekti bor edi va atributlar faqat ular aniq e'lon qilingandan keyingina mavjud bo'ldi.

Atributlarni konstruktordan tashqarida e'lon qilish bir sinfning turli nusxalari turli atributlarga ega bo'lishi mumkin bo'lgan holatga olib keladi. Quyidagi kod xato beradi, chunki endi bizda boshqa `BankAccount` obyekti, `paulas_account`, bor va u bir xil atributlarni o'z ichiga olmaydi:

```python
class BankAccount:
    pass

peters_account = BankAccount()
peters_account.owner = "Peter"
peters_account.balance = 1400

paulas_account = BankAccount()
paulas_account.owner = "Paula"

print(peters_account.balance)
print(paulas_account.balance) # THIS CAUSES AN ERROR
```

Shunday qilib, sinfning har bir nusxasi yaratilgandan keyin atributlarni e'lon qilish o'rniga, odatda sinf konstruktori chaqirilganda atributlarning qiymatlarini initsializatsiya qilish yaxshiroq g'oyadir. `BankAccount` sinfi ta'rifi hozircha faqat skelet bo'lgani uchun, konstruktor metodi Python interpretatori tomonidan bevosita nazarda tutiladi, ammo o'z konstruktor metodlaringizni aniqlash mumkin va biz hozir aynan shuni qilamiz.

Konstruktor metodi `__init__` maxsus nomli metod e'loni bo'lib, odatda sinf ta'rifining eng boshiga kiritiladi.

Keling, konstruktor metodi qo'shilgan `BankAccount` sinfini ko'raylik:

```python
class BankAccount:

    # The constructor
    def __init__(self, balance: float, owner: str):
        self.balance = balance
        self.owner = owner
```

Konstruktor metodining nomi har doim `__init__` bo'ladi. `init` so'zining _ikkala tomonidagi ikkitadan pastki chiziq_ ga e'tibor bering.

Konstruktor ta'rifidagi birinchi parameter (parametr) har doim `self` deb nomlanadi. Bu obyektning o'ziga ishora qiladi va obyektga biriktirilgan har qanday atributlarni e'lon qilish uchun zarur. Quyidagi tayinlash

`self.balance = balance`

argument sifatida olingan balansni obyektning balance atributiga tayinlaydi. Konstruktorda aniqlangan parametrlar va ma'lumot atributlari uchun bir xil o'zgaruvchi nomlaridan foydalanish keng tarqalgan qoida, ammo yuqoridagi `self.balance` va `balance` o'zgaruvchi nomlari _ikki xil o'zgaruvchiga_ ishora qiladi:

* `self.balance` o'zgaruvchisi obyektning atributidir. Har bir `BankAccount` obyekti o'z balansiga ega.

* `balance` o'zgaruvchisi `__init__` konstruktor metodidagi parametrdir. Uning qiymati konstruktor chaqirilganda (ya'ni sinfning yangi nusxasi yaratilganda) metodga argument sifatida berilgan qiymatga o'rnatiladi.

Endi konstruktor metodining parametrlarini aniqlaganimizdan so'ng, yangi obyekt yaratilayotganda ma'lumot atributlarining kerakli boshlang'ich qiymatlarini argument sifatida berishimiz mumkin:

```python
class BankAccount:

    # The constructor
    def __init__(self, balance: float, owner: str):
        self.balance = balance
        self.owner = owner

# As the method is called, no argument should be given for the self parameter
# Python assigns the value for self automatically
peters_account = BankAccount(100, "Peter Python")
paulas_account = BankAccount(20000, "Paula Pythons")

print(peters_account.balance)
print(paulas_account.balance)
```

<sample-output>

100
20000

</sample-output>

Endi `BankAccount` obyektlari bilan ishlash ancha osonroq, chunki qiymatlarni obyekt yaratilishida berish mumkin va hosil bo'lgan ikkita alohida nusxani ko'proq bashorat qilinadigan va bir xil tarzda qayta ishlash mumkin. Ma'lumot atributlarini konstruktorda e'lon qilish atributlar haqiqatan e'lon qilinishini va sinfdan foydalanayotgan dasturchi tomonidan kerakli boshlang'ich qiymatlar doim berilishini ham ta'minlaydi.

Ma'lumot atributlarining boshlang'ich qiymatlarini dasturda keyinroq o'zgartirish hamon mumkin:

```python
class BankAccount:

    # The constructor
    def __init__(self, balance: float, owner: str):
        self.balance = balance
        self.owner = owner

peters_account = BankAccount(100, "Peter Python")
print(peters_account.balance)

# Change the balance to 1500
peters_account.balance = 1500
print(peters_account.balance)

# Add 2000 to the balance
peters_account.balance += 2000
print(peters_account.balance)
```

<sample-output>

100
1500
3500

</sample-output>

Keling, sinflar va obyektlarga yana bir misolni ko'raylik. Lotereya raqamlarining bitta tortilishini modellashtiradigan sinf yozamiz:

```python
from datetime import date

class LotteryDraw:

    def __init__(self, round_week: int, round_date: date, numbers: list):
        self.round_week = round_week
        self.round_date = round_date
        self.numbers = numbers


# Create a new LotteryDraw object
round1 = LotteryDraw(1, date(2021, 1, 2), [1,4,8,12,13,14,33])

# Tulostetaan tiedot
print(round1.round_week)
print(round1.round_date)

for number in round1.numbers:
    print(number)
```

<sample-output>

1
2021-01-02
1
4
8
12
13
14
33

</sample-output>

Yuqorida ko'rganingizdek, atributlar istalgan turda bo'lishi mumkin. Bu yerda har bir LotteryDraw obyekti `list` va `date` turidagi atributlarga ega.

<programming-exercise name='Book' tmcname='part08-05_book'>

Iltimos, `name`, `author`, `genre` va `year` atributlariga ega `Book` nomli sinf hamda bu atributlarga boshlang'ich qiymatlarni tayinlaydigan konstruktor yozing.

Sinfingiz quyidagicha ishlashi kerak:

```python
python = Book("Fluent Python", "Luciano Ramalho", "programming", 2015)
everest = Book("High Adventure", "Edmund Hillary", "autobiography", 1956)

print(f"{python.author}: {python.name} ({python.year})")
print(f"The genre of the book {everest.name} is {everest.genre}")
```

<sample-output>

Luciano Ramalho: Fluent Python (2015)
The genre of the book High Adventure is autobiography

</sample-output>

</programming-exercise>

<programming-exercise name='Three classes' tmcname='part08-06_three_classes'>

Iltimos, quyida ko'rsatilgan uchta sinfni yozing. Har bir sinf ro'yxatda keltirilgan atributlarning aynan o'sha nomlari va turlariga ega bo'lishi kerak.

Shuningdek, har bir sinfga konstruktor kiriting. Konstruktor atributlarning boshlang'ich qiymatlarini argument sifatida, quyida keltirilgan tartibda qabul qilishi kerak.

1. Checklist sinfi
- header atributi (satr)
- entries atributi (ro'yxat)

2. Customer sinfi
- id atributi (satr)
- balance atributi (haqiqiy son)
- discount atributi (butun son)

3. Cable sinfi
- model atributi (satr)
- length atributi (haqiqiy son)
- max_speed atributi (butun son)
- bidirectional atributi (mantiqiy qiymat)

</programming-exercise>

## O'z sinflaringizdan hosil qilingan obyektlardan foydalanish

O'z sinf ta'riflaringizdan hosil qilingan obyektlar boshqa Python obyektlaridan farq qilmaydi. Ularni xuddi boshqa obyektlar kabi argument sifatida berish va qaytariladigan qiymat sifatida ishlatish mumkin. Masalan, bank hisoblari bilan ishlash uchun ba'zi yordamchi funksiyalar yozishimiz mumkin:

```python
# this function creates a new bank account object and returns it
def open_account(name: str):
    new_account =  BankAccount(0, name)
    return new_account

# this function adds the amount passed as an argument to the balance of the bank account also passed as an argument
def deposit_money_on_account(account: BankAccount, amount: int):
    account.balance += amount

peters_account = open_account("Peter Python")
print(peters_account.balance)

deposit_money_on_account(peters_account, 500)

print(peters_account.balance)
```

<sample-output>

0
500

</sample-output>

<programming-exercise name='Define class: Pet' tmcname='part08-07_pet'>

Iltimos, `Pet` sinfini aniqlang. Sinf `name`, `species` va `year_of_birth` atributlarining boshlang'ich qiymatlarini aynan shu tartibda argument sifatida qabul qiladigan konstruktorni o'z ichiga olishi kerak.

Shuningdek, _sinf ta'rifidan tashqarida_ `new_pet(name: str, species: str, year_of_birth: int)` nomli function yozing. Funksiya `Pet` sinfida aniqlangan `Pet` turidagi yangi obyektni yaratishi va qaytarishi kerak.

Funksiyadan foydalanishga misol:

```python
fluffy = new_pet("Fluffy", "dog", 2017)
print(fluffy.name)
print(fluffy.species)
print(fluffy.year_of_birth)
```

<sample-output>

Fluffy
dog
2017

</sample-output>

</programming-exercise>

<programming-exercise name='The older book' tmcname='part08-08_older_book'>

Iltimos, argument sifatida `Book` turidagi ikkita obyektni qabul qiladigan `older_book(book1: Book, book2: Book)` nomli function yozing. Funksiya qaysi biri eskiroq bo'lsa, o'sha haqidagi ma'lumotlar bilan xabar chiqarishi kerak. Agar ikkala kitob bir yilda yozilgan bo'lsa, boshqa xabar chiqarishi kerak. Quyidagi misollarga qarang.

```python
python = Book("Fluent Python", "Luciano Ramalho", "programming", 2015)
everest = Book("High Adventure", "Edmund Hillary", "autobiography", 1956)
norma = Book("Norma", "Sofi Oksanen", "crime", 2015)

older_book(python, everest)
older_book(python, norma)
```

<sample-output>

High Adventure is older, it was published in 1956
Fluent Python and Norma were published in 2015

</sample-output>

</programming-exercise>

<programming-exercise name='Books of a genre' tmcname='part08-09_books_of_genre'>

Iltimos, argument sifatida `Book` turidagi obyektlar ro'yxatini va janrni ifodalovchi satrni qabul qiladigan `books_of_genre(books: list, genre: str)` nomli function yozing.

Funksiya asl ro'yxatdan kerakli janrdagi kitoblarni o'z ichiga olgan _yangi_ ro'yxatni qaytarishi kerak. Quyidagi misollarga qarang.

```python
python = Book("Fluent Python", "Luciano Ramalho", "programming", 2015)
everest = Book("High Adventure", "Edmund Hillary", "autobiography", 1956)
norma = Book("Norma", "Sofi Oksanen", "crime", 2015)

books = [python, everest, norma, Book("The Snowman", "Jo Nesbø", "crime", 2007)]

print("Books in the crime genre:")
for book in books_of_genre(books, "crime"):
    print(f"{book.author}: {book.name}")
```

<sample-output>

Books in the crime genre:
Sofi Oksanen: Norma
Jo Nesbø: The Snowman

</sample-output>

</programming-exercise>
