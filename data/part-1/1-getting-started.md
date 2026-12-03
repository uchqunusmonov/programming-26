---
path: '/part-1/1-getting-started'
title: 'Boshlash'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz birinchi Python program (dastur)ingizni yozasiz va ishga tushirasiz
- Siz print buyrug'idan qanday foydalanishni bilib olasiz
- Siz arifmetik amallar uchun dasturlashdan foydalana olasiz

</text-box>

Computer program-lar (kompyuter dasturlari) _buyruqlar_dan iborat bo'lib, har bir buyruq kompyuterga qandaydir amalni bajarishni buyuradi. Kompyuter bu buyruqlarni birin-ketin bajaradi. Buyruqlar yordamida, boshqa narsalar qatori, hisob-kitoblarni bajarish, kompyuter xotirasidagi narsalarni solishtirish, dastur ishlashini o'zgartirish, xabarlarni uzatish yoki dastur foydalanuvchisidan ma'lumot so'rash mumkin.

Keling, dasturlashni matnni _chop etuvchi_ `print` buyrug'i bilan tanishishdan boshlaymiz. Bu yerda chop etish dastur ekranda qandaydir matnni ko'rsatishini bildiradi.

Quyidagi dastur "Hi there!" qatorini chop etadi:

```python
print("Hi there!")
```

Dastur ishga tushirilganda, u quyidagini chiqaradi:

<sample-output>

Hi there!

</sample-output>

Kod aynan yuqoridagidek yozilmasa, dastur ishlamaydi. Masalan, print buyrug'ini qo'shtirnoqsiz, mana bunday ishga tushirishga urinish

```python
print(Hi there!)
```

xabarni chop etmaydi, aksincha xatoga (error) sabab bo'ladi:

<sample-output>

<pre>
File "<stdin>", line 1
  print(Hi there!)
                   ^
SyntaxError: invalid syntax
</pre>

</sample-output>

Xulosa qilib aytganda, agar matnni chop etmoqchi bo'lsangiz, matn to'liq qo'shtirnoq ichiga olinishi kerak, aks holda Python uni to'g'ri talqin qilmaydi.

<in-browser-programming-exercise name="Emotikon" tmcname="part01-01_emoticon" height="300px">

Iltimos, emotikonni chop etadigan dastur yozing: :-)

</in-browser-programming-exercise>

## Bir nechta buyruqdan iborat dastur

Ketma-ket yozilgan bir nechta buyruq birinchisidan oxirgisigacha tartib bilan bajariladi.
Masalan, mana bu dastur

```python
print("Welcome to Introduction to Programming!")
print("First we will practice using the print command.")
print("This program prints three lines of text on the screen.")
```
ekranga quyidagi qatorlarni chop etadi:

<sample-output>

Welcome to Introduction to Programming!
First we will practice using the print command.
This program prints three lines of text on the screen.

</sample-output>

<in-browser-programming-exercise name="Kodni tuzating: Yetti aka-uka" tmcname="part01-02_seven_brothers">

"Seitsemän veljestä" fin tilida yozilgan birinchi romanlardan biridir. Bu hayotda o'z yo'lini topishni o'rganayotgan yetti yetim aka-uka haqidagi hikoyadir ([Wikipedia'da batafsil o'qing](https://en.wikipedia.org/wiki/Seitsem%C3%A4n_veljest%C3%A4)).

Bu dastur aka-ukalarning ismlarini alifbo tartibida chop etishi kerak, lekin hozircha u to'g'ri ishlamayapti. Iltimos, ismlar to'g'ri tartibda chop etilishi uchun dasturni tuzating.


```python
print("Simeoni")
print("Juhani")
print("Eero")
print("Lauri")
print("Aapo")
print("Tuomas")
print("Timo")
```

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Row, Row, Row Your Boat" tmcname="part01-03_row_your_boat">

Iltimos, quyidagi qatorlarni bu yerda yozilganidek, tinish belgilarigacha aynan chop etadigan dastur yozing:

<sample-output>

