---
path: '/part-10/3-oo-programming-techniques'
title: "Obyektga yo'naltirilgan dasturlash texnikalari"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- `self` variable (o'zgaruvchi) nomining turli qo'llanilishlaridan ba'zilari bilan tanish bo'lasiz
- O'z class (sinf)-laringizda operator (operator)-larni qayta yuklashni (overloading) bilib olasiz
- Iterable (takrorlanuvchi) class yarata olasiz

</text-box>

Class aynan o'sha class-ning object (obyekt)-ini qaytaruvchi method (metod)ni o'z ichiga olishi mumkin. Masalan, quyida `Product` class-i bor, uning `product_on_sale` method-i asl nom bilan, lekin narxi 25 % past bo'lgan yangi Product object-ini qaytaradi:

```python
class Product:
    def __init__(self, name: str, price: float):
        self.__name = name
        self.__price = price

    def __str__(self):
        return f"{self.__name} (price {self.__price})"

    def product_on_sale(self):
        on_sale = Product(self.__name, self.__price * 0.75)
        return on_sale
```

```python
apple1 = Product("Apple", 2.99)
apple2 = apple1.product_on_sale()
print(apple1)
print(apple2)
```

<sample-output>

Apple (price 2.99)
Apple (price 2.2425)

</sample-output>

Keling, `self` variable-ning maqsadini takrorlaymiz: class ta'rifi ichida u object-ning o'ziga ishora qiladi. Odatda u object-ning o'z trait (xususiyat)-lariga, attribute (atribut) va method-lariga murojaat qilish uchun ishlatiladi. Variable butun object-ga murojaat qilish uchun ham ishlatilishi mumkin, masalan, agar object-ning o'zini mijoz kodiga qaytarish kerak bo'lsa. Quyidagi misolda biz class ta'rifiga `cheaper` method-ini qo'shdik. U argument (argument) sifatida boshqa Product-ni qabul qiladi va ikkalasidan arzonrog'ini qaytaradi:

```python
class Product:
    def __init__(self, name: str, price: float):
        self.__name = name
        self.__price = price

    def __str__(self):
        return f"{self.__name} (price {self.__price})"

    @property
    def price(self):
        return self.__price

    def cheaper(self, Product):
        if self.__price < Product.price:
            return self
        else:
            return Product
```

```python
apple = Product("Apple", 2.99)
orange = Product("Orange", 3.95)
banana = Product("Banana", 5.25)

print(orange.cheaper(apple))
print(orange.cheaper(banana))
```

<sample-output>

Apple (2.99)
Orange (3.95)

</sample-output>

Bu yaxshi ishlasa-da, bu ikki object-ni solishtirishning juda maxsus holati. Python solishtirish operator-laridan to'g'ridan-to'g'ri shu `Product` object-larida foydalana olsak, yaxshiroq bo'lardi.

## Operator-larni qayta yuklash

Python standart arifmetik va solishtirish operator-lari bilan ishlash uchun maxsus nomlangan ba'zi o'rnatilgan method-larni o'z ichiga oladi. Bu texnika _operator overloading_ deb ataladi. Agar o'zingiz aniqlagan class-larning instance (nusxa)-larida ma'lum bir operator-dan foydalana olishni istasangiz, operatorning to'g'ri natijasini qaytaruvchi maxsus method yozishingiz mumkin. Biz bu texnikadan `__str__` method-ida allaqachon foydalandik: object-ning string (satr) ko'rinishi talab qilinganda Python shunday nomli method-ni qidirishni biladi.

Keling, birinchi operand ikkinchisidan kattaligini bildiruvchi `>` operator-idan boshlaymiz. Quyidagi `Product` class ta'rifi `__gt__` method-ini o'z ichiga oladi, bu *g*reater *t*han (dan katta) so'zlarining qisqartmasi. Bu maxsus nomlangan method solishtirishning to'g'ri natijasini qaytarishi kerak. Xususan, u faqat va faqat joriy object argument sifatida uzatilgan object-dan katta bo'lsagina `True` qaytarishi kerak. Qo'llaniladigan mezonni dasturchi belgilashi mumkin. _Joriy object_ deganda biz method nuqta `.` notation (belgilash) bilan chaqirilgan object-ni nazarda tutamiz.

```python
class Product:
    def __init__(self, name: str, price: float):
        self.__name = name
        self.__price = price

    def __str__(self):
        return f"{self.__name} (price {self.__price})"

    @property
    def price(self):
        return self.__price

    def __gt__(self, another_product):
        return self.price > another_product.price
```

Yuqoridagi amalga oshirishda `__gt__` method-i joriy mahsulot narxi argument sifatida uzatilgan mahsulot narxidan katta bo'lsa `True` qaytaradi. Aks holda method `False` qaytaradi.

Endi `>` solishtirish operator-i Product turidagi object-lar bilan ishlatish uchun mavjud:

```python
orange = Product("Orange", 2.90)
apple = Product("Apple", 3.95)

if orange > apple:
    print("Orange is greater")
else:
    print("Apple is greater")
```

<sample-output>

Apple is greater

</sample-output>

Yuqorida aytilganidek, qaysi biri kattaroq va qaysi biri kichikroq ekanligi aniqlanadigan mezonni dasturchi belgilaydi. Masalan, tartib narxga emas, balki nom bo'yicha alifbo tartibiga asoslanishi kerak deb qaror qilishimiz mumkin. Bu `orange` endi `apple`dan "katta" bo'lishini anglatardi, chunki "orange" alifbo bo'yicha oxirgi o'rinda keladi.

```python
class Product:
    def __init__(self, name: str, price: float):
        self.__name = name
        self.__price = price

    def __str__(self):
        return f"{self.__name} (price {self.__price})"

    @property
    def price(self):
        return self.__price

    @property
    def name(self):
        return self.__name

    def __gt__(self, another_product):
        return self.name > another_product.name
```

```python
Orange = Product("Orange", 4.90)
Apple = Product("Apple", 3.95)

if Orange > Apple:
    print("Orange is greater")
else:
    print("Apple is greater")
```

<sample-output>

Orange is greater

</sample-output>

## Boshqa operator-lar

Mana standart solishtirish operator-lari, shuningdek ularni o'z object-larimizda ishlatish uchun amalga oshirilishi kerak bo'lgan method-lar jadvali:

Operator | An'anaviy ma'nosi | Method nomi
:--:|:--:|:--:
`<` | Kichik | `__lt__(self, another)`
`>` | Katta | `__gt__(self, another)`
`==` | Teng | `__eq__(self, another)`
`!=` | Teng emas | `__ne__(self, another)`
`<=` | Kichik yoki teng | `__le__(self, another)`
`>=` | Katta yoki teng | `__ge__(self, another)`

Shuningdek, ba'zi boshqa operator-larni ham amalga oshirishingiz mumkin, jumladan quyidagi arifmetik operator-lar:

Operator | An'anaviy ma'nosi | Method nomi
:--:|:--:|:--:
`+` | Qo'shish | `__add__(self, another)`
`-` | Ayirish | `__sub__(self, another)`
`*` | Ko'paytirish | `__mul__(self, another)`
`/` | Bo'lish (haqiqiy son natijasi) | `__truediv__(self, another)`
`//` | Bo'lish (butun son natijasi) | `__floordiv__(self, another)`

Ko'proq operator-lar va method nomlarini internetdan osongina topish mumkin. Shuningdek, berilgan object uchun mavjud method-lar ro'yxatini chiqaruvchi `dir` buyrug'ini ham eslang.

O'z class-laringizda barcha arifmetik va solishtirish operator-larini amalga oshirish kamdan-kam hollarda zarur. Masalan, bo'lish raqamli object-lardan tashqarida kamdan-kam mantiqqa ega amal. Student object-ini uchga yoki boshqa Student object-iga bo'lish natijasi nima bo'lardi? Shunday bo'lsa-da, bu operator-larning ba'zilari o'z class-laringiz bilan ham ko'pincha juda foydali. Qaysi method-larni amalga oshirishni tanlash object-laringiz xususiyatlarini bilgan holda nima mantiqan to'g'ri ekaniga bog'liq.

Keling, bitta yozuvni modellashtiruvchi class-ni ko'rib chiqamiz. Agar class ta'rifimizda `__add__` method-ini amalga oshirsak, qo'shish `+` operator-i Note object-larida mavjud bo'ladi:

```python
from datetime import datetime

class Note:
    def __init__(self, entry_date: datetime, entry: str):
        self.entry_date = entry_date
        self.entry = entry

    def __str__(self):
        return f"{self.entry_date}: {self.entry}"

    def __add__(self, another):
        # The date of the new note is the current time
        new_note = Note(datetime.now(), "")
        new_note.entry = self.entry + " and " + another.entry
        return new_note
```
        
```python
entry1 = Note(datetime(2016, 12, 17), "Remember to buy presents")
entry2 = Note(datetime(2016, 12, 23), "Remember to get a tree")

# These notes can be added together with the + operator
# This calls the  __add__ method in the Note class
both = entry1 + entry2
print(both)
```

<sample-output>

2020-09-09 14:13:02.163170: Remember to buy presents and Remember to get a tree

</sample-output>

## Object-ning string ko'rinishi

Siz class-laringizda allaqachon ancha `__str__` method-larini amalga oshirgansiz. Ma'lumki, bu method object-ning string ko'rinishini qaytaradi. Yana bir o'xshash method `__repr__` bo'lib, u object-ning _texnik_ ko'rinishini qaytaradi. `__repr__` method-i ko'pincha joriy object bilan _bir xil mazmunli_ object-ni qaytaradigan bajarilishi mumkin bo'lgan dastur kodini qaytaradigan qilib amalga oshiriladi.

`repr` function-i object-ning shu texnik string ko'rinishini qaytaradi. Texnik ko'rinish object uchun `__str__` method-i aniqlanmagan hollarda ham ishlatiladi. Quyidagi misol buni aniqroq qiladi:

```python
class Person:
    def __init__(self, name: str, age: int):
        self.name = name
        self.age = age
        
    def __repr__(self):
        return f"Person({repr(self.name)}, {self.age})"
```

```python3
person1 = Person("Anna", 25)
person2 = Person("Peter", 99)
print(person1)
print(person2)
```

<sample-output>

Person('Anna', 25)
Person('Peter', 99)

</sample-output>

Diqqat qiling, `__repr__` method-ining o'zi satrning texnik ko'rinishini olish uchun `repr` function-idan foydalanadi. Natijaga `'` belgilarini kiritish uchun bu zarur.

Quyidagi class-da `__repr__` va `__str__` ikkalasi uchun ta'riflar bor:

```python
class Person:
    def __init__(self, name: str, age: int):
        self.name = name
        self.age = age
        
    def __repr__(self):
        return f"Person({repr(self.name)}, {self.age})"

    def __str__(self):
        return f"{self.name} ({self.age} years)"
```

```python3
Person = Person("Anna", 25)
print(Person)
print(repr(Person))
```

<sample-output>

Anna (25 years)
Person('Anna', 25)

</sample-output>

Shuni aytib o'tish kerakki, list (ro'yxat) kabi data structure (ma'lumotlar tuzilmasi)-larda Python mazmunning string ko'rinishi uchun doimo `__repr__` method-idan foydalanadi. Bu ba'zan biroz hayron qoldirishi mumkin:

```python3
persons = []
persons.append(Person("Anna", 25))
persons.append(Person("Peter", 99))
persons.append(Person("Mary", 55))
print(persons)
```

<sample-output>

[Person('Anna', 25), Person('Peter', 99), Person('Mary', 55)]

</sample-output>

<programming-exercise name='Pul' tmcname='part10-07_money'>

Mashq shablonida `Money` nomli class uchun reja bor. Ushbu mashqda sizdan ba'zi qo'shimcha method-larni amalga oshirish va shablondagi ba'zi kichik muammolarni tuzatish so'raladi.

## String ko'rinishini tuzatish

Class ta'rifidagi `__str__` method-i to'liq to'g'ri ishlamaydi. Quyidagi ikkita Money object-i berilganda, ikkinchisi noto'g'ri chop etiladi:

```python
e1 = Money(4, 10)
e2 = Money(2, 5)  # two euros and five cents

print(e1)
print(e2)
```

<sample-output>

4.10
2.5

</sample-output>

Iltimos, method-ni shunday tuzatingki, u quyidagini chop etsin

<sample-output>

4.10 eur
2.05 eur

</sample-output>

## Teng miqdorlar

Iltimos, Money object-larida `==` solishtirish operator-idan foydalanish imkonini beruvchi `__eq__(self, another)` nomli yangi method aniqlang. Amalga oshirilishingizni quyidagi kod bilan sinab ko'rishingiz mumkin:

```python
e1 = Money(4, 10)
e2 = Money(2, 5)
e3 = Money(4, 10)

print(e1)
print(e2)
print(e3)
print(e1 == e2)
print(e1 == e3)
```

<sample-output>

4.10 eur
2.05 eur
4.10 eur
False
True

</sample-output>

## Boshqa solishtirish operator-lari

Iltimos, `<`, `>` va `!=` solishtirish operator-lari uchun mos method-larni amalga oshiring.

```python
e1 = Money(4, 10)
e2 = Money(2, 5)

print(e1 != e2)
print(e1 < e2)
print(e1 > e2)
```

<sample-output>

True
False
True

</sample-output>

## Qo'shish va ayirish

Iltimos, Money object-lari uchun `+` va `-` qo'shish va ayirish operator-larini amalga oshiring. Ikkalasi ham Money turidagi yangi object qaytarishi kerak. Natijada na object-ning o'zi, na argument sifatida uzatilgan object o'zgartirilmasligi kerak.

Eslatma: Money object-ining qiymati manfiy bo'lishi mumkin emas. Agar ayirishga urinish manfiy natijaga olib keladigan bo'lsa, method `ValueError` exception (istisno)ni ko'tarishi kerak.

```python
e1 = Money(4, 5)
e2 = Money(2, 95)

e3 = e1 + e2
e4 = e1 - e2

print(e3)
print(e4)

e5 = e2-e1
```

<sample-output>

7.00 eur
1.10 eur
Traceback (most recent call last):
  File "money.py", line 416, in <module>
    e5 = e2-e1
  File "money.py", line 404, in __sub__
    raise ValueError(f"a negative result is not allowed")
ValueError: a negative result is not allowed

</sample-output>

## Qiymatga to'g'ridan-to'g'ri murojaat qilib bo'lmasligi kerak

Class-da hali ham kichik yaxlitlik muammosi bor. Foydalanuvchi attribute-larga to'g'ridan-to'g'ri murojaat qilib va Money object-ida saqlangan qiymatni o'zgartirib "aldashi" mumkin:

```python
print(e1)
e1.euros = 1000
print(e1)
```

<sample-output>

4.05 eur
1000.05 eur

</sample-output>

Iltimos, class-da aniqlangan attribute-larning amalga oshirilishini [inkapsulyatsiya qiling](/part-9/3-encapsulation#encapsulation), shunda yuqorida ishlatilgan aldov mumkin bo'lmasin. Class-da hech qanday public attribute-lar, shuningdek evro yoki sentlar uchun getter yoki setter method-lar bo'lmasligi kerak.

</programming-exercise>

<programming-exercise name='Oddiy sana' tmcname='part10-08_simple_date'>

Ushbu mashqda sizdan sanalar bilan ishlash imkonini beruvchi `SimpleDate` class-ini amalga oshirish so'raladi. Soddalik uchun biz bu yerda _har bir oy 30 kundan iborat_ deb faraz qilamiz.

Ushbu soddalashtirish tufayli Python standard library (standart kutubxona)dagi `datetime` module (modul)idan foydalanmasligingiz kerak. Buning o'rniga shunga o'xshash funksionallikni o'zingiz amalga oshirasiz.

## Solishtirishlar

Iltimos, class rejasini, shuningdek `<`, `>`, `==` va `!=` operator-lari bilan solishtirishga imkon beruvchi method-larni amalga oshiring. Amalga oshirilishingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
d1 = SimpleDate(4, 10, 2020)
d2 = SimpleDate(28, 12, 1985)
d3 = SimpleDate(28, 12, 1985)

print(d1)
print(d2)
print(d1 == d2)
print(d1 != d2)
print(d1 == d3)
print(d1 < d2)
print(d1 > d2)
```

<sample-output>

4.10.2020
28.12.1985
False
True
False
False
True

</sample-output>

## Oshirish

Iltimos, SimpleDate object-iga berilgan kunlar sonini qo'shish imkonini beruvchi `+` qo'shish operator-ini amalga oshiring. Operator yangi SimpleDate object-ini qaytarishi kerak. Asl object o'zgartirilmasligi kerak.

```python
d1 = SimpleDate(4, 10, 2020)
d2 = SimpleDate(28, 12, 1985)

d3 = d1 + 3
d4 = d2 + 400

print(d1)
print(d2)
print(d3)
print(d4)
```

<sample-output>

4.10.2020
28.12.1985
7.10.2020
8.2.1987

</sample-output>

## Farq

Iltimos, ikkita SimpleDate object-i orasidagi kunlardagi farqni bilish imkonini beruvchi `-` ayirish operator-ini amalga oshiring. Biz har bir oyni 30 kun deb faraz qilganimiz uchun, ushbu mashq doirasida bir yil 12*30 = 360 kun uzunlikda.

Dasturingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
d1 = SimpleDate(4, 10, 2020)
d2 = SimpleDate(2, 11, 2020)
d3 = SimpleDate(28, 12, 1985)

print(d2-d1)
print(d1-d2)
print(d1-d3)
```

<sample-output>

28
28
12516

</sample-output>

</programming-exercise>

## Iterator-lar {#iterators}

Ma'lumki, `for` statement (operator) turli data structure-lar, fayllar va elementlar to'plamlari bo'ylab _iteratsiya qilish_ uchun ishlatilishi mumkin. Odatiy qo'llanish holati quyidagi function (funksiya) bo'lardi:

```python

def count_positives(my_list: list):
    n = 0
    for item in my_list:
        if item > 0:
            n += 1
    return n

```

Function list-dagi elementlarni birma-bir ko'rib chiqadi va elementlarning nechtasi musbat ekanligini hisoblab boradi.

O'z class-laringizni ham iterable qilish mumkin. Bu class-ning asosiy maqsadi elementlar to'plamini saqlashni o'z ichiga olganda foydali. Oldingi misoldagi Bookshelf class-i yaxshi nomzod bo'lardi, chunki javondagi kitoblarni ko'rib chiqish uchun `for` loop (sikl)dan foydalanish mantiqan to'g'ri bo'lardi. Xuddi shu narsa, aytaylik, talabalar ro'yxatiga ham tegishli. Talabalar to'plami bo'ylab iteratsiya qila olish foydali bo'lishi mumkin.

Class-ni iterable qilish uchun `__iter__` va `__next__` iterator method-larini amalga oshirishingiz kerak. Bu method-larning xususiyatlariga quyidagi misoldan keyin qaytamiz:

```python
class Book:
    def __init__(self, name: str, author: str, page_count: int):
        self.name = name
        self.author = author
        self.page_count = page_count

class Bookshelf:
    def __init__(self):
        self._books = []

    def add_book(self, book: Book):
        self._books.append(book)

    # This is the iterator initialization method
    # The iteration variable(s) should be initialized here
    def __iter__(self):
        self.n = 0
        # the method returns a reference to the object itself as 
        # the iterator is implemented within the same class definition
        return self

    # This method returns the next item within the object
    # If all items have been traversed, the StopIteration event is raised
    def __next__(self):
        if self.n < len(self._books):
            # Select the current item from the list within the object
            book = self._books[self.n]
            # increase the counter (i.e. iteration variable) by one
            self.n += 1
            # return the current item
            return book
        else:
            # All books have been traversed
            raise StopIteration
```

`__iter__` method-i iteratsiya variable-ini yoki variable-larini initsializatsiya qiladi. Bu holda list-dagi joriy elementning indeks (index)ini saqlovchi oddiy hisoblagich yetarli. Bizga shuningdek iterator-dagi keyingi elementni qaytaruvchi `__next__` method-i ham kerak. Yuqoridagi misolda method Bookshelf object-i ichidagi list-dan `n` indeksdagi elementni qaytaradi va iterator variable-i ham oshiriladi.

Barcha object-lar bo'ylab o'tib bo'lingach, `__next__` method-i `StopIteration` exception-ini ko'taradi. Bu jarayon boshqa istalgan exception-larni ko'tarishdan farq qilmaydi, lekin bu exception Python tomonidan avtomatik qayta ishlanadi va uning maqsadi iterator-ni chaqiruvchi kodga (masalan, `for` loop-ga) iteratsiya endi tugaganini bildirishdir.

Bookshelf-imiz endi iteratsiyaga tayyor, masalan, `for` loop bilan:

```python
if __name__ == "__main__":
    b1 = Book("The Life of Python", "Montague Python", 123)
    b2 = Book("The Old Man and the C", "Ernest Hemingjavay", 204)
    b3 = Book("A Good Cup of Java", "Caffee Coder", 997)

    shelf = Bookshelf()
    shelf.add_book(b1)
    shelf.add_book(b2)
    shelf.add_book(b3)

    # Print the names of all the books
    for book in shelf:
        print(book.name)
```

<sample-output>

The Life of Python
The Old Man and the C
A Good Cup of Java

</sample-output>


<programming-exercise name="Iteratsiya qilinadigan xaridlar ro'yxati" tmcname='part10-09_iterable_shopping_list'>

Mashq shablonida [8-qismdagi mashqdan](/part-8/2-classes-and-objects#programming-exercise-shopping-list) `ShoppingList` class-i bor. Iltimos, class-ni iterable va shu tariqa quyidagicha ishlatish mumkin bo'ladigan qilib moslashtiring:

```python
shopping_list = ShoppingList()
shopping_list.add("bananas", 10)
shopping_list.add("apples", 5)
shopping_list.add("pineapple", 1)

for product in shopping_list:
    print(f"{product[0]}: {product[1]} units")
```

<sample-output>

bananas: 10 units
apples: 5 units
pineapple: 1 units

</sample-output>

Iterator-ingizning `__next__` method-i tuple (kortej)lar qaytarishi kerak, bunda birinchi element mahsulot nomi, ikkinchisi esa miqdor.

</programming-exercise>
