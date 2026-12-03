---
path: '/part-2/3-combining-conditions'
title: 'Shartlarni birlashtirish'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz shartlarda `and`, `or` va `not` operator (operator)laridan foydalanishni bilib olasiz
- Siz ichma-ich joylashgan shartli operator (conditional statement)larni yoza olasiz

</text-box>

## Mantiqiy operatorlar

Shartlarni `and` va `or` mantiqiy operator-lari bilan birlashtirish mumkin. `and` operator-i barcha berilgan shartlar bir vaqtning o'zida rost bo'lishi kerakligini belgilaydi. `or` operator-i berilgan shartlardan kamida bittasi rost bo'lishi kerakligini belgilaydi.

Masalan, `number >= 5 and number <= 8` sharti `number` bir vaqtning o'zida kamida 5 va ko'pi bilan 8 bo'lishi kerakligini belgilaydi. Ya'ni, u 5 bilan 8 orasida bo'lishi kerak.

```python
number = int(input("Please type in a number: "))
if number >= 5 and number <= 8:
    print("The number is between 5 and 8")
```

Shu bilan birga, `number < 5 or number > 8` sharti `number` yo 5 dan kichik, yo 8 dan katta bo'lishi kerakligini belgilaydi. Ya'ni, u 5 dan 8 gacha oraliqda bo'lmasligi kerak.

```python
number = int(input("Please type in a number: "))
if number < 5 or number > 8:
    print("The number is not within the range of 5 to 8")
```

Quyidagi rostlik jadvalida bu operator-larning turli vaziyatlardagi xatti-harakati ko'rsatilgan:

a     | b     | a and b | a or b |
:----:|:-----:|:-------:|:------:|
False | False | False   | False  |
True  | False | False   | True   |
False | True  | False   | True   |
True  | True  | True    | True   |

Ba'zan nimadir rost _emasligini_ bilish kerak bo'ladi. `not` operator-i shartni inkor qiladi:

a     | not a
:----:|:----:
True  | False
False | True

5 dan 8 gacha oraliq _chiqarib tashlangan_ yuqoridagi misolni mana bunday ham dasturlash mumkin:

```python
number = int(input("Please type in a number: "))
if not (number >= 5 and number <= 8):
    print("The number is not within the range of 5 to 8")
```

Ayniqsa dasturlashda mantiqiy operator-lar ko'pincha _Boolean operator-lar_ deb ataladi.

<text-box variant='hint' name="Soddalashtirilgan birlashtirilgan shartlar">

`x >= a and x <= b` sharti `x` soni `a` dan `b` gacha oraliqqa tushishini tekshirishning juda keng tarqalgan usulidir. Bunday tuzilishdagi expression (ifoda) ko'pchilik dasturlash tillarida xuddi shunday ishlaydi.

Python shartlarni birlashtirishning soddalashtirilgan yozuvini ham ruxsat etadi: `a <= x <= b` `and` yordamidagi uzunroq variant bilan bir xil natijaga erishadi. Bu qisqaroq yozuv matematikadan tanishroq bo'lishi mumkin, lekin Python dasturlashda keng ishlatilmaydi, ehtimol shunga o'xshash qisqartmaga ega boshqa dasturlash tillari juda kam bo'lgani uchundir.

</text-box>

## Shartlarni birlashtirish va zanjirlash

Quyidagi dastur foydalanuvchidan to'rtta son kiritishni so'raydi. Keyin u bir nechta shart yordamida to'rttadan qaysi biri eng katta ekanini aniqlaydi:

```python
n1 = int(input("Number 1: "))
n2 = int(input("Number 2: "))
n3 = int(input("Number 3: "))
n4 = int(input("Number 4: "))

if n1 > n2 and n1 > n3 and n1 > n4:
    greatest = n1
elif n2 > n3 and n2 > n4:
    greatest = n2
elif n3 > n4:
    greatest = n3
else:
    greatest = n4

print(f" {greatest} is the greatest of the numbers.")
```

<sample-output>

Number 1: **2**
Number 2: **4**
Number 3: **1**
Number 4: **1**
4 is the greatest of the numbers.

</sample-output>

Yuqoridagi misolda birinchi `n1 > n2 and n1 > n3 and n1 > n4` sharti faqat ichidagi uchala shart ham rost bo'lgandagina rost bo'ladi.

<in-browser-programming-exercise name="Yoshni tekshirish" tmcname="part02-08_age_check">

Iltimos, foydalanuvchining yoshini so'raydigan dastur yozing. Agar yosh ishonarli bo'lmasa, ya'ni 5 dan kichik yoki haqiqiy inson yoshi bo'la olmaydigan narsa bo'lsa, dastur izoh chop etishi kerak.

