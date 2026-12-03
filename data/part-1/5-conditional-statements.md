---
path: "/part-1/5-conditional-statements"
title: "Shartli operatorlar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz dasturlashda oddiy conditional statement (shartli operator)dan foydalana olasiz
- Siz Boolean qiymati (mantiqiy qiymat) nima ekanini bilib olasiz
- Siz shartlarni taqqoslash operator-lari yordamida ifodalay olasiz

</text-box>

Hozirgacha biz yozgan har bir dastur qatorma-qator, tartib bilan bajarildi. Dastur har safar ishga tushirilganda kodning har bir qatorini bajarish o'rniga, dasturning faqat ma'lum vaziyatlardagina bajariladigan qismlarini yaratish ko'pincha foydali bo'ladi.

Masalan, quyidagi kod foydalanuvchi voyaga yetgan yoki yetmaganini tekshiradi:

```python
age = int(input("How old are you? "))

if age > 17:
    print("You are of age!")
    print("Here's a copy of GTA6 for you.")

print("Next customer, please!")
```

Foydalanuvchi 17 yoshdan katta bo'lganda, dasturning bajarilishi mana bunday ko'rinadi:

<sample-output>

How old are you? **18**
You are of age!
Here's a copy of GTA6 for you.
Next customer, please!

</sample-output>

Agar foydalanuvchi 17 yoshda yoki undan kichik bo'lsa, faqat mana bu chop etiladi:

<sample-output>

How old are you? **16**
Next customer, please!

</sample-output>

Bu misollar kiritilgan qiymat dasturning qaysi qismlari bajarilishiga ta'sir qilishini ko'rsatadi. Dasturda _shartli operator_ (conditional statement) bor, uning kod bloki faqat operator-dagi shart (condition) rost bo'lgandagina bajariladi.

<img src="1_5_1.png">

Shartli operator-da `if` kalit so'zidan keyin _shart_ keladi, masalan ikki qiymatni taqqoslash. Shu sarlavha qatoridan keyingi kod bloki faqat shart rost bo'lgandagina bajariladi.

`if` sarlavhasidan keyingi ikki nuqta belgisiga e'tibor bering. Quyidagi kodda ikki nuqta yo'q:

```python
age = 10

# no colon at the end of the following line
if age > 17
    print("You are of age.")
```

Bajarilganda bu xatoga (error) olib keladi:

<sample-output>
<pre>
File "program.py", line 3
  if age > 17
            ^
SyntaxError: invalid syntax
</pre>
</sample-output>

## Taqqoslash operatorlari

Shartlar odatda ikki qiymatni taqqoslashdan iborat bo'ladi. Mana Python-da ishlatiladigan eng keng tarqalgan taqqoslash operator-lari jadvali:

| Operator | Vazifasi        | Misol    |
|:--------:|----------------|----------|
| `==`     | Teng           | `a == b` |
| `!=`     | Teng emas      | `a != b` |
| `>`      | Katta          | `a > b`  |
| `>=`     | Katta yoki teng | `a >= b` |
| `<`      | Kichik         | `a < b`  |
| `<=`     | Kichik yoki teng    | `a <= b` |

Keling, foydalanuvchi kiritgan son manfiy, musbat yoki nolga tengligiga qarab turli narsalarni chop etadigan dasturni ko'rib chiqamiz:

```python
number = int(input("Please type in a number: "))

if number < 0:
    print("The number is negative.")

if number > 0:
    print("The number is positive.")

if number == 0:
    print("The number is zero.")
```

Dasturning uchta turli kiritishda qanday ishlashiga misollar:

<sample-output>

Please type in a number: **15**
The number is positive.

</sample-output>

<sample-output>

Please type in a number: **-18**
The number is negative.

</sample-output>

<sample-output>

Please type in a number: **0**
The number is zero.

</sample-output>

## Indentatsiya (chekinish)

Agar blokdagi kodning har bir qatori bir xil _chekinish_ (indentation) bilan yozilgan bo'lsa, Python kod bloki shartli operator-ning bir qismi ekanini taniydi. Ya'ni, kod blokidagi har bir qator boshida ozgina bo'sh joy bo'lishi kerak. Har bir qatorda bo'sh joy miqdori bir xil bo'lishi kerak.

