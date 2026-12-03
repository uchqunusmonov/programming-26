---
path: '/part-10/1-class-hierarchies'
title: "Class ierarxiyalari"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Dasturlash kontekstida inheritance (meros olish) nimani anglatishini bilib olasiz
- Boshqa class (sinf)-lardan meros oluvchi class-larni yoza olasiz
- Inheritance class-lardagi trait (xususiyat)-larga qanday ta'sir qilishini bilib olasiz

</text-box>

## Maxsus maqsadlar uchun maxsus class-lar

Ba'zan siz class-ni allaqachon aniqlagan bo'lasiz, lekin keyin class-ning barcha emas, ayrim instance (nusxa)-larida maxsus trait-lar kerakligini anglab qolasiz. Yoki aksincha, ba'zan faqat unchalik katta bo'lmagan farqlarga ega ikkita juda o'xshash class aniqlaganingizni payqaysiz. Dasturchilar sifatida biz aniqlik va o'qilishni saqlagan holda imkon qadar o'zimizni kam takrorlashga intilamiz. Xo'sh, mohiyatan o'xshash object (obyekt)-larning turlicha amalga oshirilishini qanday qilib joylashtirish mumkin?

Keling, ikkita class ta'rifini ko'rib chiqamiz: `Student` va `Teacher`. Misol qisqa bo'lishi uchun getter va setter method (metod)-lar hozircha tushirib qoldirilgan.

```python

class Student:

    def __init__(self, name: str, id: str, email: str, credits: str):
        self.name = name
        self.id = id
        self.email = email
        self.credits = credits

class Teacher:

    def __init__(self, name: str, email: str, room: str, teaching_years: int):
        self.name = name
        self.email = email
        self.room = room
        self.teaching_years = teaching_years

```

Hatto yuqoridagi kabi soddalashtirilgan misolda ham biz ancha takrorlanishga egamiz: ikkala class ham `name` va `email` attribute (atribut)-larini o'z ichiga oladi. Yagona attribute ta'rifiga ega bo'lish yaxshi g'oya bo'lardi, shunda ikkala attribute-ni tahrirlash uchun bitta function (funksiya) yetarli bo'lardi.

Masalan, maktabning elektron pochta manzili o'zgargan deb tasavvur qiling. Barcha manzillarni yangilash kerak bo'ladi. Biz mohiyatan bir xil function-ning ikkita alohida versiyasini yozishimiz _mumkin edi_:

```python

def update_email(o: Student):
    o.email = o.email.replace(".com", ".edu")

def update_email2(o: Teacher):
    o.email = o.email.replace(".com", ".edu")

```

Amalda bir xil narsani ikki marta yozish keraksiz takrorlanish, xatolar ehtimolini ikki baravar oshirishni aytmasa ham. Agar ikkala class-ning instance-lari bilan ishlash uchun bitta function-dan foydalana olsak, bu aniq yaxshilanish bo'lardi.

Ikkala class-da ham faqat o'ziga xos attribute-lar bor. _Barcha_ attribute-larni shunchaki bitta class-da birlashtirish class-ning _barcha_ instance-lari keraksiz attribute-larga ega bo'lishini anglatardi, faqat turli instance-lar uchun turlicha. Bu ham ideal vaziyat emasga o'xshaydi.

 ## Inheritance