Row, row, row your boat,
Gently down the stream.
Merrily, merrily, merrily, merrily,
Life is but a dream.

</sample-output>

</in-browser-programming-exercise>


## Arifmetik amallar

Arifmetik amallarni `print` buyrug'ining ichiga ham yozish mumkin. Ishga tushirilganda amal natijasi chop etiladi. Masalan, quyidagi dastur

```python
print(2 + 5)
print(3 * 3)
print(2 + 2 * 10)
```
mana bu qatorlarni chop etadi:

<sample-output>

7
9
22

</sample-output>

Yuqoridagi arifmetik amallar atrofida qo'shtirnoq yo'qligiga e'tibor bering. Qo'shtirnoq _satr_ (string)larni belgilash uchun ishlatiladi. Dasturlash kontekstida string-lar belgilar ketma-ketligidir. Ular harflar, raqamlar va boshqa har qanday belgilardan, masalan tinish belgilaridan iborat bo'lishi mumkin. String-lar biz odatda tushunadigan so'zlar bilan cheklanmaydi, bitta string bir nechta to'liq gapdan iborat bo'lishi ham mumkin.
String-lar odatda aynan yozilganidek chop etiladi. Shuning uchun quyidagi ikki buyruq ancha farqli natija beradi:

```python
print(2 + 2 * 10)
print("2 + 2 * 10")
```

Bu dastur quyidagini chop etadi:

<sample-output>

22
2 + 2 * 10

</sample-output>

Ikkinchi kod qatorida Python amal natijasini hisoblamaydi, buning o'rniga amalning o'zini string sifatida chop etadi.
Demak, string-lar mazmuniga e'tibor berilmasdan, aynan yozilganidek chop etiladi.

## Izoh yozish

`#` belgisi (panjara yoki raqam belgisi deb ham ataladi) bilan boshlanadigan har qanday qator izoh (comment) hisoblanadi. Bu shuni anglatadiki, o'sha qatorda `#` belgisidan keyingi matn dastur ishlashiga hech qanday ta'sir qilmaydi. Python uni shunchaki e'tiborsiz qoldiradi.

Izohlar dastur qanday ishlashini dasturchining o'ziga ham, dastur kodini o'qiyotgan boshqalarga ham tushuntirish uchun ishlatiladi. Quyidagi dasturda izoh koddagi hisob-kitobni tushuntiradi:

```python
print("Hours in a year:")
# there are 365 days in a year and 24 hours in each day
print(365*24)
```

Dastur ishga tushirilganda izoh foydalanuvchiga ko'rinmaydi:

<sample-output>

Hours in a year:
8760

</sample-output>

Qisqa izohlarni qator oxiriga ham qo'shish mumkin:

```python
print("Hours in a year:")
print(365*24) # 365 days, 24 hours in each day
```

<in-browser-programming-exercise name="Bir yildagi daqiqalar" tmcname="part01-04_minutes_in_a_year">

Iltimos, bir yildagi daqiqalar sonini chop etadigan dastur yozing. Hisob-kitobni oldingi kod misolidagi kabi Python kodi yordamida bajaring.

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Kodni chop eting" tmcname="part01-05_print_code">

Hozirgacha siz string-larni chop etish uchun, ehtimol, qo'sh qo'shtirnoq `"` dan foydalangansiz. Qo'sh qo'shtirnoqdan tashqari, Python bitta qo'shtirnoq `'` ni ham qabul qiladi.

Bu qo'shtirnoqlarning o'zini chop etmoqchi bo'lsangiz qo'l keladi:

```python

print('"Come right back!", shouted the police officer.')

```

<sample-output>

"Come right back!", shouted the police officer.

</sample-output>

Iltimos, quyidagini chop etadigan dastur yozing:

<sample-output>

print("Hello there!")

</sample-output>



</in-browser-programming-exercise>


<!--

A quiz to review the contents of this section:

<quiz id="f1d6d205-dfd6-5c6f-b148-b332dfd64289"></quiz>

-->
