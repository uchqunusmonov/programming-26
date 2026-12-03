---
path: '/part-3/4-defining-functions'
title: 'Funksiyalarni aniqlash'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz o'z function (funksiya)laringizni qanday yozish va chaqirishni bilib olasiz
- Siz funksiyaning argument (argument) va parameter (parametr)i nimani anglatishini tushunasiz
- Siz o'z funksiyalaringizda parametrlarni aniqlay olasiz

</text-box>

## Parsons Code Lab

Helsinki universitetida informatika ta'limi bo'yicha olib borilayotgan tadqiqotlar doirasida yangi dasturlash mashqlari dasturi — Parsons Code Lab ishlab chiqilmoqda. Ushbu dasturda siz dasturlash mashqlarini [Parsons masalalari](https://en.wikipedia.org/wiki/Parsons_problem) shaklida, kod bloklarini tartiblash va to'ldirish orqali yechasiz.

Quyidagi havolani bosib, siz hozirgacha o'rgangan ko'plab asosiy dasturlash tushunchalarini takrorlash imkonini beradigan mashqlar to'plamiga kirasiz: loop (sikl)lar, shartli operatorlar, satr amallari va hokazo. Bu mashqlar ixtiyoriy qo'shimcha material bo'lib, baholashga hech qanday ta'sir qilmaydi. Biroq kurs o'qituvchisi dasturning o'qituvchi paneli orqali mashq urinishlari statistikasini ko'ra oladi.

[Mashqlarga o'tish](https://parsonscodelab.web.helsinki.fi/laurasini/set/introduction-to-programming-halfway-review)

Iltimos, dastur faol ishlab chiqilayotganini va ba'zi muammolar bo'lishi mumkinligini inobatga oling.
Iltimos, anonim fikr-mulohaza so'rovnomasi orqali har qanday muammolar va fikrlaringizni bildirib, ishlab chiqishga yordam bering! Uni to'ldirish taxminan 1 daqiqa vaqt oladi, lekin keyingi ishlab chiqishga beqiyos yordam beradi.

[Fikr-mulohaza bildirish](https://elomake.helsinki.fi/lomakkeet/IYqXp/lomake.html)

Mashqlardagi faollik va fikr-mulohazalar tadqiqotda butunlay anonimlashtirilgan shaklda ishlatilishi mumkin.
Hissangiz uchun rahmat!


## Funksiyani aniqlash

Biz dasturlarimizda `len`, `print` va `input` kabi funksiyalardan allaqachon foydalandik. Bular Python-ga o'rnatilgan funksiyalar bo'lib, qaysi muhitda dasturlashimizdan qat'i nazar, doim bizning ixtiyorimizda. Biroq o'z funksiyalaringizni aniqlash ham mumkin.

Funksiyadan foydalanishdan oldin u aniqlanishi kerak. Har qanday funksiya ta'rifi _define (aniqlash)_ so'zining qisqartmasi bo'lgan `def` kalit so'zi bilan boshlanadi. Keyin funksiyaning _nomi_, undan keyin qavslar va ikki nuqta belgisi keladi. Bu funksiyaning _sarlavhasi (header)_ deb ataladi. Shundan so'ng, xuddi `while` va `if` bloklari kabi chekinish bilan, funksiyaning _tanasi (body)_ keladi.

Masalan, quyidagi kod `message` funksiyasini aniqlaydi:

```python
def message():
    print("This is my very own function!")
```

Agar yuqoridagi dastur bajarilsa, hech narsa sodir bo'lmayotganday tuyuladi. Buning sababi shundaki, funksiya tanasidagi kod faqat funksiya _chaqirilganda_ bajariladi.

Funksiyani chaqirish kodingizda uning nomini keltirish kabi oddiy. Yuqoridagi dastur oxiriga funksiya chaqiruvini qo'shish, mana bunday

```python
def message():
    print("This is my very own function!")

message()
```
chiqarilgan operatorga olib keladi:

<sample-output>

This is my very own function!

</sample-output>

Funksiya aniqlangandan so'ng uni bir necha marta chaqirish mumkin:

```python
def message():
    print("This is my very own function!")

message()
message()
message()
```

<sample-output>

This is my very own function!
This is my very own function!
This is my very own function!

</sample-output>

<text-box variant='hint' name="O'z funksiyalaringizni sinash">

Eslatma: bundan buyon bu kursdagi mashqlarning ko'pchiligi sizdan o'z funksiya(lar)ingizni yozishni so'raydi.

Dastur faqat funksiyalardan iborat bo'lsa, uni bajarish hech qanday ta'sir ko'rsatmayotganday tuyuladi. Quyidagi kod print operatori bo'lishiga qaramay, hech narsa chiqarmaydi:

```python
def greet():
    print("Hi!")
```

Hech narsa chiqarilmasligining sababi shundaki, `greet` funksiyasi tanasidagi kod faqat funksiya chaqirilganda bajariladi.

Funksiyadan pastdagi "asosiy" dastur dasturni sinash mumkin bo'lishi uchun tegishli funksiya chaqiruvlarini o'z ichiga olishi kerak. Aslida Python funksiya ta'riflari ichida bo'lmagan barcha kodni _asosiy funksiya (main function)_ qismi deb hisoblaydi, u fayl o'zi baholanganda yoki bajarilganda ishga tushadi. Shunday qilib, funksiya chaqiruvini qo'shaylik:

```python
def greet():
    print("Hi!")

# All code not within function definitions is part of
# the main function of the program
# Calling our function:

greet()
```

**Muhim**: ushbu kursda mashq fayllarida ishga tushiriladigan avtomatik testlar bo'sh asosiy funksiyani talab qiladi. Yechimingizning asosiy funksiyasida hech qanday buyruq qolmasligi kerak. Ya'ni, sinash uchun o'zingiz ishlatadigan har qanday kod maxsus belgilangan `if` bloki ichida bo'lishi kerak:

```python
def greet():
    print("Hi!")

# Write your main function within a block like this:
if __name__ == "__main__":
    greet()
```

Yuqoridagi blokdan tashqarida qolgan har qanday kod xatoga sabab bo'ladi:

<img src="3_4_1.png">

Bunday qilishdan maqsad — yechimingiz toza sahifadan boshlab sinalishini ta'minlash, chunki testlar ko'pincha funksiyalaringiz nimani chiqarishini tekshiradi. Shuni ham bilish kerakki, testlar `if __name__ == "__main__"` bloki ichidagi hech qanday kodni bajarmaydi, shuning uchun mashq talablarini bajarish uchun kerak bo'lgan hech qanday kodni blok ichiga joylashtirmaslik kerak.

</text-box>

<in-browser-programming-exercise name="Yetti aka-uka" tmcname="part03-28_seven_brothers">

Iltimos, `seven_brothers` nomli funksiya yozing. Funksiya chaqirilganda, u quyidagi misoldagidek yetti aka-ukaning ismlarini alifbo tartibida chiqarishi kerak. Aka-ukalar haqida batafsil ma'lumot uchun [1-qismdagi shunga o'xshash nomli mashq](/part-1/1-getting-started#programming-exercise-fix-the-code-seven-brothers)ga qarang.


<sample-output>

Aapo
Eero
Juhani
Lauri
Simeoni
Timo
Tuomas

</sample-output>

</in-browser-programming-exercise>

## Funksiya argumentlari

Funksiyalar ko'pincha bir yoki bir nechta _argument_ oladi, ular funksiya nima qilishiga ta'sir qilishi mumkin. Masalan, Python-ning o'rnatilgan `print` va `input` funksiyalari argument(lar) sifatida ko'rsatilishi kerak bo'lgan matnni oladi:

```python
print("Hi!")                           # argument is the string "Hi!"
name = input("What is your name? ")    # argument is the string "What is your name? "
print(name)                            # argument is the value of the variable name
```

Avval _argument_ va _parameter_ atamalari ko'pincha bir xil narsani bildirish uchun ishlatilishi aytib o'tilgan edi. Farq shundaki, _argument_ funksiya chaqirilganda unga uzatiladigan ma'lumotlar uchun ishlatiladi, funksiya _ichida_ esa argument-lar _parametrlar_ deb ataladigan variable (o'zgaruvchi)-larga tayinlanadi. Taxminan, funksiya chaqirilganda uzatilgan ma'lumot bo'laklarini argument deb ataymiz, funksiyani aniqlayotganimizda esa ularni parametr deb ataymiz.

Bu befoyda semantik farqdek tuyulishi mumkin va vaziyatni yanada chalkashtirish uchun, barcha manbalar ham bu ta'rifga amal qilmaydi. Biroq ushbu kursda biz farqni aniq saqlashga harakat qilamiz, chunki to'g'ri terminologiyani bilish sizga ushbu kurs materialidan tashqari boshqa manbalarni tushunishga ham yordam beradi.

Keling, argument oladigan ba'zi funksiyalarni aniqlaylik. Funksiya ta'rifida parametrlar funksiya nomidan keyingi qavslar ichida aniqlanadi:

```python
def hello(target):
    print("Hello", target)
```

Bu funksiyani ikki marta chaqirish, mana bunday

```python
hello("Emily")
hello("world!")
```

ikki xil salomlashishni chiqaradi:

<sample-output>

Hello Emily
Hello world!

</sample-output>

Keling, funksiya ta'rifiga yaqinroq nazar tashlaylik:

```python
def hello(target):
    print("Hello", target)
```

Birinchi qatorda, funksiya sarlavhasida, biz bu funksiya argument olishini va uni `target` nomli parametrga tayinlashini aniqladik. Funksiya tanasida `print` buyrug'i `target` da saqlangan qiymatdan foydalanadi.

Funksiya chaqirilganda, `target` parametri funksiya chaqiruvida argument sifatida berilgan qiymatga ega bo'ladi. Masalan, quyidagi funksiya chaqiruvi

```python
name = "Alan"
hello(name)
```

`target` parametrining `"Alan"` qiymatiga o'rnatilishiga sabab bo'ladi.

Funksiyalar va ularning parametrlari nomlari o'zgaruvchilar nomlari bilan bir xil tamoyillarga amal qiladi. Ular tavsiflovchi bo'lishi va asosan kichik harflar hamda pastki chiziq belgilaridan iborat bo'lishi kerak. Yana, bu ko'rsatmalarga ba'zi istisnolar bor, lekin hozircha ularni e'tiborsiz qoldiramiz.

<in-browser-programming-exercise name="Birinchi belgi" tmcname="part03-29_first_character">

Mashqda `first_character` funksiyasining loyihasi bor. Iltimos, uni o'z argument-i sifatida olgan satr (string)ning birinchi belgisini chiqaradigan qilib to'ldiring.

```python
def first_character(text):
     # write your code here

# testing the function:
if __name__ == "__main__":
    first_character('python')
    first_character('yellow')
    first_character('tomorrow')
    first_character('heliotrope')
    first_character('open')
    first_character('night')
```

<sample-output>

p
y
t
h
o
n

</sample-output>

</in-browser-programming-exercise>

<text-box variant='hint' name="Funksiyalaringizni argumentlar bilan sinash">

Funksiyangiz bir yoki bir nechta argument olganda, uni turli xil argumentlar bilan sinash tavsiya etiladi.

Ishlatayotgan argument turingizga xos "maxsus holatlar"ga alohida e'tibor bering. Agar argument nol yoki manfiy son bo'lsa, yoki butun son o'rniga haqiqiy son (floating point number) bo'lsa, funksiyangiz o'zini qanday tutadi? Argument bo'sh satr bo'lsa nima bo'ladi?

Agar mashq topshirig'i funksiya chaqiruvlarini kiritishni aniq aytmasa, yuqorida tushuntirilganidek, o'zingizning chaqiruvlaringizni asosiy funksiyaning `if` bloki ichiga erkin kiritishingiz mumkin. Testlar `if` bloki ichidagi hamma narsani e'tiborsiz qoldiradi.

</text-box>

## Ko'proq misollar

Keling, argument oladigan funksiyalarning yana bir nechta misolini ko'rib chiqaylik. Quyidagi funksiya ta'rifida parametr son:

```python
def squared(x):
    print(f"The square of the number {x} is {x * x}")

squared(2)
squared(5)
```

<sample-output>

The square of the number 2 is 4
The square of the number 5 is 25

</sample-output>

Bu funksiya ta'rifida esa funksiya tanasi ichida `if` operatori bor:

```python
def hello(name):
    if name == "Emily":
        print("Hello", name)
    else:
        print("Hi", name)

hello("Emily")
hello("Mark")
```

<sample-output>

Hello Emily
Hi Mark

</sample-output>

Bu funksiya ikkita argument oladi:

```python
def sum(x, y):
    result = x + y
    print(f"The sum of the arguments {x} and {y} is {result}")

sum(1, 2)
sum(5, 24)
```

<sample-output>

The sum of the arguments 1 and 2 is 3
The sum of the arguments 5 and 24 is 29

</sample-output>

Funksiya shuningdek argument-lari yig'indisini saqlash uchun ishlatadigan `result` yordamchi o'zgaruvchisini ham o'z ichiga oladi.

E'tibor bering, funksiya ta'rifi ichidagi parametrlar nomlarining undan tashqaridagi hech qanday o'zgaruvchilarga aloqasi yo'q. Biz yuqoridagi funksiyani xuddi shunday quyidagicha ham chaqirishimiz mumkin edi:

```python
x = 100
y = 30
sum(1, 2)
sum(x + y, 10)
```

Bu quyidagini chiqarishi kerak

<sample-output>

The sum of the arguments 1 and 2 is 3
The sum of the arguments 130 and 10 is 140

</sample-output>

Birinchi funksiya chaqiruvida parametrlarga `x = 1` va `y = 2` qiymatlari tayinlanadi. Ikkinchi funksiya chaqiruvida ular funksiya chaqiruvida ishlatilgan o'xshash nomli o'zgaruvchilardan qat'i nazar, `x = 130` va `y = 10` qiymatlarini oladi.

Biz funksiya ta'riflariga kursning keyingi qismi boshida qaytamiz.

<!--a similar warning is in sections 3-4, 4-6 and 5-1, check them all if you're changing this-->
## Ogohlantirish: funksiyalar ichida global o'zgaruvchilardan foydalanish

Yuqoridagi misollarda biz funksiya ta'riflari ichida yangi o'zgaruvchilarni tayinlash mumkinligini ko'rdik. Funksiya o'zidan tashqarida, asosiy funksiyada tayinlangan o'zgaruvchilarni ham ko'ra oladi. Bunday o'zgaruvchilar _global_ o'zgaruvchilar deb ataladi.

Funksiyalar ichidan global o'zgaruvchilardan foydalanish odatda yomon fikr. Boshqa muammolar qatori, bunday qilish topish qiyin bo'lgan xatolik (bug)larga sabab bo'lishi mumkin.

Quyida global o'zgaruvchidan "xato tufayli" foydalanadigan funksiya misoli keltirilgan:

```python
# this is a global variable
name = "Betty"

def hello(given_name):
    # using the global variable instead of the parameter by mistake
    print("Hello", name)

hello("Steve")
hello("Betty")
```

<sample-output>

Hello Betty
Hello Betty

</sample-output>

Funksiyani qancha turli argumentlar bilan chaqirmaylik, u doim global o'zgaruvchida saqlangan `"Betty"` qiymatini chiqaradi.

<in-browser-programming-exercise name="O'rtacha" tmcname="part03-30_mean">

Iltimos, uchta butun son argument-ini oladigan `mean` nomli funksiya yozing. Funksiya uchta argument-ning o'rtacha arifmetigini chiqarishi kerak.

```python
mean(5, 3, 1)
mean(10, 1, 1)
```

<sample-output>

3.0
4.0

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Ko'p marta chiqarish" tmcname="part03-31_print_many_times">

Iltimos, argument sifatida satr va butun son oladigan `print_many_times(text, times)` nomli funksiya yozing. Butun son argument-i satr argument-i necha marta chiqarilishi kerakligini belgilaydi:

```python
print_many_times("hi", 5)

print()

text = "All Pythons, except one, grow up"
times = 3
print_many_times(text, times)
```
<sample-output>

hi
hi
hi
hi
hi

All Pythons, except one, grow up.
All Pythons, except one, grow up.
All Pythons, except one, grow up.

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Panjara belgilaridan kvadrat" tmcname="part03-32_square_of_hashes">

Iltimos, butun son argument-ini oladigan `hash_square(length)` nomli funksiya yozing. Funksiya panjara (hash) belgilaridan kvadrat chiqaradi va argument kvadrat tomonining uzunligini belgilaydi.

```python
hash_square(3)
print()
hash_square(5)
```

<sample-output>

<pre>
###
###
###

#####
#####
#####
#####
#####
</pre>

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Shaxmat taxtasi" tmcname="part03-33_chessboard">

Iltimos, birlar va nollardan tuzilgan shaxmat taxtasini chiqaradigan `chessboard` nomli funksiya yozing. Funksiya taxta tomonining uzunligini belgilaydigan butun son argument-ini oladi. Tafsilotlar uchun quyidagi misollarga qarang:

```python
chessboard(3)
print()
chessboard(6)
```

<sample-output>

<pre>
101
010
101

101010
010101
101010
010101
101010
010101
</pre>

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Kvadratga o'ralgan so'z" tmcname="part03-34_word_squared">

Iltimos, satr argument-i va butun son argument-ini oladigan va quyidagi misollarda ko'rsatilganidek belgilardan kvadrat chiqaradigan `squared` nomli funksiya yozing.

```python
squared("ab", 3)
print()
squared("aybabtu", 5)
```

<sample-output>

<pre>
aba
bab
aba

aybab
tuayb
abtua
ybabt
uayba
</pre>

</sample-output>

</in-browser-programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="b04f1d8b-d207-5a8c-abbd-e42a3af7c12d"></quiz>
-->

Iltimos, ushbu haftaning materiallari bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="4420ccdc-8422-598a-9057-89b32e8f282a"></quiz>
