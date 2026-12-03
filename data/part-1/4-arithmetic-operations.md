---
path: "/part-1/4-arithmetic-operations"
title: "Arifmetik amallar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz variable (o'zgaruvchi)lardan turli arifmetik amallarda foydalana olasiz
- Siz foydalanuvchi kiritgan ma'lumotdagi sonlar bilan qanday ishlashni bilib olasiz
- Siz qiymatlarni boshqa asosiy ma'lumot turlariga qanday aylantirishni bilib olasiz

</text-box>

Oldingi bo'limlarda siz oddiy arifmetika bilan misollarni ko'rdingiz. Quyidagi jadvalda Python-dagi eng keng tarqalgan arifmetik operator (operator)lar misollar bilan ko'rsatilgan:

| Operator      | Vazifasi      | Misol        | Natija |
|:-------------:|---------------|--------------|-------|
| `+`           | Qo'shish      | `2 + 4`      |`6`    |
| `-`           | Ayirish       | `10 - 2.5`   |`7.5`  |
| `*`           | Ko'paytirish  | `-2 * 123`  |`-246` |
| `/`           | Bo'lish (natija haqiqiy son) | `9 / 2`     | `4.5` |
| `//`          | Bo'lish (natija butun son)              | `9 // 2`    | `4`   |
| `%`           | Bo'lishdan qoldiq        | `9 % 2`      |`1`    |
| `**`          | Darajaga ko'tarish | `2 ** 3`    |`8`    |

Amallar tartibi matematikadan tanish: avval darajaga ko'tarish, keyin ko'paytirish va bo'lish, oxirida qo'shish va ayirish hisoblanadi. Tartibni qavslar yordamida o'zgartirish mumkin.

Masalan, mana bu kod parchasi

```python
print(2 + 3 * 3)
print((2 + 3) * 3)
```

quyidagini chop etadi

<sample-output>

11
15

</sample-output>

## Operand-lar, operator-lar va ma'lumot turlari

Hisob-kitob odatda *operand*lar va *operator*lardan iborat bo'ladi:

<img src="1_4_1.png">

Operand-ning ma'lumot turi odatda natijaning ma'lumot turini belgilaydi: agar ikkita integer (butun son) qo'shilsa, natija ham integer bo'ladi. Agar bitta floating point number (haqiqiy son)dan boshqa floating point number ayirilsa, natija floating point number bo'ladi. Aslida, agar expression (ifoda)dagi operand-lardan bittasi ham floating point number bo'lsa, boshqa operand-lardan qat'i nazar, natija ham floating point number bo'ladi.

Bo'lish `/` bu qoidadan istisno. Uning natijasi operand-lar integer bo'lsa ham floating point number bo'ladi. Masalan, `1 / 5` natijasi floating point number `0.2` bo'ladi.

Misol:

```python
height = 172.5
weight = 68.55

# the Body Mass Index, or BMI, is calculated by dividing body mass with the square of height
# height is converted into metres in the formula
bmi = weight / (height / 100) ** 2

print(f"The BMI is {bmi}")
```

Bu dastur quyidagini chop etadi:

<sample-output>

The BMI is 23.037177063642087

</sample-output>

E'tibor bering, Python-da butun songa bo'lish operator-i `//` ham bor. Agar operand-lar integer bo'lsa, u integer hosil qiladi. Natija eng yaqin butun songa pastga yaxlitlanadi. Masalan, bu dastur

```python
x = 3
y = 2

print(f"/ operator {x/y}")
print(f"// operator {x//y}")
```

quyidagini chop etadi

<sample-output>

/ operator 1.5
// operator 1

</sample-output>

## Kiritish sifatida sonlar

Biz foydalanuvchidan string (satr)larni o'qish uchun `input` buyrug'idan allaqachon foydalandik. Xuddi shu function (funksiya) sonlarni o'qish uchun ham ishlatilishi mumkin, lekin bunda funksiya hosil qilgan string dastur kodida sonli ma'lumot turiga aylantirilishi kerak. Oldingi bo'limda biz integer-larni `str` funksiyasi bilan string-ga aylantirgan edik. Bu yerda ham xuddi shu asosiy tamoyil amal qiladi, lekin aylantiruvchi funksiyaning nomi boshqacha bo'ladi.

String-ni integer-ga `int` funksiyasi yordamida aylantirish mumkin. Quyidagi dastur foydalanuvchidan tug'ilgan yilini so'raydi va uni `input_str` variable-ida saqlaydi. Keyin dastur yilni integer-ga aylantirilgan holda saqlaydigan boshqa `year` variable-ini yaratadi. Shundan so'ng foydalanuvchi bergan qiymatdan foydalanib `2021-year` hisob-kitobini bajarish mumkin.

```python
input_str = input("Which year were you born? ")
year = int(input_str)
print(f"Your age at the end of the year 2021: {2021 - year}" )
```
<sample-output>

Which year were you born? **1995**
Your age at the end of the year 2021: 26

</sample-output>