Har bir holatda qaysi izoh mos kelishini aniqlash uchun quyidagi kutilgan xatti-harakat misollarini ko'rib chiqing.

<sample-output>

What is your age? **13**
Ok, you're 13 years old

</sample-output>

<sample-output>

What is your age? **2**
I suspect you can't write quite yet...

</sample-output>

<sample-output>

What is your age? **-4**
That must be a mistake

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Jiyanlar" tmcname="part02-09_nephews">

Iltimos, foydalanuvchining ismini so'raydigan dastur yozing. Agar ism Huey, Dewey yoki Louie bo'lsa, dastur foydalanuvchini Donald Dakning jiyanlaridan biri sifatida tanishi kerak.

Xuddi shunday, agar ism Morty yoki Ferdie bo'lsa, dastur foydalanuvchini Mikki Sichqonchaning jiyanlaridan biri sifatida tanishi kerak.

Ba'zi misollar:

<sample-output>

Please type in your name: **Morty**
I think you might be one of Mickey Mouse's nephews.

</sample-output>

<sample-output>

Please type in your name: **Huey**
I think you might be one of Donald Duck's nephews.

</sample-output>

<sample-output>

Please type in your name: **Ken**
You're not a nephew of any character I know of.

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Baholar va ballar" tmcname="part02-10_grades_and_points">

Quyidagi jadvalda ma'lum bir universitet kursidagi baho chegaralari ko'rsatilgan. Iltimos, olingan ballar miqdorini so'raydigan va keyin jadvalga muvofiq erishilgan bahoni chop etadigan dastur yozing.

ball   | baho
:--:|:----:
< 0 |  impossible!
0-49 | fail
50-59 | 1
60-69 | 2
70-79 | 3
80-89| 4
90-100 | 5
\> 100 |  impossible!

Ba'zi misollar:

<sample-output>

How many points [0-100]: **37**
Grade: fail

</sample-output>

<sample-output>

How many points [0-100]: **76**
Grade: 3

</sample-output>

<sample-output>

How many points [0-100]: **-3**
Grade: impossible!

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="FizzBuzz" tmcname="part02-11_fizzbuzz">

Iltimos, foydalanuvchidan butun son so'raydigan dastur yozing. Agar son uchga bo'linsa, dastur Fizz chop etishi kerak. Agar son beshga bo'linsa, dastur Buzz chop etishi kerak. Agar son ham uchga, ham beshga bo'linsa, dastur FizzBuzz chop etishi kerak.

Kutilgan xatti-harakatning ba'zi misollari:

<sample-output>

Number: **9**
Fizz

</sample-output>

<sample-output>

Number: **7**

</sample-output>

<sample-output>

Number: **20**
Buzz

</sample-output>

<sample-output>

Number: **45**
FizzBuzz

</sample-output>

</in-browser-programming-exercise>

## Ichma-ich shartli operatorlar

Shartli operator-lar boshqa shartli operator-lar ichiga ham joylashtirilishi mumkin. Masalan, quyidagi dastur sonning noldan katta ekanini, keyin esa toq yoki juftligini tekshiradi:

```python
number = int(input("Please type in a number: "))

if number > 0:
    if number % 2 == 0:
        print("The number is even")
    else:
        print("The number is odd")
else:
    print("The number is negative or zero")
```

Bu dasturning o'zini qanday tutishiga ba'zi misollar:

<sample-output>

Please type in a number: **3**
The number is odd

Please type in a number: **18**
The number is even

Please type in a number: **-4**
The number is negative or zero

</sample-output>

Ichma-ich shartli operator-larda chekinishlarni to'g'ri qo'yish juda muhim. Chekinishlar qaysi tarmoqlar o'zaro bog'langanini belgilaydi. Masalan, bir xil miqdordagi bo'sh joyga ega `if` tarmog'i va `else` tarmog'i bir xil shartli operator-ning tarmoqlari deb aniqlanadi.

Xuddi shu natijaga ko'pincha ichma-ich shartli operator-lar yoki mantiqiy operator-lar bilan birlashtirilgan shartlar yordamida erishish mumkin. Quyidagi misol yuqoridagi misoldan funksional jihatdan farq qilmaydi, ya'ni bir xil kiritishlarda aynan bir xil narsalarni chop etadi:

```python
number = int(input("Please type in a number: "))

if number > 0 and number % 2 == 0:
    print("The number is even")
elif number > 0 and number % 2 != 0:
    print("The number is odd")
else:
    print("The number is negative or zero")
```

