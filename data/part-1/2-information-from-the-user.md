---
path: '/part-1/2-information-from-the-user'
title: 'Foydalanuvchidan ma''lumot olish'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz foydalanuvchi kiritgan ma'lumotdan foydalanadigan dastur yozishni bilib olasiz
- Siz kiritilgan ma'lumotni saqlash va chop etish uchun variable (o'zgaruvchi)lardan foydalanishni bilib olasiz
- Siz string (satr)larni birlashtira olasiz

</text-box>

_Input_ (kiritish) foydalanuvchi dasturga beradigan har qanday ma'lumotni bildiradi. Aniqroq aytganda, Python-ning `input` buyrug'i foydalanuvchi terib kiritgan bir qator ma'lumotni o'qiydi. U foydalanuvchiga xabar ko'rsatish va ma'lum bir ma'lumotni so'rash uchun ham ishlatilishi mumkin.

Quyidagi dastur `input` buyrug'i yordamida foydalanuvchining ismini o'qiydi. Keyin uni `print` buyrug'i bilan chop etadi:

```python
name = input("What is your name? ")
print("Hi there, " + name)
```

Bu dasturning bajarilishi mana bunday ko'rinishi mumkin (foydalanuvchi kiritgan ma'lumot qizil rangda):

<sample-output>

What is your name? **Paul Python**
Hi there, Paul Python

</sample-output>

Bu dastur nimani chop etishi qisman foydalanuvchi kiritgan ma'lumotga bog'liq. Demak, dasturning bajarilishi mana bunday ham bo'lishi mumkin:

<sample-output>

What is your name? **Paula Programmer**
Hi there, Paula Programmer

</sample-output>

Bu dasturdagi `name` so'zi _variable_ hisoblanadi. Dasturlash kontekstida variable string yoki son kabi qandaydir _qiymat_ni saqlash uchun joydir. Bu qiymatdan keyinroq foydalanish mumkin, uni o'zgartirish ham mumkin.

<text-box variant="hint" name="O'zgaruvchilarni nomlash">

Prinsip jihatdan, variable-larga Python tilida belgilangan ma'lum chegaralar doirasida ancha erkin nom berish mumkin.

Variable-larga ingliz tilida nom berish xalqaro dasturlash odatidir, lekin variable-lar boshqa tillarda, masalan dasturchining ona tilida nomlangan kodga ham duch kelishingiz mumkin. Variable nomi uning mazmuniga to'g'ridan-to'g'ri ta'sir qilmaydi, shuning uchun bu ma'noda nom muhim emas. Biroq, variable-lar mantiqiy tarzda va ingliz tilida nomlangan bo'lsa, kod qanday ishlashini tushunishga ko'pincha yordam beradi.

</text-box>

<in-browser-programming-exercise name="Ikki marta ism" tmcname="part01-06_name_twice">

Iltimos, foydalanuvchining ismini so'rab, keyin uni ketma-ket ikki qatorda ikki marta chop etadigan dastur yozing.

Dastur qanday ishlashi kerakligiga misol:

<sample-output>

What is your name? **Paul**
Paul
Paul

</sample-output>

</in-browser-programming-exercise>

## O'zgaruvchiga murojaat qilish

Bitta variable-ga dasturda ko'p marta murojaat qilish mumkin:

```python
name = input("What is your name? ")

print("Hi, " + name + "!")
print(name + " is quite a nice name.")
```

Agar foydalanuvchi `Paul Python` ismini kiritsa, bu dastur quyidagini chop etadi:

<sample-output>

What is your name? **Paul Python**
Hi, Paul Python!
Paul Python is quite a nice name.

</sample-output>

Keling, yuqorida `print` buyrug'i qanday ishlatilganiga yaqinroq nazar tashlaymiz. Buyruqning qavslari ichida ham qo'shtirnoq ichidagi matn, ham foydalanuvchi kiritgan ma'lumotga havola qiluvchi variable nomlari bor. Ular ikkita string-ni bitta string-ga _birlashtiruvchi_ (concatenate) `+` operator (operator) yordamida birlashtirilgan.

String-lar va variable-larni ancha erkin birlashtirish mumkin:

```python
name = input("What is your name? ")

print("Hi " + name + "! Let me make sure: your name is " + name + "?")
```

Agar foydalanuvchi `Ellen Example` ismini kiritsa, bu quyidagini chop etadi

