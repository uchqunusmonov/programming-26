---
path: '/part-4/2-more-functions'
title: 'Funksiyalar haqida batafsilroq'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz function (funksiya)-larning argument (argument) va parameter (parametr)-lari haqida ko'proq bilib olasiz
- Siz function-lardan qiymatlarni qanday qaytarishni va bu qiymatlarni kodingizda qanday ishlatishni bilib olasiz
- Siz parametr-lar va qaytariladigan qiymat (return value) uchun type hint (tur ko'rsatmasi)-lar qo'sha olasiz

</text-box>

Keling, Python funksiyalarini qisqacha takrorlab olaylik. Funksiyalar `def` kalit so'zi bilan aniqlanadi:

```python
def message():
    print("This message was brought to you by a function")
```

Bu funksiyani dastur kodingizda quyidagicha chaqirish mumkin:

```python
message()
```

Shunda dasturingiz quyidagini chiqaradi

<sample-output>

This message was brought to you by a function

</sample-output>

## Funksiyaning parametrlari va argumentlari

Funksiya bir yoki bir nechta argument qabul qilishi mumkin. Funksiya chaqirilganda argument-lar funksiya ta'rifida aniqlangan variable (o'zgaruvchi)-larga tayinlanadi. Bu o'zgaruvchilar parametr-lar deb ataladi va ular funksiya nomidan keyingi qavslar ichida sanab o'tiladi.

Quyidagi kodda `greet` funksiyasida bitta parametr, `sum` funksiyasida esa ikkita parametr aniqlangan.

```python
def greet(name):
    print("Hello there,", name)

def sum(a, b):
    print("The sum of the arguments is", a + b)
```

```python
greet("Emily")
sum(2, 3)
```

<sample-output>

Hello there, Emily
The sum of the arguments is 5

</sample-output>

<text-box variant='hint' name='Formal va haqiqiy, parametr va argument'>

Funksiyalarga uzatiladigan ma'lumotlar bilan bog'liq terminologiya chalkash tuyulishi mumkin. Vaziyatni yanada murakkablashtirib, ba'zi manbalar biz parametr va argument deb atagan narsalarni _formal_ va _haqiqiy parametrlar_ deb ataydi. Boshqa manbalar ularni _formal_ va _haqiqiy argumentlar_ deb ataydi. [Python hujjatlari](https://docs.python.org/3/glossary.html#term-argument) faqat _argument_ va _parameter_ atamalarini belgilaydi, shuning uchun biz ham shularni ishlatamiz.

`greet("Emily")` funksiya chaqiruvi bajarilganda aslida nima sodir bo'ladi?

`greet(name)` funksiya ta'rifida `name` parametr-i har jihatdan oddiy variable kabi o'zini tutadi. Biz uni funksiya ichida, dasturlarimizdagi ko'plab asosiy funksiyalarda hozirgacha o'zgaruvchilardan foydalanganimiz kabi ishlatishimiz mumkin.

`greet("Emily")` funksiya chaqiruvida `"Emily"` argument-i biz avval uchratgan har qanday boshqa satr (string) kabidir. Masalan, uni o'zgaruvchiga tayinlashimiz mumkin.

Demak, funksiya chaqiruvi bajarilganda `"Emily"` argument qiymati `name` parametr o'zgaruvchisiga tayinlanadi. Funksiyaning _ushbu bajarilishi_ davomida `name = "Emily"`. Funksiya boshqa argument bilan chaqirilsa, `name` qiymati boshqacha bo'ladi.

Bu terminologiya biroz ortiqcha tuyulishi mumkin, ammo informatika fan sifatida imkon qadar aniq fan bo'lishga intiladi. Aniq belgilangan terminologiyadan foydalanish yordam beradi.

</text-box>

## Testlarni ishga tushirishdagi xato xabarlari

Ushbu kursdagi ko'pchilik mashqlarga avtomatik test (test)-lar biriktirilgan. Agar dasturingiz topshiriqda ko'rsatilganidek ishlamasa, testlar xato xabarini ko'rsatadi, u foydali bo'lishi ham, bo'lmasligi ham mumkin. Odatda xato xabarini diqqat bilan o'qishga arziydi.

Ba'zi holatlarda xato xabari sizga deyarli hech narsa aytmasligi mumkin. Quyidagi keyingi mashqda siz ushbu xato xabariga duch kelishingiz mumkin:

<img src="4_2_1.png">

Xabar shunchaki `line` funksiyasini ko'rsatilgan argument-lar bilan chaqira olishingiz kerakligini bildiradi:
```python
line(5, "")
```

Haqiqiy muammo xato xabarida ko'rsatilgan funksiya chaqiruvini bajarib ko'rganimizda oydinlashadi. Buni funksiya chaqiruvini dasturingizga nusxalab, uchburchakni bosish orqali qilishingiz mumkin:

<img src="4_2_2.png">

Bajarilish natijasidagi yuqoridagi rasmda ajratib ko'rsatilgan oxirgi qatorlar kodimizning 4-qatori _IndexError: string index out of range_ xatosiga sabab bo'layotganini aytadi. [Oldingi qismda](/part-3/2-working-with-strings) shunga o'xshash misol bor edi, unda biz satr chegarasidan tashqariga chiqadigan index (indeks)dan foydalanishga uringanmiz. Bu safar xato bo'sh satrning, ya'ni uzunligi 0 bo'lgan satrning birinchi belgisiga murojaat qilishga urinayotganimiz uchun paydo bo'ladi.

<programming-exercise name='Chiziq' tmcname='part04-02_line'>

Iltimos, ikkita argument oladigan `line` nomli funksiya yozing: butun son (integer) va satr. Funksiya matn chizig'ini chiqaradi, uning uzunligi birinchi argument bilan belgilanadi. Chiziqni chizish uchun ishlatiladigan belgi ikkinchi argumentning birinchi belgisi bo'lishi kerak. Agar ikkinchi argument bo'sh satr bo'lsa, chiziq yulduzchalardan iborat bo'lishi kerak.

Kutilayotgan natijaga misol:

```python
line(7, "%")
line(10, "LOL")
line(3, "")
```

<sample-output>

<pre>
%%%%%%%
LLLLLLLLLL
***
</pre>

</sample-output>

</programming-exercise>

## Funksiya ichidagi funksiya chaqiruvlari

Bir funksiyani boshqa funksiya ichidan chaqirish mumkin. Aslida, biz buni avval ko'p marta qilganmiz: oldingi qismda o'z funksiyalarimiz ichida `print` funksiyasini chaqirganmiz. Bizning o'z funksiyalarimiz funksional jihatdan farq qilmaydi. Quyidagi misolda `greet_many_times` funksiyasi `greet` funksiyasini `times` argument-i bilan belgilangan marta chaqiradi:

```python
def greet(name):
    print("Hello there,", name)

def greet_many_times(name, times):
    while times > 0:
        greet(name)
        times -= 1

greet_many_times("Emily", 3)
```

<sample-output>

Hello there, Emily
Hello there, Emily
Hello there, Emily

</sample-output>

<programming-exercise name='Panjara belgilari qutisi' tmcname='part04-03_box_of_hashes'>

Iltimos, panjara (hash) belgilaridan iborat to'rtburchakni chiqaradigan `box_of_hashes` nomli funksiya yozing. Funksiya bitta argument oladi, u to'rtburchakning balandligini belgilaydi. To'rtburchak o'n belgi kengligida bo'lishi kerak.

Funksiya haqiqiy chiqarish uchun yuqoridagi mashqdagi `line` funksiyasini chaqirishi kerak. O'sha mashqdagi yechimingizni ushbu mashq kodi ustiga nusxalang. Iltimos, `line` funksiyangizda hech narsani o'zgartirmang.

Funksiya qanday ishlashi kerakligiga bir nechta misol:

```python
box_of_hashes(5)
print()
box_of_hashes(2)
```

<sample-output>

<pre>
##########
##########
##########
##########
##########

##########
##########
</pre>

</sample-output>

</programming-exercise>

<programming-exercise name='Panjara belgilaridan kvadrat' tmcname='part04-04_square_of_hashes'>

Iltimos, panjara belgilaridan kvadrat chizadigan `square_of_hashes` nomli funksiya yozing. Funksiya bitta argument oladi, u kvadrat tomonining uzunligini belgilaydi.

Funksiya haqiqiy chiqarish uchun yuqoridagi mashqdagi `line` funksiyasini chaqirishi kerak. O'sha mashqdagi yechimingizni ushbu mashq kodi ustiga nusxalang. Iltimos, `line` funksiyasida hech narsani o'zgartirmang.