Masalan:

````python
password = input("Please type in a password: ")

if password == "kittycat":
    print("You knew the password!")
    print("You must be either the intended user...")
    print("...or quite an accomplished hacker.")

print("The program has finished its execution. Thanks and bye!")
````

Belgilangan miqdordagi bo'sh joy qo'yish uchun _tabulator_ so'zining qisqartmasi bo'lgan Tab tugmasidan foydalanishingiz mumkin.

<img src="1_5_keyboard.png">

Ko'plab matn muharrirlari ikki nuqta belgisidan keyin Enter tugmasi bosilganda keyingi qatorni avtomatik ravishda chekintiradi. Chekintirilgan kod blokini tugatmoqchi bo'lsangiz, qator boshiga qaytish uchun `Backspace` tugmasidan foydalanishingiz mumkin.

<img src="1_5_keyboard2.png">
<small><center>
Klaviatura rasmlari manbasi:
 <a href="https://pixabay.com/users/Clker-Free-Vector-Images-3736/?utm_source=link-attribution&amp;utm_medium=referral&amp;utm_campaign=image&amp;utm_content=311803">Clker-Free-Vector-Images</a>, <a href="https://pixabay.com/?utm_source=link-attribution&amp;utm_medium=referral&amp;utm_campaign=image&amp;utm_content=311803">Pixabay</a>
</center></small>

<in-browser-programming-exercise name="Orwell" tmcname="part01-21_orwell">

Iltimos, foydalanuvchidan butun son so'raydigan dastur yozing. Agar son aynan 1984 bo'lsa, dastur "Orwell" chop etishi kerak, aks holda hech narsa qilmasligi kerak.

<sample-output>

Please type in a number: **2020**

</sample-output>

<sample-output>

Please type in a number: **1984**
Orwell

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Absolyut qiymat" tmcname="part01-22_absolute_value">

Iltimos, foydalanuvchidan butun son so'raydigan dastur yozing. Agar son noldan kichik bo'lsa, dastur sonni -1 ga ko'paytirib chop etishi kerak. Aks holda dastur sonni o'zgarishsiz chop etadi. Iltimos, quyida kutilgan xatti-harakat misollarini ko'rib chiqing.

<sample-output>

Please type in a number: **-7**
The absolute value of this number is 7

</sample-output>

<sample-output>

Please type in a number: **1**
The absolute value of this number is 1

</sample-output>

<sample-output>

Please type in a number: **-99**
The absolute value of this number is 99

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Sho'rva bormi yoki yo'qmi" tmcname="part01-23_soup_or_no_soup">

Iltimos, foydalanuvchining ismini so'raydigan dastur yozing. Agar ism "Jerry" dan boshqa har qanday ism bo'lsa, dastur porsiyalar sonini so'raydi va umumiy narxni chop etadi. Bitta porsiyaning narxi 5.90.

Dasturning bajarilishiga ikkita misol:

<sample-output>

Please tell me your name: **Kramer**
How many portions of soup? **2**
The total cost is 11.8
Next please!

</sample-output>

<sample-output>

Please tell me your name: **Jerry**
Next please!

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Kattalik tartibi" tmcname="part01-24_order_of_magnitude">

Iltimos, foydalanuvchidan butun son so'raydigan dastur yozing. Keyin dastur quyidagi misollarga muvofiq sonning kattalik tartibini chop etishi kerak.

<sample-output>

Please type in a number: **950**
This number is smaller than 1000
Thank you!

</sample-output>

<sample-output>

Please type in a number: **59**
This number is smaller than 1000
This number is smaller than 100
Thank you!

</sample-output>

<sample-output>

Please type in a number: **2**
This number is smaller than 1000
This number is smaller than 100
This number is smaller than 10
Thank you!

</sample-output>

<sample-output>

Please type in a number: **1123**
Thank you!

</sample-output>


</in-browser-programming-exercise>


## Mantiqiy qiymatlar va mantiqiy ifodalar

Shartli operator-da ishlatiladigan har qanday shart haqiqiylik qiymatiga, ya'ni rost yoki yolg'onga olib keladi. Masalan, `a < 5` sharti `a` 5 dan kichik bo'lsa rost, `a` 5 ga teng yoki undan katta bo'lsa yolg'on bo'ladi.