Object oriented programming (obyektga yo'naltirilgan dasturlash) tillarida odatda _inheritance_ deb ataladigan texnika mavjud. Class boshqa class-ning trait-larini _meros qilib olishi_ mumkin. Bu meros qilib olingan trait-lardan tashqari, class o'ziga xos trait-larni ham o'z ichiga olishi mumkin.

Buni bilgan holda, `Teacher` va `Student` class-lari umumiy base class (asos sinf) yoki parent class (ota sinf) `Person`ga ega bo'lishi mantiqan to'g'ri:

 ```python

class Person:

    def __init__(self, name: str, email: str):
        self.name = name
        self.email = email

 ```

Yangi class qolgan ikkita class uchun umumiy bo'lgan trait-larni o'z ichiga oladi. Endi `Student` va `Teacher` bu trait-larni _meros qilib olishi_ va qo'shimcha ravishda o'zlariga xosini qo'shishi mumkin.

Inheritance sintaksisi shunchaki sarlavha qatorida qavs ichiga base class nomini qo'shishdan iborat:

 ```python
class Person:

    def __init__(self, name: str, email: str):
        self.name = name
        self.email = email

    def update_email_domain(self, new_domain: str):
        old_domain = self.email.split("@")[1]
        self.email = self.email.replace(old_domain, new_domain)


class Student(Person):

    def __init__(self, name: str, id: str, email: str, credits: str):
        self.name = name
        self.id = id
        self.email = email
        self.credits = credits


class Teacher(Person):

    def __init__(self, name: str, email: str, room: str, teaching_years: int):
        self.name = name
        self.email = email
        self.room = room
        self.teaching_years = teaching_years

# Let's test our classes
if __name__ == "__main__":
    saul = Student("Saul Student", "1234", "saul@example.com", 0)
    saul.update_email_domain("example.edu")
    print(saul.email)

    tara = Teacher("Tara Teacher", "tara@example.fi", "A123", 2)
    tara.update_email_domain("example.ex")
    print(tara.email)

 ```

`Student` ham, `Teacher` ham `Person` class-idan meros oladi, shuning uchun ikkalasida ham `Person` class-ida aniqlangan trait-lar, shu jumladan `update_email_domain` method-i bor. Bu method ikkala derived class (hosila sinf)-ning instance-lari uchun ishlaydi.

Keling, yana bir misolni ko'rib chiqamiz. Bizda `BookContainer` class-idan meros oluvchi `Bookshelf` bor:

 ```python
class Book:
    """ This class models a simple book """
    def __init__(self, name: str, author: str):
        self.name = name
        self.author = author


class BookContainer:
    """ This class models a container for books """

    def __init__(self):
        self.books = []

    def add_book(self, book: Book):
        self.books.append(book)

    def list_books(self):
        for book in self.books:
            print(f"{book.name} ({book.author})")


class Bookshelf(BookContainer):
    """ This class models a shelf for books """

    def __init__(self):
        super().__init__()

    def add_book(self, book: Book, location: int):
        self.books.insert(location, book)

 ```

`Bookshelf` class-i `add_book` method-ini o'z ichiga oladi. Xuddi shu nomdagi method base class `BookContainer`da ham aniqlangan. Bu _overriding_ (qayta aniqlash) deb ataladi: agar derived class-da base class-dagi bilan bir xil nomli method bo'lsa, derived versiya derived class instance-larida asl versiyani almashtiradi.

Yuqoridagi misoldagi g'oya shundaki, BookContainer-ga qo'shilgan yangi kitob doimo tepaga tushadi, Bookshelf bilan esa joyni o'zingiz belgilashingiz mumkin. `list_books` method-i ikkala class uchun bir xil ishlaydi, chunki derived class-da uni qayta aniqlovchi method yo'q.

Keling, bu class-larni sinab ko'ramiz:

 ```python
if __name__ == "__main__":
    # Create some books for testing
    b1 = Book("Old Man and the Sea", "Ernest Hemingway")
    b2 = Book("Silent Spring", "Rachel Carson")
    b3 = Book("Pride and Prejudice", "Jane Austen")

    # Create a BookContainer and add the books
    container = BookContainer()
    container.add_book(b1)
    container.add_book(b2)
    container.add_book(b3)

    # Create a Bookshelf and add the books (always to the beginning)
    shelf = Bookshelf()
    shelf.add_book(b1, 0)
    shelf.add_book(b2, 0)
    shelf.add_book(b3, 0)


    # Tulostetaan
    print("Container:")
    container.list_books()

    print()

    print("Shelf:")
    shelf.list_books()
 ```

 <sample-output>

Container:
Old Man and the Sea (Ernest Hemingway)
Silent Spring (Rachel Carson)
Pride and Prejudice (Jane Austen)

Shelf:
Pride and Prejudice (Jane Austen)
Silent Spring (Rachel Carson)
Old Man and the Sea (Ernest Hemingway)

 </sample-output>

Demak, Bookshelf class-i ham `list_books` method-iga ega. Inheritance orqali bu method `BookContainer` class-idan hosil bo'lgan barcha class-larning a'zosi hisoblanadi.

 ## Inheritance va trait-larning ko'rinish sohasi

Derived class o'z base class-ining barcha trait-larini meros qilib oladi. Bu trait-larga derived class-da to'g'ridan-to'g'ri murojaat qilish mumkin, agar ular base class-da private deb aniqlanmagan bo'lsa (trait nomi oldida ikkita pastki chiziq bilan).

Bookshelf attribute-lari BookContainer-nikiga bir xil bo'lgani uchun, Bookshelf constructor (konstruktor)ini qayta yozish shart emas edi. Biz shunchaki base class constructor-ini chaqirdik:

 ```python
class Bookshelf(BookContainer):

    def __init__(self):
        super().__init__()

```

Base class-dagi har qanday trait-ga derived class-dan `super()` function-i orqali murojaat qilish mumkin. `self` argument (argument) method chaqiruvidan tushirib qoldiriladi, chunki Python uni avtomatik qo'shadi.

Lekin attribute-lar bir xil bo'lmasa-chi, base class constructor-idan baribir qandaydir tarzda foydalana olamizmi? Keling, `Book` class-idan meros oluvchi `Thesis` nomli class-ni ko'rib chiqamiz. Derived class base class constructor-ini baribir chaqira _oladi_:

```python

class Book:
    """ This class models a simple book """

    def __init__(self, name: str, author: str):
        self.name = name
        self.author = author


class Thesis(Book):
    """ This class models a graduate thesis """

    def __init__(self, name: str, author: str, grade: int):
        super().__init__(name, author)
        self.grade = grade

```

`Thesis` class-idagi constructor base class `Book`ning constructor-ini `name` va `author` uchun argument-lar bilan chaqiradi. Bundan tashqari, derived class-dagi constructor `grade` attribute-i uchun qiymat o'rnatadi. Bu tabiiyki base class constructor-ining qismi bo'la olmaydi, chunki base class-da bunday attribute yo'q.

Yuqoridagi class-dan quyidagicha foydalanish mumkin:

```python
if __name__ == "__main__":
    thesis = Thesis("Python and the Universe", "Peter Pythons", 3)

    # Print out the values of the attributes
    print(thesis.name)
    print(thesis.author)
    print(thesis.grade)

```

<sample-output>

Python and the Universe
Peter Pythons
3

</sample-output>

Derived class base class-dagi method-ni _qayta aniqlasa_ ham, derived class qayta aniqlangan base class method-ini _baribir_ chaqira oladi. Quyidagi misolda bizda oddiy `BonusCard` va ayniqsa sodiq mijozlar uchun maxsus `PlatinumCard` bor. `calculate_bonus` method-i derived class-da qayta aniqlangan, lekin qayta aniqlovchi method base method-ni chaqiradi:

```python

class Product:

    def __init__(self, name: str, price: float):
        self.name = name
        self.price = price

class BonusCard:

    def __init__(self):
        self.products_bought = []

    def add_product(self, product: Product):
        self.products_bought.append(product)

    def calculate_bonus(self):
        bonus = 0
        for product in self.products_bought:
            bonus += product.price * 0.05

        return bonus

class PlatinumCard(BonusCard):

    def __init__(self):
        super().__init__()

    def calculate_bonus(self):
        # Call the method in the base class
        bonus = super().calculate_bonus()

        # ...and add five percent to the total
        bonus = bonus * 1.05
        return bonus
```

Demak, PlatinumCard uchun bonus base class-dagi qayta aniqlangan method-ni chaqirib, so'ng asosiy natijaga qo'shimcha 5 foiz qo'shish orqali hisoblanadi. Bu class-lardan qanday foydalanishga misol:

```python
if __name__ == "__main__":
    card = BonusCard()
    card.add_product(Product("Bananas", 6.50))
    card.add_product(Product("Satsumas", 7.95))
    bonus = card.calculate_bonus()

    card2 = PlatinumCard()
    card2.add_product(Product("Bananas", 6.50))
    card2.add_product(Product("Satsumas", 7.95))
    bonus2 = card2.calculate_bonus()

    print(bonus)
    print(bonus2)
```

<sample-output>

0.7225
0.7586250000000001

</sample-output>

<programming-exercise name='Noutbuk kompyuter' tmcname='part10-01_laptop_computer'>

Mashq shablonida `model` va `speed` attribute-lariga ega `Computer` uchun class ta'rifi bor.

Iltimos, `Computer` class-idan _meros oluvchi_ `LaptopComputer` nomli class aniqlang. Yangi class-ning constructor-i uchinchi argument-ni ham qabul qilishi kerak: butun son (integer) turidagi `weight`.

Iltimos, class ta'rifingizga `__str__` method-ini ham kiriting. Chop etiladigan string (satr) ko'rinishining kutilgan formati uchun quyidagi misolga qarang.

```python
laptop = LaptopComputer("NoteBook Pro15", 1500, 2)
print(laptop)
```

<sample-output>

NoteBook Pro15, 1500 MHz, 2 kg

</sample-output>

</programming-exercise>

<programming-exercise name="O'yin muzeyi" tmcname='part10-02_game_museum'>

Mashq shablonida `ComputerGame` va `GameWarehouse` uchun class ta'riflari bor. GameWarehouse object-i ComputerGame object-larini saqlash uchun ishlatiladi.

Iltimos, bu class-lar bilan tanishib chiqing. Keyin `GameWarehouse` class-idan meros oluvchi `GameMuseum` nomli yangi class aniqlang.

GameMuseum class-i `list_games()` method-ini _qayta aniqlashi_ kerak, shunda u faqat 1990-yildan oldin yaratilgan o'yinlar list (ro'yxat)ini qaytaradi.