Ba'zi misollar:

```python
square_of_hashes(5)
print()
square_of_hashes(3)
```

<sample-output>

<pre>
#####
#####
#####
#####
#####

###
###
###
</pre>

</sample-output>

</programming-exercise>

<programming-exercise name='Kvadrat' tmcname='part04-05_square'>

Iltimos, belgilardan kvadrat chiqaradigan va ikkita argument oladigan `square` nomli funksiya yozing. Birinchi parametr kvadrat tomonining uzunligini belgilaydi. Ikkinchi parametr kvadratni chizish uchun ishlatiladigan belgini belgilaydi.

Funksiya haqiqiy chiqarish uchun yuqoridagi mashqdagi `line` funksiyasini chaqirishi kerak. O'sha mashqdagi yechimingizni ushbu mashq kodi ustiga nusxalang. Iltimos, `line` funksiyasida hech narsani o'zgartirmang.

Ba'zi misollar:

```python
square(5, "*")
print()
square(3, "o")
```

<sample-output>

<pre>
*****
*****
*****
*****
*****

ooo
ooo
ooo
</pre>

</sample-output>

</programming-exercise>

<programming-exercise name='Uchburchak' tmcname='part04-06_triangle'>

Iltimos, panjara belgilaridan uchburchak chizadigan va bitta argument oladigan `triangle` nomli funksiya yozing. Uchburchak argument qiymati qadar baland va keng bo'lishi kerak.

Funksiya haqiqiy chiqarish uchun yuqoridagi mashqdagi `line` funksiyasini chaqirishi kerak. O'sha mashqdagi yechimingizni ushbu mashq kodi ustiga nusxalang. Iltimos, `line` funksiyasida hech narsani o'zgartirmang.

Ba'zi misollar:

```python
triangle(6)
print()
triangle(3)
```

<sample-output>

<pre>
#
##
###
####
#####
######

#
##
###
</pre>

</sample-output>

</programming-exercise>

<programming-exercise name='Shakl' tmcname='part04-07_shape'>

Iltimos, to'rtta argument oladigan `shape` nomli funksiya yozing. Dastlabki ikkita parametr yuqoridagidek uchburchakni va uni chizish uchun ishlatiladigan belgini belgilaydi. Birinchi parametr shuningdek to'rtburchakning kengligini ham belgilaydi, uchinchi parametr esa uning balandligini belgilaydi. To'rtinchi parametr to'rtburchakning to'ldiruvchi belgisini belgilaydi. Funksiya avval uchburchakni, so'ng uning ostida to'rtburchakni chiqaradi.

Funksiya haqiqiy chiqarish uchun yuqoridagi mashqdagi `line` funksiyasini chaqirishi kerak. O'sha mashqdagi yechimingizni ushbu mashq kodi ustiga nusxalang. Iltimos, `line` funksiyasida hech narsani o'zgartirmang.

Ba'zi misollar:

```python
shape(5, "X", 3, "*")
print()
shape(2, "o", 4, "+")
print()
shape(3, ".", 0, ",")
```

<sample-output>

<pre>
X
XX
XXX
XXXX
XXXXX
*****
*****
*****

o
oo
++
++
++
++

.
..
...
</pre>

</sample-output>

**Maslahat**

Bu mashqni "bir yo'la" yechishga urinmang. Yaxshi birinchi qadam — uchburchakni ishonchli chiqara olishingizga ishonch hosil qilish bo'ladi. Shundan so'ng to'rtburchakni qo'shib ko'rishingiz mumkin.

Bu dasturchining eng muhim ko'nikmalaridan biri: **bir vaqtda muammoning kichik, aniq qismlariga e'tibor qarating**. Qisman yechimlarni hal qiling va tekshiring, ulardan to'liq yechim sari qurish uchun foydalaning.

</programming-exercise>

<programming-exercise name='Archa' tmcname='part04-08_spruce'>

Iltimos, bitta argument oladigan `spruce` nomli funksiya yozing. Funksiya `a spruce!` matnini va undan keyin argument bilan belgilangan o'lchamdagi archa daraxtini chiqaradi.

`spruce(3)` chaqiruvi quyidagini chiqarishi kerak

<sample-output>