Bunday qiymatlar ko'pincha ingliz matematigi Jorj Bul sharafiga _Boolean_ qiymatlar deb ataladi. Python-da ular `bool` ma'lumot turi bilan ishlanadi. `bool` turidagi variable (o'zgaruvchi)lar faqat ikki qiymatga ega bo'lishi mumkin: `True` yoki `False`.

Boolean qiymatga olib keladigan har qanday kod parchasi _Boolean expression_ (mantiqiy ifoda) deb ataladi. Masalan, shartli operator-dagi shart har doim Boolean expression hisoblanadi va _shart_ hamda _Boolean expression_ so'zlari ko'pincha bir-birining o'rnida ishlatilishi mumkin.

Boolean expression natijasini har qanday sonli hisob-kitob natijasi kabi variable-da saqlash mumkin:

```python
a = 3
condition = a < 5
print(condition)
if condition:
    print("a is less than 5")
```

<sample-output>

True
a is less than 5

</sample-output>

Python-ning `True` va `False` kalit so'zlaridan to'g'ridan-to'g'ri ham foydalanish mumkin. Quyidagi misolda `print` buyrug'i har safar bajariladi, chunki shartning qiymati `True`:

```python
condition = True
if condition:
    print("This is printed every time.")
```

<sample-output>

This is printed every time.

</sample-output>

Bunday dastur unchalik foydali emas, lekin kursning keyingi qismida Boolean variable-lar juda qo'l kelgan misollarni ko'rasiz.

<in-browser-programming-exercise name="Kalkulyator" tmcname="part01-25_calculator">

Iltimos, foydalanuvchidan ikkita son va amalni so'raydigan dastur yozing. Agar amal _add_, _multiply_ yoki _subtract_ bo'lsa, dastur berilgan sonlar bilan amal natijasini hisoblab chop etishi kerak. Agar foydalanuvchi boshqa narsa kiritsa, dastur hech narsa chop etmasligi kerak.

Kutilgan xatti-harakatning ba'zi misollari:

<sample-output>

Number 1: **10**
Number 2: **17**
Operation: **add**

10 + 17 = 27

</sample-output>

<sample-output>

Number 1: **4**
Number 2: **6**
Operation: **multiply**

4 * 6 = 24

</sample-output>

<sample-output>

Number 1: **4**
Number 2: **6**
Operation: **subtract**

4 - 6 = -2

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Haroratlar" tmcname="part01-26_temperatures">

Iltimos, foydalanuvchidan Farengeyt gradusida haroratni so'raydigan, keyin uni Selsiy gradusida chop etadigan dastur yozing. Agar aylantirilgan harorat nol Selsiy gradusidan pastga tushsa, dastur "Brr! It's cold in here!" ham chop etishi kerak.

Farengeyt gradusini Selsiy gradusiga aylantirish formulasini istalgan qidiruv tizimi yordamida osongina topish mumkin.

Kutilgan xatti-harakatning ikkita misoli:

<sample-output>

Please type in a temperature (F): **101**
101 degrees Fahrenheit equals 38.333333333333336 degrees Celsius

Please type in a temperature (F): **21**
21 degrees Fahrenheit equals -6.111111111111111 degrees Celsius
Brr! It's cold in here!

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Kunlik ish haqi" tmcname="part01-27_daily_wages">

Iltimos, soatbay ish haqi, ishlangan soatlar va hafta kunini so'raydigan dastur yozing. Keyin dastur kunlik ish haqini chop etishi kerak, u soatbay ish haqini ishlangan soatlarga ko'paytirishga teng, faqat yakshanba kunlari soatbay ish haqi ikki baravar bo'ladi.

<sample-output>

Hourly wage: **8.5**
Hours worked: **3**
Day of the week: **Monday**
Daily wages: 25.5 euros

</sample-output>

<sample-output>

Hourly wage: **12.5**
Hours worked: **10**
Day of the week: **Sunday**
Daily wages: 250.0 euros

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Sodiqlik bonusi" tmcname="part01-28_loyalty_bonus">

Bu dastur mijozning sodiqlik kartasida olinadigan yil oxiri bonusini hisoblaydi. Bonus quyidagi formula bilan hisoblanadi:

* Agar kartada yuz balldan kam bo'lsa, bonus 10 % bo'ladi
* Boshqa har qanday holatda bonus 15 % bo'ladi

Dastur mana bunday ishlashi kerak:

<sample-output>

How many points are on your card? **55**
Your bonus is 10 %
You now have 60.5 points

</sample-output>

Lekin dasturda muammo bor, shuning uchun ba'zi kiritishlarda u to'liq to'g'ri ishlamaydi:

<sample-output>

How many points are on your card? **95**
Your bonus is 10 %
Your bonus is 15 %
You now have 120.175 points

</sample-output>

Iltimos, dasturni shunday tuzatingki, har doim yo 10 %, yo 15 % bonus bo'lsin, lekin hech qachon ikkalasi birga bo'lmasin.

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Ertaga nima kiyish kerak" tmcname="part01-29_what_to_wear_tomorrow">

Iltimos, ertangi ob-havo prognozini so'raydigan va keyin ob-havoga mos kiyimni taklif qiladigan dastur yozing.

Agar harorat (Selsiy gradusida o'lchanadi) 20, 10 yoki 5 darajadan yuqori bo'lsa, shuningdek radarda yomg'ir bo'lsa, taklif o'zgarishi kerak.

Kutilgan xatti-harakatning ba'zi misollari:

<sample-output>

What is the weather forecast for tomorrow?
Temperature: **21**
Will it rain (yes/no): **no**
Wear jeans and a T-shirt

</sample-output>

<sample-output>

What is the weather forecast for tomorrow?
Temperature: **11**
Will it rain (yes/no): **no**
Wear jeans and a T-shirt
I recommend a jumper as well

</sample-output>

<sample-output>

What is the weather forecast for tomorrow?
Temperature: **7**
Will it rain (yes/no): **no**
Wear jeans and a T-shirt
I recommend a jumper as well
Take a jacket with you

</sample-output>

<sample-output>

What is the weather forecast for tomorrow?
Temperature: **3**
Will it rain (yes/no): **yes**
Wear jeans and a T-shirt
I recommend a jumper as well
Take a jacket with you
Make it a warm coat, actually
I think gloves are in order
Don't forget your umbrella!

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Kvadrat tenglamani yechish" tmcname="part01-30_quadratic_formula">

Python-ning `math` module (modul)ida sonning kvadrat ildizini hisoblaydigan `sqrt` funksiyasi bor. Undan mana bunday foydalanishingiz mumkin:

```python
from math import sqrt

print(sqrt(9))
```

Bu quyidagini chop etishi kerak

<sample-output>

3.0

</sample-output>

_Modul_ tushunchasiga va `import` operator-iga keyinroq qaytamiz. Hozircha `from math import sqrt` qatori dasturimizda `sqrt` funksiyasidan foydalanish imkonini berishini tushunish yetarli.

Iltimos, ax²+bx+c ko'rinishidagi kvadrat tenglamani yechadigan dastur yozing. Dastur a, b va c qiymatlarini so'raydi. Keyin u tenglamani yechish uchun kvadrat formuladan foydalanishi kerak. Python-ning `sqrt` funksiyasi bilan ifodalangan kvadrat formula quyidagicha:

x = (-b ± sqrt(b²-4ac))/(2a).

Tenglama har doim ikkita haqiqiy ildizga ega deb hisoblashingiz mumkin, shuning uchun yuqoridagi formula har doim ishlaydi.

Kutilgan xatti-harakatga misol:

<sample-output>

Value of a: **1**
Value of b: **2**
Value of c: **-8**

The roots are 2.0 and -4.0

</sample-output>

</in-browser-programming-exercise>

<!--

A quiz to review the contents of this section:

<quiz id="bc7e500f-a91e-5709-8ae6-34637ff01737"></quiz>

-->

Iltimos, ushbu hafta materiallari bo'yicha qisqa so'rovnomaga javob bering. So'rovnoma bitta mashq balliga teng.

<quiz id="9d55d599-eaf4-58c9-933f-7fc1b1f6962b"></quiz>