Yangi class-da shuningdek _`GameWarehouse` parent class-ining constructor-ini chaqiruvchi_ constructor ham bo'lishi kerak. Constructor argument qabul qilmaydi.

Amalga oshirilishingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
museum = GameMuseum()
museum.add_game(ComputerGame("Pacman", "Namco", 1980))
museum.add_game(ComputerGame("GTA 2", "Rockstar", 1999))
museum.add_game(ComputerGame("Bubble Bobble", "Taito", 1986))
for game in museum.list_games():
    print(game.name)
```

<sample-output>

Pacman
Bubble Bobble

</sample-output>

</programming-exercise>

<programming-exercise name='Yuzalar' tmcname='part10-03_areas'>

Mashq shablonida `Rectangle` uchun class ta'rifi bor. U [to'rtburchak shaklini](https://en.wikipedia.org/wiki/Rectangle) ifodalaydi. Rectangle quyidagicha ishlaydi:

```python
rectangle = Rectangle(2, 3)
print(rectangle)
print("area:", rectangle.area())
```

<sample-output>

rectangle 2x3
area: 6

</sample-output>

## Kvadrat

Iltimos, `Rectangle` class-idan meros oluvchi `Square` nomli class aniqlang. [Kvadrat](https://en.wikipedia.org/wiki/Square)ning barcha tomonlari teng uzunlikda, bu kvadratni to'rtburchakning alohida holatiga aylantiradi. Yangi class hech qanday yangi attribute-larni o'z ichiga olmasligi kerak.

Square object-i quyidagicha ishlatiladi:

```python
square = Square(4)
print(square)
print("area:", square.area())
```

<sample-output>

square 4x4
area: 16

</sample-output>

</programming-exercise>

<programming-exercise name="So'z o'yini" tmcname='part10-04_word_game'>

Mashq shablonida `WordGame` uchun class ta'rifi bor. U turli so'zga asoslangan o'yinlarni o'ynash uchun ba'zi asosiy funksionallikni ta'minlaydi:

```python
import random