Odatda foydalanuvchidan son qiymatini o'qish uchun ikkita alohida variable yaratish shart emas (yuqoridagi `input_str` va `year` kabi). Buning o'rniga, kiritishni `input` funksiyasi bilan o'qish va uni `int` funksiyasi bilan aylantirishni bir yo'la bajarish mumkin:

```python
year = int(input("Which year were you born? "))
print(f"Your age at the end of the year 2021: {2021 - year}" )
```

Xuddi shunday, string-ni floating point number-ga `float` funksiyasi yordamida aylantirish mumkin. Bu dastur foydalanuvchidan bo'yi va vaznini so'raydi va ulardan tana vazn indeksini (BMI) hisoblash uchun foydalanadi:

```python
height = float(input("What is your height? "))
weight = float(input("What is your weight? "))

height = height / 100
bmi = weight / height ** 2

print(f"The BMI is {bmi}")
```

Dasturning chop etgan natijasiga misol:

<sample-output>

What is your height? **163**
What is your weight? **74.45**
The BMI is 28.02137829801649

</sample-output>

<in-browser-programming-exercise name="Besh marta" tmcname="part01-13_times_five">

Iltimos, foydalanuvchidan son so'raydigan dastur yozing. Keyin dastur sonni beshga ko'paytirib chop etadi.

Dastur quyidagicha ishlashi kerak:

<sample-output>

Please type in a number: **3**
3 times 5 is 15

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Ism va yosh" tmcname="part01-14_name_and_age">

Iltimos, foydalanuvchidan ismi va tug'ilgan yilini so'raydigan dastur yozing. Keyin dastur quyidagicha xabar chop etadi:

<sample-output>

What is your name? **Frances Fictitious**
Which year were you born? **1990**
Hi Frances Fictitious, you will be 31 years old at the end of the year 2021

</sample-output>

</in-browser-programming-exercise>

## O'zgaruvchilardan foydalanish

Foydalanuvchi bergan uchta sonning yig'indisini hisoblaydigan dasturni ko'rib chiqamiz:

```python
number1 = int(input("First number: "))
number2 = int(input("Second number: "))
number3 = int(input("Third number: "))

sum = number1 + number2 + number3
print(f"The sum of the numbers: {sum}")
```

Dasturning bajarilishiga misol:

<sample-output>

First number: **5**
Second number: **21**
Third number: **7**
The sum of the numbers: 33

</sample-output>

Dastur to'rtta turli variable-dan foydalanadi, lekin bu holatda ikkitasi ham yetarli bo'lardi:

```python
sum = 0

number = int(input("First number: "))
sum = sum + number

number = int(input("Second number: "))
sum = sum + number

number = int(input("Third number: "))
sum = sum + number

print(f"The sum of the numbers: {sum}")
```

Endi foydalanuvchining barcha kiritgan ma'lumotlari bitta va o'sha `number` variable-iga o'qiladi. Foydalanuvchi har safar yangi son kiritganda `sum` variable-ining qiymati `number` variable-ining qiymatiga _oshiriladi_.

Keling, bu buyruqqa yaqinroq nazar tashlaymiz:

```python
sum = sum + number
```

Bu yerda `sum` variable-ining qiymati va `number` variable-ining qiymati qo'shiladi va natija yana `sum` variable-ida saqlanadi. Masalan, agar buyruqdan oldin `sum` qiymati 3 va `number` qiymati 2 bo'lsa, buyruq bajarilgandan keyin `sum` qiymati 5 bo'ladi.

Variable qiymatini oshirish juda keng tarqalgan amaldir. Shuning uchun yuqoridagi aniq yig'ish bilan bir xil natijani beradigan, keng qo'llaniladigan qisqartirilgan yozuv mavjud:

```python
sum += number
```

Bu yuqoridagi dasturni biroz ixchamroq yozish imkonini beradi:

```python
sum = 0

number = int(input("First number: "))
sum += number

number = int(input("Second number: "))
sum += number

number = int(input("Third number: "))
sum += number

print(f"The sum of the numbers: {sum}")
```

Aslida, bizga `number` variable-i umuman kerak bo'lmasligi ham mumkin. Foydalanuvchi kiritgan ma'lumotlarni mana bunday ham qayta ishlash mumkin:

```python
sum = 0

sum += int(input("First number: "))
sum += int(input("Second number: "))
sum += int(input("Third number: "))

print(f"The sum of the numbers: {sum}")
```

Albatta, nechta variable kerakligi kontekstga bog'liq. Agar foydalanuvchi kiritgan har bir qiymatni eslab qolish talab qilinsa, foydalanuvchidan turli qiymatlarni o'qish uchun bitta variable-ni "qayta ishlatish" mumkin bo'lmaydi. Quyidagini ko'rib chiqing:

```python
number1 = int(input("First number: "))
number2 = int(input("Second number: "))

print(f"{number1} + {number2} = {number1+number2}")
```

<sample-output>

First number: **2**
Second number: **3**
2 + 3 = 5

</sample-output>

Boshqa tomondan, yuqoridagi dasturda ikki qiymat yig'indisini saqlash uchun nomlangan variable yo'q.