<pre>
a spruce!
  *
 ***
*****
  *
</pre>

</sample-output>

`spruce(5)` chaqiruvi quyidagini chiqarishi kerak

<sample-output>

<pre>
a spruce!
    *
   ***
  *****
 *******
*********
    *
</pre>

</sample-output>

**Eslatma: archaning chap tomonida aynan to'g'ri miqdorda bo'sh joy bo'lishi kerak**. Agar archaning shakli to'g'ri ko'rinsa, lekin daraxtning chap cheti terminaldagi matn maydonining chap chetiga tegmasa, testlar yechimni qabul qilmaydi.

</programming-exercise>

## Funksiyaning qaytariladigan qiymati

Funksiyalar qiymat ham qaytarishi mumkin. Masalan, Python-ning o'rnatilgan `input` funksiyasi foydalanuvchi kiritgan satrni _qaytaradi_. Funksiya qaytargan qiymatni o'zgaruvchida saqlash mumkin:

```python
word = input("Please type in a word: ")
```

Foydalanuvchidan butun son qiymati kerak bo'lganda, foydalanuvchi kiritgan ma'lumotni butun songa aylantirish kerak. Buning uchun biz ishlatgan funksiya `int` bo'lib, u ham qiymat qaytaradi:

```python
number = int(input("Please type in an integer: "))
```

`int` funksiyasi `input` qaytargan satrni argument sifatida oladi va agar satrdan butun sonni ajratib olish mumkin bo'lsa, butun son turidagi qiymat qaytaradi.

## return operatori

O'zingiz aniqlagan funksiyalar ham qiymat qaytarishi mumkin. Buning uchun `return` statement (operator)i kerak. Masalan, quyidagi `my_sum` funksiyasi o'z parametrlari yig'indisini qaytaradi:

```python
def my_sum(a, b):
    return a + b

result = my_sum(2, 3)

print("Sum:", result)
```

<sample-output>

Sum: 5

</sample-output>

Mana qaytariladigan qiymatga yana bir misol. Bu funksiya foydalanuvchining ismini so'raydi va foydalanuvchi kiritgan satrni qaytaradi:

```python
def ask_for_name():
    name = input("What is your name? ")
    return name

name = ask_for_name()
print("Hello there,", name)
```

<sample-output>

What is your name? **Anna**
Hello there, Anna

</sample-output>

`return` operatori funksiya bajarilishini darhol tugatadi. Quyida taqqoslash funksiyasini yaratishning qulay usuli keltirilgan:

```python
def smallest(a,b):
    if a < b:
        return a
    return b

print(smallest(3, 7))
print(smallest(5, 2))
```

Bu yerdagi g'oya shuki, agar `a` `b` dan kichik bo'lsa, funksiya `a` ni qaytaradi va darhol chiqib ketadi. Aks holda bajarilish keyingi qatorga o'tadi, u yerda `b` qiymati qaytariladi. Funksiya bitta chaqiruvda hech qachon ikkita alohida `return` operatorini bajara olmaydi.

<sample-output>

3
2

</sample-output>

Funksiya qiymat qaytarmasa ham `return` operatoridan foydalanishingiz mumkin. Bunda uning vazifasi funksiya bajarilishini tugatishdir:

```python
def greet(name):
    if name == "":
        print("???")
        return
    print("Hello there,", name)

greet("Emily")
greet("")
greet("Mark")
```

