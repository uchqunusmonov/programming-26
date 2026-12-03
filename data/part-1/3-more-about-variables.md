---
path: "/part-1/3-more-about-variables"
title: "O'zgaruvchilar haqida batafsil"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz variable (o'zgaruvchi)lardan turli kontekstlarda foydalana olasiz
- Siz variable-larda qanday ma'lumotlarni saqlash mumkinligini bilib olasiz
- Siz string (satr), integer (butun son) va floating point number (haqiqiy son) o'rtasidagi farqni tushunasiz

</text-box>

Iltimos, ushbu bo'limni boshlashdan oldin mana bu so'rovnomani to'ldiring. Javob berganingiz uchun bitta mashq balli olasiz.

<quiz id="87834513-84c8-5714-90b1-404e2943ad90"></quiz>



Dasturlashda variable-lar turli maqsadlar uchun kerak bo'ladi. Dastur bajarilishida keyinroq kerak bo'ladigan har qanday ma'lumotni saqlash uchun variable-lardan foydalanishingiz mumkin.

Python dasturlashda variable-lar mana bunday yaratiladi:

`variable_name = ...`

Bu yerda `...` variable-da saqlanadigan qiymatni bildiradi.

Masalan, foydalanuvchidan string o'qish uchun `input` buyrug'idan foydalanganingizda, string-ni variable-da saqlab, keyin dasturingizda o'sha variable-dan foydalandingiz:

```python
name = input("What is your name? ")
print("Hi, " + name)
```

<sample-output>

What is your name? **Ghosty**
Hi, Ghosty

</sample-output>

Variable-da saqlanadigan qiymatni boshqa variable-lar yordamida ham aniqlash mumkin:

```python
given_name = "Paul"
family_name = "Python"

name = given_name + " " + family_name

print(name)
```

<sample-output>

Paul Python

</sample-output>

Bu yerda uchta variable-da saqlangan qiymatlar foydalanuvchi kiritgan ma'lumotdan olinmagan. Ular dastur har safar bajarilganda bir xil qoladi. Bu ma'lumotlarni dasturga _qattiq kodlash_ (hard-coding) deb ataladi.

## O'zgaruvchi qiymatini o'zgartirish

_Variable_ nomidan ko'rinib turibdiki, variable-da saqlangan qiymat o'zgarishi mumkin. Oldingi bo'limda yangi qiymat eskisining o'rnini egallashini ko'rdik.

Quyidagi dastur bajarilishi davomida `word` variable-i uchta turli qiymatga ega bo'ladi:

```python
word = input("Please type in a word: ")
print(word)

word = input("And another word: ")
print(word)

word = "third"
print(word)
```

<sample-output>

Please type in a word: **first**
first
And another word: **second**
second
third

</sample-output>

Variable-ga har safar yangi qiymat berilganda, undagi qiymat o'zgaradi.

Variable-ning yangi qiymati uning eski qiymatidan hosil qilinishi mumkin. Quyidagi misolda `word` variable-iga avval foydalanuvchi kiritgan ma'lumot asosida qiymat beriladi. Keyin unga yangi qiymat beriladi, bu eski qiymatning oxiriga uchta undov belgisi qo'shilgani.

```python
word = input("Please type in a word: ")
print(word)

word = word + "!!!"
print(word)
```

<sample-output>

Please type in a word: **test**
test
test!!!

</sample-output>

<text-box variant="hint" name="O'zgaruvchiga yaxshi nom tanlash">

* Variable-larga ular nima uchun ishlatilishiga qarab nom berish ko'pincha foydali. Masalan, agar variable-da so'z saqlansa, `word` nomi, aytaylik, `a` nomidan yaxshiroq tanlovdir.

* Python-da variable nomi uzunligiga qat'iy chegara yo'q, lekin boshqa cheklovlar bor. Variable nomi harf bilan boshlanishi kerak va u faqat harflar, raqamlar va pastki chiziq belgilari &#95; dan iborat bo'lishi mumkin.

* Kichik va katta harflar turli belgilardir. `name`, `Name` va `NAME` variable-larining barchasi turli variable-lardir. Bu qoidaning bir nechta istisnosi bor, lekin hozircha ularni e'tiborsiz qoldiramiz.

* Python-da variable nomlarida faqat kichik harflardan foydalanish keng tarqalgan dasturlash odatidir. Agar variable nomi bir nechta so'zdan iborat bo'lsa, so'zlar orasiga pastki chiziq qo'ying. Bu qoidaning ham bir nechta istisnosi bor, lekin hozircha ularni e'tiborsiz qoldiramiz.

</text-box>

## Butun sonlar

Hozirgacha biz variable-larda faqat string-larni saqlab keldik, lekin keyinroq saqlash va foydalanish kerak bo'ladigan boshqa ko'plab ma'lumot turlari ham bor. Avval integer-larni ko'rib chiqamiz. Integer-lar kasr yoki o'nli qismi bo'lmagan sonlardir, masalan `-15`, `0` va `1`.

Quyidagi dastur butun son qiymatiga ega `age` variable-ini yaratadi.

```python
age = 24
print(age)
```

Dastur faqat mana buni chop etadi:

<sample-output>

24

</sample-output>

Bu yerda qo'shtirnoq yo'qligiga e'tibor bering. Aslida, agar sonning atrofiga qo'shtirnoq qo'ysak, bu variable endi integer emas, balki string bo'lishini anglatadi. String raqamlarni o'z ichiga olishi mumkin, lekin u boshqacha qayta ishlanadi.

Xo'sh, quyidagi dastur baribir bir xil narsani ikki marta chop etayotgan bo'lsa, nega variable-larning turi muhim?

```python
number1 = 100
number2 = "100"

print(number1)
print(number2)
```

<sample-output>

100
100

</sample-output>

Variable turlari muhim, chunki turli amallar turli turdagi variable-larga turlicha ta'sir qiladi. Keling, misolni ko'rib chiqamiz:

```python
number1 = 100
number2 = "100"

print(number1 + number1)
print(number2 + number2)
```

Bu quyidagini chop etadi:

<sample-output>

200
100100

</sample-output>

Integer qiymatlar uchun `+` operator (operator) qo'shishni bildiradi, string qiymatlar uchun esa birlashtirishni, ya'ni "bir-biriga ulashni" bildiradi.

Barcha operator-lar variable-larning barcha turlari uchun mavjud emas. Sonlarni `/` bo'lish operator-i yordamida bo'lish mumkin bo'lsa-da, string-ni songa bo'lishga urinish xatoga olib keladi:

```python
number = "100"
print(number / 2)
```

<sample-output>
TypeError: unsupported operand type(s) for /: 'str' and 'int'
</sample-output>

## Chop etishda qiymatlarni birlashtirish

Xuddi shunday, quyidagi dastur ishlamaydi, chunki `"The result is "` va `result` ikki xil turga mansub:

```python
result = 10 * 25
# the following line produces an error
print("The result is " + result)
```

Dastur hech narsa chop etmaydi, aksincha xato chiqaradi:

<sample-output>

TypeError: unsupported operand type(s) for +: 'str' and 'int'

</sample-output>

Bu yerda Python ikki xil turdagi qiymatlarni birlashtirish shunchaki ishlamasligini aytmoqda. Bu holatda `"The result is "` string turiga mansub, `result`da saqlangan qiymat esa integer turiga mansub.

Agar string va integer-ni bitta buyruqda chop etmoqchi bo'lsak, integer-ni `str` funksiyasi (function) yordamida string-ga aylantirish mumkin, keyin ikkala string-ni odatdagidek birlashtirish mumkin. Masalan, bu ishlaydi:

```python
result = 10 * 25
print("The result is " + str(result))
```

<sample-output>

The result is 250

</sample-output>

`print` buyrug'ida turli turdagi qiymatlarni birlashtirishni qo'llab-quvvatlaydigan o'rnatilgan imkoniyatlar ham bor. Eng oddiy usul qiymatlar orasiga vergul qo'yishdir. Barcha qiymatlar turidan qat'i nazar chop etiladi:

```python
result = 10 * 25
print("The result is", result)
```

<sample-output>

The result is 250

</sample-output>

E'tibor bering, bu yerda vergul bilan ajratilgan qiymatlar orasiga avtomatik ravishda bo'sh joy belgisi qo'shilgan.

## f-string yordamida chop etish

Agar chop etiladigan narsa ustidan ko'proq moslashuvchanlik va nazoratni xohlasak-chi? _f-string_ deb ataladigan narsa Python-da chop etiladigan matnni formatlashning yana bir usulidir. Sintaksis dastlab biroz chalkash ko'rinishi mumkin, lekin oxir-oqibat f-string-lar ko'pincha matnni formatlashning eng oddiy usulidir.

f-string bilan oldingi misol mana bunday ko'rinadi:

```python
result = 10 * 25
print(f"The result is {result}")
```

Keling, buni tahlil qilamiz. Chop etilayotgan string-ning eng boshida _f_ belgisi bor. Bu Python-ga undan keyin kelgani f-string ekanini bildiradi. String ichida, figurali qavslar ichida `result` variable nomi turibdi. Uning qiymati chop etiladigan string-ning bir qismiga aylanadi. Chop etilgan natija oldingi misollardagi bilan aynan bir xil:

<sample-output>

The result is 250

</sample-output>

Bitta f-string bir nechta variable-ni o'z ichiga olishi mumkin. Masalan, bu kod

```python
name = "Mark"
age = 37
city = "Palo Alto"
print(f"Hi {name}, you are {age} years old. You live in {city}.")
```

buni chop etadi:

<sample-output>

Hi Mark, you are 37 years old. You live in Palo Alto.

</sample-output>

`print` buyrug'idagi vergul yozuvi yordamida aynan shunday chop etilgan matnni yaratish qiyin. Masalan, bu dastur

```python
name = "Mark"
age = 37
city = "Palo Alto"
print("Hi", name, ", you are", age, "years old. You live in", city, ".")
```

quyidagini chop etadi:

<sample-output>

Hi Mark , you are 37 years old. You live in Palo Alto .

</sample-output>

Chop etilgan matnning vergul bilan ajratilgan har bir qismi orasiga avtomatik qo'shilgan bo'sh joyga e'tibor bering. `print`ning qo'shimcha bo'sh joylar qo'shishini oldini olish texnik jihatdan mumkin, lekin buning o'rniga f-string-lardan foydalansak bo'lgani uchun bunga urinishga arzimaydi.

Soddaligi tufayli `print` buyrug'idagi vergul yozuvi ko'pincha foydali bo'lishi mumkin, lekin ba'zan foydasidan ko'ra ko'proq muammo tug'diradi. f-string-lar odatda ishonchliroq variantdir. 4-qismda chop etiladigan matnni formatlashda f-string-larning qulay imkoniyatlari haqida ko'proq bilib olasiz.

<text-box variant="hint" name="f-string-lar va Python versiyalari">

Agar Python-ning eski versiyasidan foydalanayotgan bo'lsangiz, f-string-lar ishlamasligi mumkin. Ular Python 3.6 versiyasida joriy etilgan. Kursning keyingi qismida Python-ni o'z kompyuteringizga o'rnatasiz. Afsuski, Python-ning zamonaviyroq versiyalari eski operatsion tizimlar uchun har doim ham mavjud emas. Agar kompyuteringizda shunday bo'lsa, f-string-lardan foydalanishni talab qiladigan mashqlar bo'lganda, ularni kursning dastlabki qismlaridagi brauzer ichidagi mashq shablonlarida sinab ko'rishingiz mumkin.

</text-box>

<in-browser-programming-exercise name="Ortiqcha bo'sh joy" tmcname="part01-10b_extra_space" height=400px>

Do'stingiz ish izlovchilar uchun ilova ustida ishlayapti. U sizga mana bu kod parchasini yuboradi:

```python
name = "Tim Tester"
age = 20
skill1 = "python"
level1 = "beginner"
skill2 = "java"
level2 = "veteran"
skill3 = "programming"
level3 = "semiprofessional"
lower = 2000
upper = 3000

print("my name is ", name, " , I am ", age, "years old")
print("my skills are")
print("- ", skill1, " (", level1, ")")
print("- ", skill2, " (", level2, ")")
print("- ", skill3, " (", level3, " )")
print("I am looking for a job with a salary of", lower, "-", upper, "euros per month")
```

Dastur _aynan_ quyidagini chop etishi kerak:

<sample-output>

<pre>
my name is Tim Tester, I am 20 years old

my skills are
 - python (beginner)
 - java (veteran)
 - programming (semiprofessional)

I am looking for a job with a salary of 2000-3000 euros per month
</pre>

</sample-output>

Kod deyarli to'g'ri ishlaydi, lekin to'liq emas. Bu mashqning testlari juda qat'iy bo'lib, chiqishni har bir bo'sh joygacha tekshiradi.

Iltimos, chop etilgan matn to'g'ri ko'rinishi uchun kodni tuzating. Ayniqsa, `print` buyrug'idagi vergul yozuvi vergul bilan ajratilgan turli qismlar atrofiga avtomatik ravishda bo'sh joy qo'yishiga e'tibor bering.

Kodni talablarga javob beradigan qilib o'zgartirishning eng oson usuli f-string-lardan foydalanishdir.

Maslahat: bo'sh qatorni bo'sh `print` buyrug'i qo'shish orqali yoki string-ingizga yangi qator belgisi `\n` qo'shish orqali chop etishingiz mumkin.

Kelajakda ham ushbu kursda chop etiladigan matnni formatlashda juda ehtiyotkor bo'lishni unutmang. Ba'zi mashqlarning testlari sizning chiqishingiz berilgan misollarda ko'rsatilganidek aynan bo'lishini talab qiladi. Masalan, kodingizda bo'sh joy uchun ASCII belgi kodlari yoki shunga o'xshash narsalar o'rniga haqiqiy bo'sh joy belgilaridan foydalaning.

</in-browser-programming-exercise>

## Haqiqiy sonlar

`Floating point number` yoki _float_ dasturlashda tez-tez uchraydigan atamadir. U o'nli nuqtaga ega sonlarni bildiradi. Ulardan integer qiymatlar bilan deyarli bir xil tarzda foydalanish mumkin.

Bu dastur uchta floating point number-ning o'rtachasini hisoblaydi:

```python
number1 = 2.5
number2 = -1.25
number3 = 3.62

mean = (number1 + number2 + number3) / 3
print(f"Mean: {mean}")
```

<sample-output>

Mean: 1.6233333333333333

</sample-output>

<in-browser-programming-exercise name="Arifmetika" tmcname="part01-11_arithmetics">

Bu dasturda allaqachon ikkita integer variable bor, `x` va `y`:

```python
x = 27
y = 15
```

Iltimos, dasturni to'ldiring, shunda u quyidagini ham chop etsin:

<sample-output>

27 + 15 = 42
27 - 15 = 12
27 * 15 = 405
27 / 15 = 1.8

</sample-output>

Dastur variable-larning qiymatlari o'zgartirilsa ham to'g'ri ishlashi kerak. Ya'ni, agar birinchi ikki qator mana bu bilan almashtirilsa

```python
x = 4
y = 9
```

dastur quyidagini chop etishi kerak:

<sample-output>

4 + 9 = 13
4 - 9 = -5
4 * 9 = 36
4 / 9 = 0.4444444444444444

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Kodni tuzating: Bitta qatorda chop etish" tmcname="part01-12_print_a_single_line">

Har bir `print` buyrug'i odatda o'z qatorini chop etadi va oxirida qatorni almashtiradi. Biroq, agar `print` buyrug'iga qo'shimcha argument (argument) `end = ""` berilsa, u qator almashtirishni chop etmaydi.

Masalan:

```python
print("Hi ", end="")
print("there!")
```

<sample-output>

Hi there!

</sample-output>

Iltimos, bu dasturni shunday tuzatingki, butun hisob-kitob natijasi bilan birga bitta qatorda chop etilsin. Ishlatilgan `print` buyruqlari sonini o'zgartirmang.

```python

print(5)
print(" + ")
print(8)
print(" - ")
print(4)
print(" = ")
print(5 + 8 - 4)
```

</in-browser-programming-exercise>

<!--

A quiz to review the contents of this section:

<quiz id="49bf296e-41d1-5982-89a9-c784b630eaee"></quiz>

-->
