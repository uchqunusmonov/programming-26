---
path: '/part-4/5-print-statement-formatting'
title: Print operatorini formatlash
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz `print` buyrug'i natijasini formatlash uchun argument (argument)-lardan qanday foydalanishni bilib olasiz
- Siz chiqarilayotgan matnni formatlash uchun f-string-lardan foydalana olasiz

</text-box>

Hozirgacha biz `print` buyrug'iga beriladigan argument-ni shakllantirishning uchta usulini o'rgandik.

Birinchisi — satrlar (string) uchun `+` operator (operator)i. U satr bo'laklarini oddiy tarzda birlashtirish imkonini beradi:

```python
name = "Mark"
age = 37
print("Hi " + name + " your age is " + str(age) + " years" )
```

Agar bo'laklardan birortasi satr bo'lmasa, bu usul ishlamaydi. Yuqoridagi misolda `age` variable (o'zgaruvchi)-si `str` function (funksiya)-si yordamida satrga aylantirilgan, chunki u integer (butun son) bo'lib, o'z holicha birlashtirib bo'lmaydi.

Ikkinchi usul — argument-ning har bir bo'lagini alohida argument deb hisoblab, ularni vergul bilan ajratishdir:

```python
print("Hi", name, "your age is", age, "years" )
```

Bu kod avvalgi variant bilan aynan bir xil natija beradi. `print` buyrug'i odatda har bir argument orasiga probel belgisini qo'shadi. Bu usulning afzalligi shundaki, bo'laklar turli turdagi bo'lishi mumkin, shuning uchun hech narsani satrga aylantirish shart emas.

Agar avtomatik qo'shiladigan probellarni olib tashlamoqchi bo'lsangiz, `sep` nomli maxsus argument-ni qo'shishingiz mumkin:

```python
print("Hi", name, "your age is", age, "years", sep="")
```

Bu quyidagini chiqaradi

<sample-output>

HiMarkyour age is37years

</sample-output>


`sep=""` argumenti _keyword argument (nomli argument)_ bo'lib, uning nomi _separator (ajratuvchi)_ so'zining qisqartmasidir. U boshqa argument-lar endi bo'sh satr bilan ajratilishini bildiradi. Ajratuvchini xohlagan satrga o'rnatishingiz mumkin. Masalan, har bir argument-ni alohida qatorga chiqarmoqchi bo'lsangiz, ajratuvchini yangi qator belgisi bo'lgan `"\n"` ga o'rnatishingiz mumkin:

```python
print("Hi", name, "your age is", age, "years", sep="\n")
```

<sample-output>

Hi
Mark
your age is
37
years

</sample-output>

Odatiy holda `print` buyrug'i doim yangi qator belgisi bilan tugaydi, ammo buni ham o'zgartirish mumkin. `end` nomli argument qator oxiriga nima qo'yilishini belgilaydi. `end`-ni bo'sh satrga o'rnatish chiqarilgan matn oxirida yangi qator belgisi bo'lmasligini anglatadi:

```python
print("Hi ", end="")
print("there!")
```

<sample-output>

Hi there!

</sample-output>

## f-strings

Satrlarni tayyorlashning uchinchi usuli — f-string-lar. Ism va yoshga oid avvalgi misol f-string-lar bilan quyidagicha ko'rinadi:

```python
name = "Erkki"
age = 39
print(f"Hi {name} your age is {age} years")
```

Hozirgacha biz faqat juda oddiy f-string-lardan foydalandik, lekin ular satr turidagi ma'lumotlarni formatlashda juda ko'p imkoniyatlar beradi. Eng keng tarqalgan holatlardan biri — floating point number (haqiqiy son) chiqarilganda o'nli kasr xonalari sonini belgilashdir. Odatiy holda bu son ancha katta bo'ladi:

```python
number = 1/3
print(f"The number is {number}")
```

<sample-output>

The number is 0.333333333333333

</sample-output>

Sonni qaysi formatda ko'rsatish kerakligini o'zgaruvchi ifodasining figurali qavslari ichida belgilash mumkin. Variable nomidan keyin ikki nuqta belgisi va _format specifier (format spetsifikatori)_ qo'shamiz:

```python
number = 1/3
print(f"The number is {number:.2f}")
```

```python
The number is 0.33
```

`.2f` format spetsifikatori 2 ta o'nli xona ko'rsatmoqchi ekanimizni bildiradi. Oxiridagi _f_ harfi variable `float` sifatida, ya'ni haqiqiy son sifatida ko'rsatilishini anglatadi.

Mana yana bir misol, unda biz chiqarilayotgan matnda variable uchun ajratilgan bo'sh joy miqdorini belgilaymiz. `name` variable-i natijaviy satrga ikki marta qo'shilgan, ikkala safar ham unga 15 belgilik joy ajratilgan. Avval ismlar chapga tekislangan, keyin esa o'ngga tekislangan:

```python
names =  [ "Steve", "Jean", "Katherine", "Paul" ]
for name in names:
  print(f"{name:15} centre {name:>15}")
```

```python
Steve           centre           Steve
Jean            centre            Jean
Katherine       centre       Katherine
Paul            centre            Paul
```

f-string-lardan foydalanish faqat `print` buyruqlari bilan cheklanmaydi. Ularni variable-larga tayinlash va boshqa satrlar bilan birlashtirish mumkin:

```python
name = "Larry"
age = 48
city = "Palo Alto"
greeting = f"Hi {name}, you are {age} years of age"
print(greeting + f", and you live in {city}")
```

<sample-output>

Hi Larry, you are 48 years of age, and you live in Palo Alto

</sample-output>

f-string-ni figurali qavslar ichidagi "argument-lar" asosida oddiy satr yaratadigan o'ziga xos function deb tasavvur qilishingiz mumkin.

<programming-exercise name='Butun sonlardan satrlarga' tmcname='part04-32_integers_to_strings'>

Iltimos, `formatted` nomli function yozing. U argument sifatida haqiqiy sonlar ro'yxati (list)ni oladi. Function yangi list qaytaradi, unda asl list-ning har bir elementi satr formatida, ikki xonali o'nli kasrgacha yaxlitlangan holda bo'ladi. List elementlarining tartibi o'zgarmasligi kerak.

_Maslahat: haqiqiy sonlarni mos satrlarga formatlash uchun f-string-lardan foydalaning._

Kutilayotgan natijaga misol:

```python
my_list = [1.234, 0.3333, 0.11111, 3.446]
new_list = formatted(my_list)
print(new_list)
```

<sample-output>

['1.23', '0.33', '0.11', '3.45']

</sample-output>

</programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="90d650f3-fde1-5132-ade9-73f3b4bf6189"></quiz>
-->
