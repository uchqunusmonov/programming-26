---
path: '/part-2/2-else-elif'
title: 'Shartli operatorlar davomi'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz conditional statement (shartli operator)lar ichida bir nechta tarmoq yaratishni bilib olasiz
- Siz shartli operator ichidagi `if`, `elif` va `else` operator-larining vazifasini tushunasiz
- Siz modulo amali `%` ni Boolean expression (mantiqiy ifoda)larda ishlata olasiz

</text-box>

Keling, foydalanuvchidan son kiritishni so'raydigan va keyin son manfiy, musbat yoki nolga tengligiga qarab turli xabarlar chop etadigan dasturni ko'rib chiqamiz:

```python
number = int(input("Please type in a number: "))

if number < 0:
    print("The number is negative")

if number >= 0:
    print("The number is positive or zero")
```

Bu biroz noqulay va takroriy ko'rinadi. Biz `if` bloklaridan faqat bittasini bajarishni xohlaymiz, chunki kiritilgan son har doim yo noldan kichik, yo nol yoki undan katta bo'ladi. Ya'ni, `number < 0` yoki `number >= 0` rost bo'ladi, lekin hech qachon ikkalasi bir vaqtda emas. Demak, birinchi shartli operator aslida bu yerda bizga kerak bo'lgan hamma narsani o'z ichiga oladi. Agar u rost bo'lsa, son manfiy. Agar yolg'on bo'lsa, son nolga teng yoki musbat.

Yuqoridagi misoldagidek butunlay boshqa shartli operator yaratish o'rniga, _shart yolg'on bo'lgan_ barcha holatlarni qamrab oladigan xuddi shu shartli operator-ning yana bir tarmog'ini yaratish mumkin. Bu `else` operator-i deb ataladi.

Oldingi misol qayta yozilgan holda:

```python
number = int(input("Please type in a number: "))

if number < 0:
    print("The number is negative")
else:
    print("The number is positive or zero")
```

if-else konstruksiyasidan foydalanilganda tarmoqlardan bittasi va aynan bittasi doim bajariladi. Quyidagi rasmda tuzilma ko'rsatilgan:

<img src="2_2_1.png">

Eslatma: o'zidan oldin if tarmog'i bo'lmagan else tarmog'i hech qachon bo'la olmaydi. if-else konstruksiyasi yaxlit holda bitta _shartli operator_ni tashkil qiladi.

Quyidagi misol foydalanuvchi bergan son juft yoki toq ekanini tekshiradi. Juft-toqlikni butun songa bo'lish amalining qoldig'ini beradigan modulo operator (operator) `%` yordamida tekshirish mumkin. Ikkiga bo'lganda qoldiq nol bo'lsa, son juft. Aks holda son toq.

```python
number = int(input("Please type in a number: "))

if number % 2 == 0:
    print("The number is even")
else:
    print("The number is odd")
```

<sample-output>

Please type in a number: **5**
The number is odd

</sample-output>

String (satr) taqqoslash bilan yana bir misol:

```python
correct = "kittycat"
password = input("Please type in the password: ")

if password == correct:
    print("Welcome")
else:
    print("No admittance")
```

Ikki turli kiritishda bu quyidagini chop etishi kerak:

<sample-output>

Please type in the password: **kittycat**
Welcome

</sample-output>

<sample-output>

Please type in the password: **monkey**
No admittance

</sample-output>


<in-browser-programming-exercise name="Voyaga yetgan yosh" tmcname="part02-04_age_of_maturity" height="400px">

Iltimos, foydalanuvchining yoshini so'raydigan dastur yozing. Keyin dastur foydalanuvchi voyaga yetgan yoki yetmaganiga qarab xabar chop etishi kerak, voyaga yetish yoshi sifatida 18 olinadi.

Kutilgan xatti-harakatning ba'zi misollari:

<sample-output>

How old are you? **12**
You are not of age!

</sample-output>


<sample-output>

How old are you? **32**
You are of age!

</sample-output>

</in-browser-programming-exercise>

## elif operatori yordamida muqobil tarmoqlar

Ko'pincha dastur hisobga olishi kerak bo'lgan variantlar ikkitadan ko'p bo'ladi. Masalan, futbol o'yinining natijasi uch xil bo'lishi mumkin: uy egalari yutadi, mehmonlar yutadi yoki durang bo'ladi.

Shartli operator-ga `elif` tarmog'i qo'shilishi mumkin. Bu "else if" so'zlarining qisqartmasi bo'lib, tarmoq asl shartga muqobilni o'z ichiga olishini bildiradi. Muhimi, `elif` operatori faqat oldingi tarmoqlarning hech biri bajarilmagandagina bajariladi.

<img src="2_2_2.png">

Keling, o'yin g'olibini aniqlaydigan dasturni ko'rib chiqamiz:

```python
goals_home = int(input("Home goals scored: "))
goals_away = int(input("Away goals scored: "))

if goals_home > goals_away:
    print("The home team won!")
elif goals_away > goals_home:
    print("The away team won!")
else:
    print("It's a tie!")
```

Bu dastur turli kiritishlarda uch xil xabar chop etishi mumkin:

<sample-output>

Home goals scored: **4**
Away goals scored: **2**
The home team won!

</sample-output>

<sample-output>

Home goals scored: **0**
Away goals scored: **6**
The away team won!

</sample-output>

<sample-output>

Home goals scored: **3**
Away goals scored: **3**
It's a tie!

</sample-output>

Yuqoridagi misolda uchta muqobil tarmoq bor, ulardan aynan bittasi doim bajariladi. Biroq, shartli operator o'z ichiga olishi mumkin bo'lgan `elif` tarmoqlari soniga chegara yo'q va `else` tarmog'i majburiy emas.

Bu ham to'g'ri shartli operator:

```python
print("Holiday calendar")
date = input("What is the date today? ")

if date == "Dec 26":
    print("It's Boxing Day")
elif date == "Dec 31":
    print("It's Hogmanay")
elif date == "Jan 1":
    print("It's New Year's Day")

print("Thanks and bye.")
```

<sample-output>

Holiday calendar
What is the date today? **Dec 31**
It's Hogmanay
Thanks and bye.

</sample-output>

E'tibor bering, oldingi misolda `else` tarmog'i yo'q. Agar foydalanuvchi `if` yoki `elif` tarmoqlarining birortasida tilga olinmagan sanani kiritsa yoki sanani boshqa formatda kiritsa, shartli operator-ning uchta tarmog'idan hech biri bajarilmaydi.

<sample-output>

Holiday calendar
What is the date today? **Dec 25**
Thanks and bye.

</sample-output>

<in-browser-programming-exercise name="Katta yoki teng" tmcname="part02-05_greater_or_equal"  height="400px">

Iltimos, ikkita butun son so'raydigan dastur yozing. Keyin dastur ulardan qaysi biri kattaroq bo'lsa, shuni chop etishi kerak. Agar sonlar teng bo'lsa, dastur boshqa xabar chop etishi kerak.

Kutilgan xatti-harakatning ba'zi misollari:

<sample-output>

Please type in the first number: **5**
Please type in another number: **3**
The greater number was: 5

</sample-output>

<sample-output>

Please type in the first number: **5**
Please type in another number: **8**
The greater number was: 8

</sample-output>

<sample-output>

Please type in the first number: **5**
Please type in another number: **5**
The numbers are equal!

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Kattaroq yoshdagi" tmcname="part02-06_elder" height="550px">

Iltimos, ikki kishining ismi va yoshini so'raydigan dastur yozing. Keyin dastur kattaroq yoshdagi kishining ismini chop etishi kerak.

Kutilgan xatti-harakatning ba'zi misollari:

<sample-output>

Person 1:
Name: **Alan**
Age: **26**
Person 2:
Name: **Ada**
Age: **27**
The elder is Ada

</sample-output>

<sample-output>

Person 1:
Name: **Bill**
Age: **1**
Person 2:
Name: **Jean**
Age: **1**
Bill and Jean are the same age

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Alifbo bo'yicha oxirgisi" tmcname="part02-07_alphabetically_last"  height="500px">

Python taqqoslash operator-larini string-larda ham ishlatish mumkin. `a` string-i alifbo bo'yicha `b` dan oldin kelsa, `b` string-idan kichik hisoblanadi. Biroq e'tibor bering, taqqoslash faqat quyidagi hollardagina ishonchli:
- taqqoslanayotgan belgilar bir xil registrda, ya'ni ikkalasi ham BOSH harf yoki ikkalasi ham kichik harf
- faqat a dan z gacha yoki A dan Z gacha bo'lgan standart ingliz alifbosi ishlatilgan.

Iltimos, foydalanuvchidan ikkita so'z so'raydigan dastur yozing. Keyin dastur ikkalasidan alifbo bo'yicha oxirgisini chop etishi kerak.

Barcha so'zlar to'liq kichik harflarda kiritiladi deb hisoblashingiz mumkin.

Kutilgan xatti-harakatning ba'zi misollari:

<sample-output>

Please type in the 1st word: **car**
Please type in the 2nd word: **scooter**
scooter comes alphabetically last.

</sample-output>

<sample-output>

Please type in the 1st word: **zorro**
Please type in the 2nd word: **batman**
zorro comes alphabetically last.

</sample-output>

<sample-output>

Please type in the 1st word: **python**
Please type in the 2nd word: **python**
You gave the same word twice.

</sample-output>

</in-browser-programming-exercise>

<!--

A quiz to review the contents of this section:

<quiz id="82f644fe-5d89-5153-842a-11d5d11bc059"></quiz>

-->