Agar argument (u `name` o'zgaruvchisida saqlanadi) bo'sh satr bo'lsa, funksiya `???` ni chiqaradi va chiqib ketadi.

<sample-output>

Hello there, Emily
???
Hello there, Mark

</sample-output>

## Funksiyalarning qaytargan qiymatlaridan foydalanish

Funksiyalarning qaytarilgan qiymatlarini o'zgaruvchilarda saqlash mumkinligini allaqachon bilamiz:

```python
def my_sum(a, b):
    return a + b

result = my_sum(4, 6)
print("The sum is", result)
```

<sample-output>

The sum is 10

</sample-output>

Funksiyaning qaytargan qiymati boshqa har qanday qiymat kabi qiymatdir. Uni `print` buyrug'iga argument sifatida berish uchun o'zgaruvchida saqlash shart emas:

```python
print("The sum is", my_sum(4, 6))
```

Funksiyaning qaytargan qiymati boshqa funksiyaning argument-iga aylanishi mumkin:

```python
def my_sum(a, b):
    return a+b

def difference(a, b):
    return a-b

result = difference(my_sum(5, 2), my_sum(2, 3))
print("The result is", result)
```

<sample-output>

The result is 2

</sample-output>

Bu holda ichki funksiya chaqiruvlari `my_sum(5, 2)` va `my_sum(2, 3)` birinchi bajariladi. Ular qaytargan qiymatlar (7 va 5) tashqi funksiya chaqiruvining argument-lari sifatida ishlatiladi.

Tashqi funksiya chaqiruvi `difference(7, 5)` 2 qiymatini qaytaradi, u `result` o'zgaruvchisida saqlanadi va chiqariladi.

Xulosa qilib aytganda, funksiyalar qaytargan qiymatlar Python-dagi boshqa har qanday qiymat kabi ishlaydi. Ularni chiqarish, o'zgaruvchilarda saqlash, expression (ifoda)-larda ishlatish va boshqa funksiya chaqiruvlarida argument sifatida foydalanish mumkin.

## return va print o'rtasidagi farq

Ba'zan funksiyaning qiymatni _qaytarishi_ va funksiya ichidagi _print operatori_ o'rtasidagi farq chalkash bo'lishi mumkin. Ikki qiymatdan qaysi biri kattaligini aniqlaydigan funksiyani amalga oshirishning ikki xil usulini ko'rib chiqaylik:

```python
def max1(a, b):
    if a > b:
        return a
    else:
        return b

def max2(a, b):
    if a > b:
        print(a)
    else:
        print(b)

result = max1(3, 5)
print(result)

max2(7, 2)
```

<sample-output>

5
7

</sample-output>

Ikkala variant ham yaxshi ishlayotganday ko'rinadi, chunki maksimal qiymatlar to'g'ri chiqarilmoqda. Biroq ikkalasi o'rtasida tub farq bor. Ikki funksiyadan birinchisi, `max1`, o'zi hech narsa chiqarmaydi, buning o'rniga kattaroq qiymatni _qaytaradi_. Agar quyidagi qatorni bajarsak

```python
max1(3, 5)
```

hech narsa sodir bo'lmayotganday tuyuladi. Funksiyaning qaytargan qiymati funksiyani chaqirgan kodda qandaydir tarzda _ishlatilishi_ kerak. Masalan, uni o'zgaruvchida saqlab, chiqarish mumkin:

```python
result = max1(3, 5)
print(result)
```

Ikkinchi variant, `max2`, kattaroq qiymatni chiqarish uchun `print` buyrug'idan _funksiya ichida_ foydalanadi. Agar qiymatni ko'rmoqchi bo'lsak, funksiyani chaqirishning o'zi yetarli

```python
max2(7, 5)
```

va kattaroq qiymat chiqariladi. Bu qulay funksiyaning kamchiligi shundaki, funksiya hisoblagan qiymat uni chaqirgan dasturda foydalanish uchun mavjud emas. Shuning uchun qiymat qaytaradigan funksiyalar ko'pincha yaxshiroq tanlov hisoblanadi.

<programming-exercise name='Eng katta son' tmcname='part04-09_greatest_number'>

Iltimos, uchta argument oladigan `greatest_number` nomli funksiya yozing. Funksiya uchtasidan qiymati eng kattasini qaytaradi.

Funksiyadan qanday foydalanishga misol:

```python
print(greatest_number(3, 4, 1)) # 4
print(greatest_number(99, -4, 7)) # 99
print(greatest_number(0, 0, 0)) # 0
```

</programming-exercise>

<programming-exercise name='Bir xil belgilar' tmcname='part04-10_same_characters'>

Iltimos, argument sifatida bitta satr va ikkita butun son oladigan `same_chars` nomli funksiya yozing. Butun sonlar satr ichidagi indeks-larga ishora qiladi. Agar ko'rsatilgan indekslardagi ikkita belgi bir xil bo'lsa, funksiya `True` qaytarishi kerak. Aks holda, ayniqsa indekslardan biri satr chegarasidan tashqarida bo'lsa, funksiya `False` qaytaradi.

Funksiyadan qanday foydalanishga ba'zi misollar:

```python
# same characters m and m
print(same_chars("programmer", 6, 7)) # True

# different characters p and r
print(same_chars("programmer", 0, 4)) # False

# the second index is not within the string
print(same_chars("programmer", 0, 12)) # False
```

</programming-exercise>

<programming-exercise name="Birinchi, ikkinchi va oxirgi so'zlar" tmcname='part04-11_first_second_last'>

Iltimos, uchta funksiya yozing: `first_word`, `second_word` va `last_word`. Har bir funksiya argument sifatida satr oladi.

Nomlaridan ko'rinib turganidek, funksiyalar o'zlari satr argument-i sifatida olgan gapdagi birinchi, ikkinchi yoki oxirgi so'zni qaytaradi.

Har bir holatda argument satrida kamida ikkita alohida so'z bor va barcha so'zlar aynan bitta probel belgisi bilan ajratilgan deb faraz qilishingiz mumkin. Argument satrlarining boshida yoki oxirida probellar bo'lmaydi.

```python
sentence = "it was a dark and stormy python"

print(first_word(sentence)) # it
print(second_word(sentence)) # was
print(last_word(sentence)) # python
```

<sample-output>

it
was
python

</sample-output>

```python
sentence = "it was"

print(second_word(sentence)) # was
print(last_word(sentence)) # was
```

</programming-exercise>

## Argument turi

Hozirgacha uchratgan ma'lumot turlarining qisqacha takrori:

Tur           | Python ma'lumot turi | Misol
:-------------|:----------------:|------
butun son (integer)       | `int`            | `23`
haqiqiy son (floating point number) | `float`  | `-0.45`
satr (string)        | `str`            | `"Peter Python"`
mantiqiy qiymat (boolean) | `bool`           | `True`

Funksiyani chaqirganingizda, u faqat berilgan argument-lar to'g'ri turda bo'lgandagina to'g'ri ishlaydi. Keling, misolni ko'rib chiqaylik:

```python
def print_many_times(message, times):
    while times > 0:
        print(message)
        times -= 1
```

Funksiyani quyidagicha chaqirsak, u kutilganidek ishlaydi:

```python
print_many_times("Hello there", 5)
```

<sample-output>

Hello there
Hello there
Hello there
Hello there
Hello there

</sample-output>

Biroq, agar funksiyaga noto'g'ri turdagi argument bersak, u ishlamaydi:

```python
print_many_times("Hello there", "Emily")
```

<sample-output>

TypeError: '>' not supported between instances of 'str' and 'int'

</sample-output>

Muammo shundaki, ikkinchi parametr `times` funksiya ta'rifining 2-qatorida butun son `0` bilan solishtiriladi. Berilgan argument `"Emily"` bo'lib, bu butun son emas, satrdir. Satrlar va butun sonlarni bunchalik oddiy solishtirib bo'lmaydi, shuning uchun xato yuzaga keladi.

Bunday muammolarning oldini olish uchun funksiya ta'riflaringizga _type hints (tur ko'rsatmalari)_ kiritishingiz mumkin. Tur ko'rsatmasi funksiya uchun mo'ljallangan argument turini belgilaydi:

```python
def print_many_times(message : str, times : int):
    while times > 0:
        print(message)
        times -= 1
```

Bu funksiyadan foydalanayotgan har bir kishiga `message` da saqlanadigan argument satr, `times` da saqlanadigan argument esa butun son bo'lishi kerakligini bildiradi.

Xuddi shunday, funksiyaning qaytariladigan qiymatiga ham funksiya ta'rifida ishora qilish mumkin:

```python
def ask_for_name() -> str:
    name = input("Mikä on nimesi? ")
    return name
 ```

Bu funksiyadan foydalanuvchiga funksiya satr qaytarishi kerakligini bildiradi.

**Eslatma:** Tur ko'rsatmasi (type hinting) so'zma-so'z faqat argument yoki qaytariladigan qiymat turi haqida ishoradir. Bu turning kafolati emas va tur xatolaridan himoya ham emas. Agar funksiya noto'g'ri turdagi argument olsa yoki noto'g'ri turdagi qiymat qaytarsa, funksiya baribir bajariladi, ammo to'g'ri ishlamasligi mumkin.

<!---
A quiz to review the contents of this section:

<quiz id="fb289a3b-288a-5a9f-b3d2-07ceae5866ea"></quiz>
-->