Variable-ni "qayta ishlatish" faqat o'xshash tur va maqsaddagi narsalarni vaqtincha saqlash zarur bo'lganda, masalan sonlarni yig'ishda mantiqan to'g'ri keladi.

Quyidagi misolda `data` variable-i avval foydalanuvchining ismini, keyin esa yoshini saqlash uchun ishlatilgan. Bu umuman maqsadga muvofiq emas.

```python
data = input("What is your name? ")
print("Hi " + data + "!")

data = int(input("What is your age? "))
# program continues...
```

Yaxshiroq g'oya, _tavsiflovchi_ nomlarga ega alohida variable-lardan foydalanishdir:

```python
name = input("What is your name? ")
print("Hi " + name + "!")

age = int(input("What is your age? "))
# program continues...
```

<in-browser-programming-exercise name="Bir kundagi soniyalar" tmcname="part01-15_seconds_in_a_day">

Iltimos, foydalanuvchidan kunlar sonini so'raydigan dastur yozing. Keyin dastur berilgan kunlar miqdoridagi soniyalar sonini chop etadi.

Dastur quyidagicha ishlashi kerak:

<sample-output>

How many days? **1**
Seconds in that many days: 86400

</sample-output>

Yana bir misol:

<sample-output>

How many days? **7**
Seconds in that many days: 604800

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Kodni tuzating: Ko'paytma" tmcname="part01-16_product">

Bu dastur foydalanuvchidan uchta son so'raydi. Keyin dastur ularning ko'paytmasini, ya'ni sonlarni bir-biriga ko'paytirib chiqadi. Biroq, dasturda nimadir noto'g'ri - uni ishga tushirsangiz ko'rasiz, u to'liq to'g'ri ishlamaydi. Iltimos, uni tuzating.

Dasturning kutilgan bajarilishiga misol:

<sample-output>

Please type in the first number: **2**
Please type in the second number: **3**
Please type in the third number: **5**
The product is 30

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Yig'indi va ko'paytma" tmcname="part01-17_sum_and_product">

Iltimos, foydalanuvchidan ikkita son so'raydigan dastur yozing. Keyin dastur ikki sonning yig'indisi va ko'paytmasini chop etadi.

Dastur quyidagicha ishlashi kerak:

<sample-output>

Number 1: **3**
Number 2: **7**
The sum of the numbers: 10
The product of the numbers: 21

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Yig'indi va o'rtacha" tmcname="part01-18_sum_and_mean">

Iltimos, foydalanuvchidan to'rtta son so'raydigan dastur yozing. Keyin dastur sonlarning yig'indisi va o'rtachasini chop etadi.

Dastur quyidagicha ishlashi kerak:

<sample-output>

Number 1: **2**
Number 2: **1**
Number 3: **6**
Number 4: **7**
The sum of the numbers is 16 and the mean is 4.0

</sample-output>

</in-browser-programming-exercise>



<in-browser-programming-exercise name="Oziq-ovqat xarajatlari" tmcname="part01-19_food_expenditure">

Iltimos, foydalanuvchining odatiy oziq-ovqat xarajatlarini baholaydigan dastur yozing.

Dastur foydalanuvchidan haftada necha marta talabalar oshxonasida ovqatlanishini so'raydi. Keyin odatiy talabalar tushligining narxini va hafta davomida oziq-ovqat do'konlariga sarflangan pulni so'raydi.

Shu ma'lumotga asoslanib, dastur foydalanuvchining odatiy oziq-ovqat xarajatlarini ham haftalik, ham kunlik hisoblab chiqadi.

Dastur quyidagicha ishlashi kerak:

<sample-output>

How many times a week do you eat at the student cafeteria? **4**
The price of a typical student lunch? **2.5**
How much money do you spend on groceries in a week? **28.5**

Average food expenditure:
Daily: 5.5 euros
Weekly: 38.5 euros

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Guruhlardagi talabalar" tmcname="part01-20_students_in_groups">

Iltimos, kursdagi talabalar soni va kerakli guruh o'lchamini so'raydigan dastur yozing. Keyin dastur kursdagi talabalardan tuzilgan guruhlar sonini chop etadi. Agar bo'lish butun chiqmasa, guruhlardan birida belgilanganidan kamroq a'zo bo'lishi mumkin.

Agar kodingiz kutilganidek ishlamasa, bu mashqni keyinga qoldirib, keyinroq qaytib kelish mutlaqo mumkin. Keyingi bo'limning mavzusi [shartli operator (conditional statement)lar](/part-1/5-conditional-statements). Bu mashqni shartli konstruksiya yordamida ham yechish mumkin.

<sample-output>

How many students on the course? **8**
Desired group size? **4**
Number of groups formed: 2

</sample-output>

<sample-output>

How many students on the course? **11**
Desired group size? **3**
Number of groups formed: 4

</sample-output>

Maslahat: butun songa bo'lish operator-i `//` bu yerda qo'l kelishi mumkin.

</in-browser-programming-exercise>

<!--

A quiz to review the contents of this section:

<quiz id="d781d54e-9792-5a79-a018-168940390580"></quiz>

-->