Yondashuvlarning hech biri o'z-o'zidan boshqasidan yaxshiroq emas, lekin turli vaziyatlarda biri yoki boshqasi mantiqiyroq tuyulishi mumkin. Aynan shu misolda ko'pchilik ichma-ich joylashtirilgan birinchi versiyani tushunarliroq deb hisoblaydi.

<in-browser-programming-exercise name="Kabisa yili" tmcname="part02-12_leap_year">

Odatda to'rtga bo'linadigan har qanday yil kabisa yilidir. Biroq, agar yil bundan tashqari 100 ga ham bo'linsa, u faqat 400 ga ham bo'linsagina kabisa yili bo'ladi.

Iltimos, foydalanuvchidan yilni so'raydigan va keyin bu yil kabisa yili yoki emasligini chop etadigan dastur yozing.

Ba'zi misollar:

<sample-output>

Please type in a year: **2011**
That year is not a leap year.

</sample-output>

<sample-output>

Please type in a year: **2020**
That year is a leap year.

</sample-output>

<sample-output>

Please type in a year: **1800**
That year is not a leap year.

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Alifbo bo'yicha o'rtadagisi" tmcname="part02-13_alphabetically_in_the_middle">

Iltimos, foydalanuvchidan uchta harf so'raydigan dastur yozing. Keyin dastur harflar alifbo tartibida joylashtirilganda o'rtada bo'ladigan harfni chop etishi kerak.

Harflar yo hammasi bosh harf, yo hammasi kichik harf bo'ladi deb hisoblashingiz mumkin.

Kutilgan xatti-harakatning ba'zi misollari:

<sample-output>

1st letter: x
2nd letter: c
3rd letter: p
The letter in the middle is p

</sample-output>

<sample-output>

1st letter: C
2nd letter: B
3rd letter: A
The letter in the middle is B

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Sovg'a solig'i kalkulyatori" tmcname="part02-14_gift_tax_calculator"  height="500px">

Ba'zilar soliq to'lash finlarni xursand qiladi deydi, keling, baxt siri Finlyandiya soliq kodeksida belgilangan soliqlardan birida yashiringanmi, ko'rib chiqamiz. 

[Finlyandiya Soliq ma'muriyatiga ko'ra](https://www.vero.fi/en/individuals/property/gifts/), sovg'a bu mulkni boshqa shaxsga hech qanday kompensatsiya yoki to'lovsiz topshirishdir. Agar bir xil sovg'a beruvchidan 3 yil davomida olingan sovg'alarning umumiy qiymati €5,000 yoki undan ko'p bo'lsa, siz sovg'a solig'ini to'lashingiz kerak.

Sovg'a yaqin qarindosh yoki oila a'zosidan olinganda, to'lanadigan soliq miqdori quyidagi jadval bilan belgilanadi, u [shu veb-saytda](https://www.vero.fi/en/individuals/property/gifts/gift-tax-calculator/) ham mavjud:

Sovg'a qiymati | Quyi chegaradagi soliq | Oshgan qism uchun soliq stavkasi (%)
:------------:|:----------------------:|:-----------------------------------:
5 000 — 25 000 |        100     |       8
25 000 — 55 000	|       1 700   |	10
55 000 — 200 000 |      4 700	|       12
200 000 — 1 000 000 |   22 100  |	15
1 000 000 —	|       142 100 |	17

Demak, 6 000 yevrolik sovg'a uchun oluvchi 180 yevro soliq to'laydi (100 + (6 000 - 5 000) * 0.08). Xuddi shunday, 75 000 yevrolik sovg'a uchun oluvchi 7 100 yevro soliq to'laydi (4 700 + (75 000 - 55 000) * 0.12).

Iltimos, yaqin qarindoshdan olingan sovg'a uchun to'g'ri soliq miqdorini hisoblaydigan dastur yozing. Nima kutilayotganini ko'rish uchun quyidagi misollarni ko'rib chiqing. Kiritilgan qiymatlarda minglik ajratgichlar yo'qligiga e'tibor bering - kiritilgan sonlarda bo'sh joylar yoki boshqa minglik ajratgichlar bo'lmaydi deb hisoblashingiz mumkin, chunki biz hali ularni qayta ishlashni ko'rib chiqmadik.

<sample-output>

Value of gift: **3500**
No tax!

</sample-output>

<sample-output>

Value of gift: **5000**
Amount of tax: 100.0 euros

</sample-output>

<sample-output>

Value of gift: **27500**
Amount of tax: 1950.0 euros

</sample-output>

</in-browser-programming-exercise>

<!--

A quiz to review the contents of this section:

<quiz id="6bfd7e0d-2998-5697-80dc-418703fabbbf"></quiz>

-->