<sample-output>

What is your name? **Ellen Example**
Hi Ellen Example! Let me make sure: your name is Ellen Example?

</sample-output>

<in-browser-programming-exercise name="Ism va undov belgilari" tmcname="part01-07_name_and_exclamation_marks">

Iltimos, foydalanuvchining ismini so'rab, keyin uni bitta qatorda ikki marta chop etadigan dastur yozing, bunda qator boshida bitta undov belgisi, ikki ism orasida ikkinchisi va qator oxirida uchinchisi bo'lsin.

Dastur quyidagicha ishlashi kerak:

<sample-output>

What is your name? **Paul**
!Paul!Paul!

</sample-output>

</in-browser-programming-exercise>

## Bir nechta kiritish

Dastur bir nechta ma'lumot so'rashi mumkin. Quyida har bir `input` buyrug'i qabul qilingan qiymatni alohida variable-da saqlayotganiga e'tibor bering.

```python
name = input("What is your name? ")
email = input("What is your email address? ")
nickname = input("What is your nickname? ")

print("Let's make sure we got this right")
print("Your name: " + name)
print("Your email address: " + email)
print("Your nickname: " + nickname)
```

Dastur, masalan, buni chop etishi mumkin:

<sample-output>

What is your name? **Frances Fictitious**
What is your email address? **frances99@example.com**
What is your nickname? **Fran**
Let's make sure we got this right
Your name: Frances Fictitious
Your email address: frances99@example.com
Your nickname: Fran

</sample-output>

Agar bitta variable bir nechta kiritilgan ma'lumotni saqlash uchun ishlatilsa, har bir yangi qiymat oldingisining o'rnini egallaydi. Masalan:

```python
address = input("What is your address? ")
print("So you live at address " + address)

address = input("Please type in a new address: ")
print("Your address is now " + address)
```

Dasturning bajarilishiga misol:

<sample-output>

What is your address? **Python Path 101, Flat 3D**
So you live at address Python Path 101, Flat 3D
Please type in a new address: **New Road 999**
Your address is now New Road 999

</sample-output>

Bu shuni anglatadiki, agar bitta variable ketma-ket ikkita kiritilgan ma'lumotni saqlash uchun ishlatilsa, birinchi qiymat ikkinchisi bilan almashtirilgandan keyin unga murojaat qilishning imkoni yo'q:

```python
address = input("What is your address? ")
address = input("Please type in a new address: ")

print("Your address is now " + address)
```

Dastur chiqishi qanday ko'rinishi mumkinligiga misol:

<sample-output>

What is your address? **Python Path 10**
Please type in a new address: **Programmer's Walk 23**
Your address is now Programmer's Walk 23

</sample-output>

<in-browser-programming-exercise name="Ism va manzil" tmcname="part01-08_name_and_address">

Iltimos, foydalanuvchining ismi va manzilini so'raydigan dastur yozing. Dastur berilgan ma'lumotni quyidagicha chop etishi ham kerak:

<sample-output>

Given name: **Steve**
Family name: **Sanders**
Street address: **91 Station Road**
City and postal code: **London EC05 6AW**
Steve Sanders
91 Station Road
London EC05 6AW

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Kodni tuzating: Gaplar" tmcname="part01-09_utterances">

Mana uchta gapni so'rab, ularni chop etishi kerak bo'lgan dastur, quyidagicha:

<sample-output>

The 1st part: **hickory**
The 2nd part: **dickory**
The 3rd part: **dock**
hickory-dickory-dock!

</sample-output>

Biroq, quyidagi kodda nimadir noto'g'ri. Iltimos, uni tuzating.

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Hikoya" tmcname="part01-10_story">

Iltimos, quyidagi hikoyani chop etadigan dastur yozing. Foydalanuvchi ism va yilni kiritadi, ular chop etiladigan matnga qo'yilishi kerak.

<sample-output>

Please type in a name: **Mary**
Please type in a year: **1572**

Mary is a valiant knight, born in the year 1572. One morning Mary woke up to an awful racket: a dragon was approaching the village. Only Mary could save the village's residents.

</sample-output>

Hikoya foydalanuvchi kiritgan ma'lumotga qarab o'zgarishi kerak.


</in-browser-programming-exercise>

<!--

A quiz to review the contents of this section:

<quiz id="10cb3510-d8a6-5e9b-b372-c85c4c7eb957"></quiz>

-->