class WordGame():
    def __init__(self, rounds: int):
        self.wins1 = 0
        self.wins2 = 0
        self.rounds = rounds

    def round_winner(self, player1_word: str, player2_word: str):
        # determine a random winner
        return random.randint(1, 2)

    def play(self):
        print("Word game:")
        for i in range(1, self.rounds+1):
            print(f"round {i}")
            answer1 = input("player1: ")
            answer2 = input("player2: ")

            if self.round_winner(answer1, answer2) == 1:
                self.wins1 += 1
                print("player 1 won")
            elif self.round_winner(answer1, answer2) == 2:
                self.wins2 += 1
                print("player 2 won")
            else:
                pass # it's a tie

        print("game over, wins:")
        print(f"player 1: {self.wins1}")
        print(f"player 2: {self.wins2}")
```

O'yin quyidagicha o'ynaladi:

```python
p = WordGame(3)
p.play()
```

<sample-output>

Word game:
round 1
player1: **longword**
player2: **??**
player 2 won
round 2
player1: **i'm the best**
player2: **wut?**
player 1 won
round 3
player1: **who's gonna win**
player2: **me**
player 1 won
game over, wins:
player 1: 2
player 2: 1

</sample-output>

Ushbu "asosiy" versiyada g'olib tasodifiy aniqlanadi. O'yinchilarning kiritishi (input) natijaga ta'sir qilmaydi.

## Eng uzun so'z yutadi

Iltimos, `LongestWord` nomli class aniqlang. Bu o'yinning shunday versiyasiki, har bir raundda eng uzun so'zni kiritgan kishi yutadi.

O'yinning yangi versiyasi `WordGame` class-idan _meros olish_ orqali amalga oshiriladi. `round_winner` method-i ham mos ravishda qayta aniqlanishi kerak. Yangi class-ning rejasi quyidagicha:

```python
class LongestWord(WordGame):
    def __init__(self, rounds: int):
        super().__init__(rounds)

    def round_winner(self, player1_word: str, player2_word: str):
        # your code for determining the winner goes here
