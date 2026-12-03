---
path: '/part-8/2-classes-and-objects'
title: 'Sinflar va obyektlar'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz class (sinf) nima ekanini bilib olasiz
- Siz sinf va obyekt orasidagi bog'liqlikni tushunasiz
- Siz obyektga yo'naltirilgan dasturlash nimani anglatishini bilib olasiz

</text-box>

Oldingi bo'limda biz ro'yxatlar, kortejlar, lug'atlar va satrlar bilan ishladik. Bularning barchasi Python dasturlashida ancha o'ziga xos holatlardir. Python sintaksisi bu turlarning har biriga tegishli obyektni e'lon qilishning noyob, oldindan aniqlangan usulini taqdim etadi:

```python
# Lists are declared with square brackets
my_list = [1,2,3]

# Strings are declared with quotation marks
my_string = "Hi there!"

# Dictionaries are declared with curly brackets
my_dict = {"one": 1, "two:": 2}

# Tuples are declared with parentheses
my_tuple = (1,2,3)
```

Boshqa turdagi obyekt e'lon qilinganda, biz _constructor_ (konstruktor) deb ataladigan maxsus initsializatsiya funksiyasini chaqirishimiz kerak. Keling, `Fraction` sinfi orqali kasrlar bilan ishlashni ko'rib chiqaylik.

```python
# we are using the class Fraction from the module fractions
from fractions import Fraction

# create some new fractions
half = Fraction(1,2)

third = Fraction(1,3)

another = Fraction(3,11)

# print these out
print(half)
print(third)
print(another)

# Fractions can be added together, for example
print(half + third)
```

<sample-output>

1/2
1/3
3/11
5/6

</sample-output>

Yuqorida ko'rganingizdek, konstruktor metodi chaqiruvlari biz avval uchratgan oddiy metod chaqiruvlaridan biroz farq qiladi. Birinchidan, ular nuqta yozuvi bilan hech qanday obyektga biriktirilmagan (chunki obyektni birinchi navbatda yaratish uchun aynan konstruktor chaqiruvi kerak). Konstruktor metodi shuningdek bosh harf bilan yoziladi: `half = Fraction(1,2)`. Keling, _sinf_ tushunchasi bilan tanishib, obyektlar qanday qurilishini batafsilroq ko'rib chiqaylik.

## Sinf obyektning chizmasidir

Biz materialda _sinf_ terminidan allaqachon ko'p marta foydalanganmiz. Masalan, yuqoridagi misolda `fractions` modulidan `Fraction` sinfini import qildik. Yangi kasr obyektlari `Fraction` sinfining _konstruktor_ metodini chaqirish orqali yaratildi.

Sinf ta'rifi uni ifodalovchi har qanday obyektning tuzilishi va funksionalligini o'z ichiga oladi. Shuning uchun sinflar ba'zan obyektlarning chizmalari deb ataladi. Demak, sinf ta'rifi obyekt qanday ma'lumotlarni o'z ichiga olishini aytadi va obyektda ishlatilishi mumkin bo'lgan metodlarni ham belgilaydi. _Object oriented programming_ (obyektga yo'naltirilgan dasturlash) dastur funksionalligi sinflardan va ular asosida yaratilgan obyektlardan foydalanishga bog'langan dasturlash paradigmasiga ishora qiladi.

Bitta sinf ta'rifi yordamida bir nechta obyekt yaratish mumkin. Avval aytib o'tilganidek, obyektlar mustaqildir. Bitta obyektga kiritilgan o'zgarishlar odatda xuddi shu sinfni ifodalovchi boshqa obyektlarga ta'sir qilmaydi. Har bir obyekt o'zining noyob ma'lumot attribute (atribut)lari to'plamiga ega. Sinf va obyekt munosabatining quyidagi soddalashtirilgan ko'rinishini ko'rib chiqish foydali bo'lishi mumkin:

* sinf o'zgaruvchilarni aniqlaydi
* obyekt yaratilganda, bu o'zgaruvchilarga qiymatlar tayinlanadi

Shunday qilib, kasr sonning suratiga va maxrajiga murojaat qilish uchun `Fraction` turidagi obyektdan foydalanishimiz mumkin:

```python
from fractions import Fraction

number = Fraction(2,5)

# Print the numerator
print(number.numerator)

# ...and the denominator
print(number.denominator)
```

<sample-output>

2
5

</sample-output>

`Fraction` sinfi ta'rifi `numerator` va `denominator` o'zgaruvchilarining e'lonlarini o'z ichiga oladi. Sinf asosida yaratilgan har bir obyekt bu o'zgaruvchilarga tayinlangan o'ziga xos qiymatlarga ega.

Xuddi shunday, `date` sinfi asosida yaratilgan obyektlarning har biri sananing yili, oyi va kuni uchun o'zining noyob qiymatlarini o'z ichiga oladi:

```python
from datetime import date

xmas_eve = date(2020, 12, 24)
midsummer = date(2020, 6, 20)

# print only the month attribute of both objects
print(xmas_eve.month)
print(midsummer.month)
```

<sample-output>

12
6

</sample-output>

`date` sinfi ta'rifi `year`, `month` va `day` o'zgaruvchilarining e'lonlarini o'z ichiga oladi. Sinf asosida yangi `date` obyekti yaratilganda, bu o'zgaruvchilarga qiymatlar tayinlanadi. Har bir obyekt bu o'zgaruvchilarga tayinlangan o'zining noyob qiymatlariga ega.

## Obyektlar bilan ishlaydigan funksiyalar

Obyektni funksiyaga argument sifatida berish sizga endi tanish bo'lishi kerak, chunki biz buni shu kursda hozirgacha ko'p marta qilganmiz. Keling, quyidagi misolni ko'rib chiqaylik. Bu yerda argument sifatida berilgan `date` obyekti dam olish kuniga to'g'ri kelishini tekshiradigan funksiya bor:

```python
def is_it_weekend(my_date: date):
    weekday = my_date.isoweekday()
    return weekday == 6 or weekday == 7
```

Bu funksiya `date` sinfi ta'rifida aniqlangan [isoweekday](https://docs.python.org/3/library/datetime.html#datetime.date.isoweekday) metodidan foydalanadi va butun son qaytaradi: berilgan sana dushanba bo'lsa 1, seshanba bo'lsa 2 va hokazo.

Yuqoridagi funksiyadan quyidagicha foydalanishingiz mumkin:

```python
xmas_eve = date(2020, 12, 24)
midsummer = date(2020, 6, 20)

print(is_it_weekend(xmas_eve))
print(is_it_weekend(midsummer))
```

<sample-output>

False
True

</sample-output>

## Metodlar va o'zgaruvchilar

`date` turidagi obyekt bilan ishlaganda, obyekt ichidagi o'zgaruvchilarga murojaat qilish usuli obyektlarga biriktirilgan metodlardan foydalanish usulidan biroz farq qilishini sezishingiz mumkin:

```python
my_date = date(2020, 12, 24)

# calling a method
weekday = my_date.isoweekday()

# accessing a variable
my_month = my_date.month

print("The day of the week:", weekday)
print("The month:", my_month)
```

<sample-output>

The day of the week: 4
The month: 12

</sample-output>

Sana to'g'ri keladigan hafta kuniga `isoweekday` _metodi_ orqali erishish mumkin:

```python
weekday = my_date.isoweekday()
```

Bu metod chaqiruvi, shuning uchun metod nomidan keyin qavslar bor. Qavslarni tushirib qoldirish xatoga olib kelmaydi, ammo natijalar g'alati bo'ladi:

```python
weekday =  my_date.isoweekday
print("The day of the week:", weekday)
```

<sample-output>

The day of the week: <built-in method isoweekday of datetime.date object at 0x10ed66450>

</sample-output>

`date` obyektining oyi o'zgaruvchi, shuning uchun biriktirilgan qiymatga _havola_ orqali murojaat qilish mumkin.

```python
my_month = my_date.month
```

E'tibor bering, bu yerda _qavslar yo'q_. Qavslarni qo'shish xatoga _olib keladi_:

```python
my_month = my_date.month()
```

<sample-output>

Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: 'int' object is not callable

</sample-output>

<programming-exercise name='List of years' tmcname='part08-03_list_years'>

Iltimos, argument sifatida `date` turidagi obyektlar ro'yxatini qabul qiladigan `list_years(dates: list)` nomli function yozing. Funksiya asl ro'yxatdagi _yillarni xronologik tartibda_, eng erta yildan eng kechgacha o'z ichiga olgan yangi ro'yxatni qaytarishi kerak.

Funksiyaning ishlashiga misol:

```python
date1 = date(2019, 2, 3)
date2 = date(2006, 10, 10)
date3 = date(1993, 5, 9)

years = list_years([date1, date2, date3])
print(years)
```

<sample-output>

[1993, 2006, 2019]

</sample-output>

</programming-exercise>


<programming-exercise name='Shopping list' tmcname='part08-04_shopping_list'>

Mashq shablonida xaridlar ro'yxatini modellashtirish uchun ishlatilishi mumkin bo'lgan oldindan aniqlangan `ShoppingList` sinfi bor. Vazifangiz sinf ta'rifiga metod qo'shishdir. Allaqachon aniqlangan metodlarni o'zgartirish shart emas.

Aytaylik, bizda `shopping_list` nomli o'zgaruvchida havola qilingan `ShoppingList` obyekti bor, bu obyekt bilan quyidagi metodlar yordamida ishlash mumkin:

```python

print(shopping_list.number_of_items())
print(shopping_list.item(1))
print(shopping_list.amount(1))
print(shopping_list.item(2))
print(shopping_list.amount(2))

```

<sample-output>

2
Bananas
4
Milk
1

</sample-output>

Buni ham qilishimiz mumkin:

```python
# the items on the shopping list are indexed from 1
for i in range(1, shopping_list.number_of_items()+1):
    item = shopping_list.item(i)
    amount = shopping_list.amount(i)
    print(f"{item}: {amount} units")
```


<sample-output>

Bananas 4 units
Milk 1 units

</sample-output>

Ko'rib turganingizdek, `ShoppingList` oddiy ro'yxatga biroz o'xshab ishlaydi, ammo unga ShoppingList sinfi taqdim etgan metodlar orqali murojaat qilinadi. Oddiy Python ro'yxatlaridan farqli o'laroq, indekslash 0 dan emas, 1 dan boshlanadi.

Iltimos, argument sifatida `ShoppingList` turidagi obyektni qabul qiladigan `total_units(my_list: ShoppingList)` nomli function yozing. Funksiya keltirilgan birliklarning umumiy sonini hisoblashi va qiymatni qaytarishi kerak.

Funksiyangizni testlash uchun quyidagi koddan foydalanishingiz mumkin:

```python
if __name__ == "__main__":
    my_list = ShoppingList()
    my_list.add("bananas", 10)
    my_list.add("apples", 5)
    my_list.add("pineapple", 1)

    print(total_units(my_list))
```

<sample-output>

16

</sample-output>

**Diqqat:** `ShoppingList` sinfining ta'rifi mashq shablonida allaqachon mavjud. Uni import qilish uchun `import` operatoridan foydalanish shart emas, yuqoridagi Python standart kutubxonasi sinflari `Fraction` va `date` misollaridan farqli o'laroq.

</programming-exercise>