```

Yangi o'yin qanday o'ynalishiga misol:

```python
p = LongestWord(3)
p.play()
```

<sample-output>

Word game:
round 1
player1: **short**
player2: **longword**
player 2 won
round 2
player1: **word**
player2: **wut?**
round 3
player1: **i'm the best**
player2: **no, me**
player 1 won
game over, wins:
player 1: 1
player 2: 1

</sample-output>

## Eng ko'p unli harf yutadi

Iltimos, `MostVowels` nomli yana bir WordGame class-i aniqlang. O'yinning ushbu versiyasida o'z so'ziga ko'proq unli harf joylagan kishi raundni yutadi.

## Tosh, qog'oz, qaychi

Nihoyat, [tosh, qog'oz, qaychi](https://en.wikipedia.org/wiki/Rock_paper_scissors) o'yinini o'ynash imkonini beruvchi `RockPaperScissors` nomli class aniqlang.

O'yin qoidalari quyidagicha:

- tosh qaychini yengadi (tosh qaychini sindira oladi, lekin qaychi toshni kesa olmaydi)
- qog'oz toshni yengadi (qog'oz toshni yopa oladi)
- qaychi qog'ozni yengadi (qaychi qog'ozni kesa oladi)

Agar o'yinchilardan birining kiritgani noto'g'ri bo'lsa, u raundni yutqazadi. Agar ikkala o'yinchi ham _rock_, _paper_ yoki _scissors_ dan boshqa narsa kiritsa, natija durang bo'ladi.

O'yin qanday o'ynalishiga misol:

```python
p = RockPaperScissors(4)
p.play()
```

<sample-output>

Word game:
round 1
player1: **rock**
player2: **rock**
round 2
player1: **rock**
player2: **paper**
player 2 won
round 3
player1: **scissors**
player2: **paper**
player 1 won
round 4
player1: **paper**
player2: **dynamite**
player 1 won
game over, wins:
player 1: 2
player 2: 1

</sample-output>

</programming-exercise>
