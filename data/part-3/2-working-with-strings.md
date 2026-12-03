---
path: '/part-3/2-working-with-strings'
title: 'Satrlar bilan ishlash'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz `+` va `*` operator (operator)larini string (satr)lar bilan ishlata olasiz
- Siz satr uzunligini qanday aniqlashni bilib olasiz
- Siz satrlarni indekslash nimani anglatishini bilib olasiz
- Siz satr ichidan qism satrlarni qanday qidirishni bilib olasiz

</text-box>

## Satr amallari

Satrlarni `+` operatori bilan birlashtirish, ya'ni _concatenation (konkatenatsiya)_ qilish mumkin:

```python
begin = "ex"
end = "ample"
word = begin+end
print(word)
```

<sample-output>

example

</sample-output>

`*` operatorini ikkinchi operand butun son bo'lganda satr bilan ham ishlatish mumkin. Shunda satr operandi butun son bilan ko'rsatilgan marta takrorlanadi. Masalan, bu ishlaydi:

```python
word = "banana"
print(word*3)
```

<sample-output>

bananabananabanana

</sample-output>

Satr amallarini sikl (loop) bilan birga ishlatib, piramida chizadigan dastur yozishimiz mumkin:

```python
n = 10 # number of layers in the pyramid
row = "*"

while n > 0:
    print(" " * n + row)
    row += "**"
    n -= 1
```

Bu quyidagini chiqaradi:

```x
          *
         ***
        *****
       *******
      *********
     ***********
    *************
   ***************
  *****************
 *******************
```

Sikl ichidagi `print` buyrug'i `n` ta probel bilan boshlanadigan va undan keyin `row` o'zgaruvchisida saqlangan narsa keladigan qatorni chiqaradi. So'ng `row` o'zgaruvchisi oxiriga ikkita yulduzcha qo'shiladi va `n` o'zgaruvchisining qiymati 1 ga kamayadi.

<in-browser-programming-exercise name="Ko'paytirilgan satr" tmcname="part03-08_string_multiplied">

Iltimos, foydalanuvchidan satr va miqdorni so'raydigan program (dastur) yozing. So'ng dastur satrni miqdor bilan ko'rsatilgan marta chiqaradi. Chiqarilgan matn butunlay bir qatorda bo'lishi, qo'shimcha probel yoki belgilar qo'shilmasligi kerak.

Kutilayotgan natijaga misol:

<sample-output>

Please type in a string: **hiya**
Please type in an amount: **4**
hiyahiyahiyahiya

</sample-output>

</in-browser-programming-exercise>

## Satrning uzunligi va indeksi

`len` function (funksiya)-si satrdagi belgilar sonini qaytaradi, u doim butun son qiymatdir. Masalan, `len("hey")` 3 ni qaytaradi, chunki `hey` satrida uchta belgi bor.

Quyidagi dastur foydalanuvchidan satr so'raydi va uni "tagiga chizilgan" holda chiqaradi. Dastur ikkinchi qatorda kiritilgan satr uzunligicha `-` belgilarini chiqaradi:

```python
input_string = input("Please type in a string: ")
print(input_string)
print("-"*len(input_string))
```

<sample-output>

Please type in a string: **Hi there!**

<pre>
Hi there!
---------
</pre>

</sample-output>

Satr uzunligiga satrdagi barcha belgilar, shu jumladan probellar ham kiradi. Masalan, `bye bye` satrining uzunligi 7.

<in-browser-programming-exercise name="Uzunroq satr" tmcname="part03-09_longer_string">

Iltimos, foydalanuvchidan ikkita satr so'raydigan va ikkalasidan qaysi biri uzunroq bo'lsa, o'shani, ya'ni belgilari ko'proq bo'lganini chiqaradigan dastur yozing. Agar satrlar uzunligi teng bo'lsa, dastur "The strings are equally long" deb chiqarishi kerak.

Kutilayotgan natijaga bir nechta misol:

<sample-output>

Please type in string 1: **hey**
Please type in string 2: **hiya**
hiya is longer

</sample-output>

<sample-output>

Please type in string 1: **howdy doody**
Please type in string 2: **hola**
howdy doody is longer

</sample-output>

<sample-output>

Please type in string 1: **hey**
Please type in string 2: **bye**
The strings are equally long

</sample-output>

</in-browser-programming-exercise>

Satrlar mohiyatan belgilar ketma-ketligi bo'lgani uchun, satrdagi har qanday alohida belgini olish ham mumkin. `[]` operatori qavslar ichida ko'rsatilgan _index (indeks)_ ga ega belgini topadi.

Indeks satrdagi o'rinni bildiradi va noldan boshlab sanaladi. Satrdagi birinchi belgi 0 indeksiga, ikkinchi belgi 1 indeksiga ega va hokazo.

<img src="3_2_1.png">

Masalan, bu dastur

```python

input_string = input("Please type in a string: ")
print(input_string[0])
print(input_string[1])
print(input_string[3])

```

quyidagini chiqaradi:

<sample-output>

Please type in a string: **monkey**
m
o
k

</sample-output>

Satrdagi birinchi belgi 0 indeksiga ega bo'lgani uchun, oxirgi belgi _uzunlik - 1_ indeksiga ega. Quyidagi dastur satrning birinchi va oxirgi belgilarini chiqaradi:

```python
input_string = input("Please type in a string: ")
print("First character: " + input_string[0])
print("Last character: " + input_string[len(input_string) - 1])
```

<sample-output>

Please type in a string: **testing**
First character: t
Last character: g

</sample-output>

Quyidagi dastur satrdagi barcha belgilar bo'ylab birinchisidan oxirgisigacha yuradi:

```python
input_string = input("Please type in a string: ")
index = 0
while index < len(input_string):
    print(input_string[index])
    index += 1
```

<sample-output>

Please type in a string: **test**
t
e
s
t

</sample-output>

Satr oxiridan boshlab sanalgan belgilarga murojaat qilish uchun manfiy indekslashdan ham foydalanishingiz mumkin. Satrdagi oxirgi belgi -1 indeksida, oxiridan ikkinchi belgi -2 indeksida va hokazo. `input_string[-1]` ni `input_string[len(input_string) - 1]` ning qisqa yozuvi deb tasavvur qilishingiz mumkin.

<img src="3_2_2.png">

Yuqoridagi misolni manfiy indekslash bilan soddalashtirish mumkin:

```python
input_string = input("Please type in a string: ")
print("First character: " + input_string[0])
print("Last character: " + input_string[-1])
```

<sample-output>

Please type in a string: **testing**
First character: t
Last character: g

</sample-output>

## IndexError: string index out of range

Agar yuqoridagi misollarni o'zingiz sinab ko'rgan bo'lsangiz, _IndexError: string index out of range_ xato xabariga allaqachon duch kelgan bo'lishingiz mumkin. Bu xato (error) satrda mavjud bo'lmagan indeksga murojaat qilmoqchi bo'lsangiz paydo bo'ladi.

```python
input_string = input("Please type in a string: ")
print("The tenth character: " + input_string[9])
```

<sample-output>

Please type in a string: **introduction to programming**
The tenth character: i

</sample-output>

<sample-output>

Please type in a string: **python**

Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
IndexError: string index out of range

</sample-output>

Ba'zan indekslash xatosi koddagi xatolik (bug)dan kelib chiqadi. Masalan, satrdagi oxirgi belgiga murojaat qilishda juda uzoqqa indekslash ancha keng tarqalgan:

```python
input_string = input("Please type in a string: ")
print("Last character: " + input_string[len(input_string)])
```

Satr indekslash noldan boshlangani uchun, oxirgi belgi `len(input_string)` da emas, `len(input_string) - 1` indeksida joylashgan.

Dastur foydalanuvchi kiritgan ma'lumot keltirib chiqaradigan xatolarga tayyor bo'lishi kerak bo'lgan holatlar bor:

```python
input_string = input("Please type in a string: ")
if len(input_string) > 0:
    print("First character: " + input_string[0])
else:
    print("The input string is empty. There is no first character.")
```

Yuqoridagi misolda, agar dasturchi kiritilgan satr uzunligini tekshirishni kiritmaganida, nol uzunlikdagi satr xatoga sabab bo'lar edi. Nol uzunlikdagi satr bo'sh satr deb ham ataladi va bu yerda uni kiritish so'rovida shunchaki Enter tugmasini bosish orqali hosil qilish mumkin.

<in-browser-programming-exercise name="Oxiridan boshigacha" tmcname="part03-10_end_to_beginning">

Iltimos, foydalanuvchidan satr so'raydigan dastur yozing. So'ng dastur kiritilgan satrni teskari tartibda, oxiridan boshigacha chiqaradi. Har bir belgi alohida qatorda bo'lishi kerak.

Kutilayotgan natijaga misol:

<sample-output>

Please type in a string: **hiya**
a
y
i
h

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Ikkinchi va oxiridan ikkinchi belgilar" tmcname="part03-11_second_and_second_to_last">

Iltimos, foydalanuvchidan satr so'raydigan dastur yozing. So'ng dastur ikkinchi belgi va oxiridan ikkinchi belgi bir xil yoki yo'qligiga qarab xabar chiqaradi. Quyidagi misollarga qarang.

<sample-output>

Please type in a string: **python**
The second and the second to last characters are different

</sample-output>

<sample-output>

Please type in a string: **pascal**
The second and the second to last characters are a

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Panjara belgilaridan chiziq" tmcname="part03-12_line_of_hashes">

Iltimos, kengligi foydalanuvchi tomonidan tanlanadigan panjara (hash) belgilaridan iborat chiziqni chiqaradigan dastur yozing.

<sample-output>

Width: **3**
<pre>
###
</pre>

</sample-output>

<sample-output>

Width: **8**
<pre>
########
</pre>

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Panjara belgilaridan to'rtburchak" tmcname="part03-13_rectangle_of_hashes">

Iltimos, oldingi dasturni balandlikni ham so'raydigan va shunga mos ravishda panjara belgilaridan to'rtburchak chiqaradigan qilib o'zgartiring.

<sample-output>

Width: **10**
Height: **3**
##########
##########
##########

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Tagiga chizish" tmcname="part03-14_underlining">

Iltimos, sikl yordamida foydalanuvchidan satrlarni so'raydigan dastur yozing. Dastur har bir satrni quyidagi misollarda ko'rsatilganidek tagiga chizilgan holda chiqaradi. Bajarilish foydalanuvchi bo'sh satr kiritganda, ya'ni so'rovda shunchaki Enter bosganda tugaydi.

<sample-output>

Please type in a string: **Hi there!**
<pre>
Hi there!
---------
</pre>
Please type in a string: **This is a test**
<pre>
This is a test
--------------
</pre>
Please type in a string: **a**
<pre>
a
-
</pre>
Please type in a string:

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="O'ngga tekislangan" tmcname="part03-15_right_aligned">

Iltimos, foydalanuvchidan satr so'raydigan va uni aynan 20 ta belgi ko'rsatiladigan qilib chiqaradigan dastur yozing. Agar kiritilgan satr 20 belgidan qisqa bo'lsa, qator boshi `*` belgilari bilan to'ldiriladi.

Kiritilgan satr ko'pi bilan 20 belgi uzunlikda deb hisoblashingiz mumkin.

<sample-output>

Please type in a string: **python**
<pre>
**************python
</pre>

</sample-output>

<sample-output>

Please type in a string: **alongerstring**
<pre>
*******alongerstring
</pre>

</sample-output>

<sample-output>

Please type in a string: **averyverylongstring**
<pre>
*averyverylongstring
</pre>

</sample-output>


</in-browser-programming-exercise>

<in-browser-programming-exercise name="Ramkaga olingan so'z" tmcname="part03-16_framed_word">

Iltimos, foydalanuvchidan satr so'raydigan va so'z markazda bo'lgan `*` belgilaridan iborat ramka chiqaradigan dastur yozing. Ramka kengligi 30 belgi bo'lishi kerak. Kiritilgan satr doim ramka ichiga sig'adi deb hisoblashingiz mumkin.

Agar kiritilgan satr uzunligi toq son bo'lsa, so'zni ikki mumkin bo'lgan markaziy joylashuvning istalganida chiqarishingiz mumkin.

<sample-output>

Word: **testing**
<pre>
******************************
*          testing           *
******************************
</pre>

</sample-output>

<sample-output>

Word: **python**
<pre>
******************************
*           python           *
******************************
</pre>

</sample-output>

</in-browser-programming-exercise>


## Qism satrlar va kesmalar

Satrning _substring (qism satr)_i — satrning bir qismini tashkil etuvchi belgilar ketma-ketligi. Masalan, `example` satri `exam`, `amp` va `ple` kabi qism satrlarni o'z ichiga oladi. Python dasturlashda qism satrlarni tanlash jarayoni odatda _slicing (kesib olish)_ deb ataladi, qism satr esa ko'pincha satrning _slice (kesmasi)_ deb yuritiladi. Bu ikki atamani ko'pincha bir-birining o'rniga ishlatish mumkin.

Agar ajratib olmoqchi bo'lgan kesmaning boshlang'ich va oxirgi indekslarini bilsangiz, buni `[a:b]` yozuvi bilan qilishingiz mumkin. Bu kesma `a` indeksidan boshlanib, `b` indeksidan oldingi oxirgi belgida tugashini bildiradi, ya'ni birinchisini qo'shgan, lekin oxirgisini qo'shmagan holda. Indekslarni indekslangan belgining chap tomoniga chizilgan ajratuvchi chiziqlar deb tasavvur qilishingiz mumkin, quyidagi rasmda ko'rsatilganidek:

<img src="3_2_3.png">

Keling, kesib olingan ba'zi satrlarni yaqinroq ko'rib chiqaylik:

```python
input_string = "presumptious"

print(input_string[0:3])
print(input_string[4:10])

# if the beginning index is left out, it defaults to 0
print(input_string[:3])

# if the end index is left out, it defaults to the length of the string
print(input_string[4:])
```

<sample-output>

pre
umptio
pre
umptious

</sample-output>

<text-box variant='hint' name='Yarim ochiq intervallar'>

Python satrlarini qayta ishlashda `[a:b]` intervali _yarim ochiq_ bo'lib, bu holda boshlang'ich `a` indeksidagi belgi intervalga kiradi, lekin oxirgi `b` indeksidagi belgi kiritilmaydi. Nima uchun bunday?

Bu xususiyatning chuqur sababi yo'q. Aksincha, bu boshqa dasturlash tillaridan meros qolgan an'anadir.

Yarim ochiq intervallar noodatiy tuyulishi mumkin, lekin amalda ularning ba'zi afzalliklari bor. Masalan, kesma uzunligini `b-a` bilan osongina hisoblash mumkin. Boshqa tomondan, oxirgi `b` indeksidagi belgi kesmaga kirmasligini doim esda tutish kerak.

</text-box>

<in-browser-programming-exercise name="Qism satrlar, 1-qism" tmcname="part03-17_substrings_part_1">

Iltimos, foydalanuvchidan satr kiritishni so'raydigan dastur yozing. So'ng dastur birinchi belgidan boshlanadigan barcha qism satrlarni eng qisqasidan eng uzunigacha chiqaradi. Quyidagi misolga qarang.

<sample-output>

Please type in a string: **test**
t
te
tes
test

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Qism satrlar, 2-qism" tmcname="part03-18_substrings_part_2">

Iltimos, foydalanuvchidan satr kiritishni so'raydigan dastur yozing. So'ng dastur oxirgi belgi bilan tugaydigan barcha qism satrlarni eng qisqasidan eng uzunigacha chiqaradi. Quyidagi misolga qarang.

<sample-output>

Please type in a string: **test**
t
st
est
test

</sample-output>

</in-browser-programming-exercise>

## Qism satrlarni qidirish

`in` operatori satrda ma'lum bir qism satr bor-yo'qligini aytib bera oladi. `a in b` mantiqiy ifodasi (Boolean expression), agar `b` `a` qism satrini o'z ichiga olsa, to'g'ri bo'ladi.

Masalan, bu kod bo'lagi

```python
input_string = "test"

print("t" in input_string)
print("x" in input_string)
print("es" in input_string)
print("ets" in input_string)
```

quyidagini chiqaradi:

<sample-output>

True
False
True
False

</sample-output>

Quyidagi dastur foydalanuvchiga dasturga qattiq kodlangan satr ichidan qism satrlarni qidirish imkonini beradi:

```python
input_string = "perpendicular"

while True:
    substring = input("What are you looking for? ")
    if substring in input_string:
        print("Found it")
    else:
        print("Not found")
```

<sample-output>

What are you looking for? **perp**
Found it
What are you looking for? **abc**
Not found
What are you looking for? **pen**
Found it
...

</sample-output>

<in-browser-programming-exercise name="Unli harflarni o'z ichiga oladimi" tmcname="part03-19_does_it_contain_vowels">

Iltimos, foydalanuvchidan satr kiritishni so'raydigan dastur yozing. So'ng dastur satr a, e yoki o unli harflaridan birortasini o'z ichiga olishiga qarab turli xabarlarni chiqaradi.

Kiritilgan satr butunlay kichik harflarda bo'ladi deb hisoblashingiz mumkin. Quyidagi misollarga qarang.

<sample-output>

Please type in a string: **hello there**
a not found
e found
o found

</sample-output>

<sample-output>

Please type in a string: **hiya**
a found
e not found
o not found

</sample-output>


</in-browser-programming-exercise>

`in` operatori mantiqiy qiymat (boolean) qaytaradi, shuning uchun u faqat qism satr satrda mavjud _yoki yo'qligini_ aytadi, lekin u aynan _qayerda_ ekanini topishda foydasiz. Buning o'rniga Python-ning `find` satr method (metod)-idan foydalanish mumkin. U qidirilayotgan qism satrni argument (argument) sifatida oladi va u topilgan birinchi indeksni yoki qism satr satr ichida topilmasa `-1` ni qaytaradi.

Quyidagi rasm undan qanday foydalanilishini ko'rsatadi:

<img src="3_2_4.png">

`find` dan qanday foydalanilishiga ba'zi misollar:

```python
input_string = "test"

print(input_string.find("t"))
print(input_string.find("x"))
print(input_string.find("es"))
print(input_string.find("ets"))
```

<sample-output>

0
-1
1
-1

</sample-output>

Yuqoridagi qism satr qidirish misoli `find` yordamida amalga oshirilgan:

```python
input_string = "perpendicular"

while True:
    substring = input("What are you looking for? ")
    index = input_string.find(substring)
    if index >= 0:
        print(f"Found it at the index {index}")
    else:
        print("Not found")
```

<sample-output>

What are you looking for? **perp**
Found it at the index 0
What are you looking for? **abc**
Not found
What are you looking for? **pen**
Found it at the index 3
...

</sample-output>

<text-box variant='hint' name='Metodlar'>

Yuqorida biz `find` satr _metod_idan foydalandik. Metodlar oldingi qismda ko'rib chiqilgan _funksiyalar_ga ancha o'xshash ishlaydi. Ularni funksiyalardan ajratib turadigan narsa shundaki, metodlar doim ular chaqirilayotgan _object (obyekt)_ga bog'langan bo'ladi. Obyekt — metod chaqiruvida metoddan oldin nomi keltirilgan mohiyat. `find` holatida obyekt — metod o'z argument-i sifatida olgan qism satrni qidiradigan satrdir.

</text-box>

<in-browser-programming-exercise name="Birinchi qism satrni topish" tmcname="part03-20_find_first_substring">

Iltimos, foydalanuvchidan satr va bitta belgi kiritishni so'raydigan dastur yozing. So'ng dastur foydalanuvchi ko'rsatgan belgi bilan boshlanadigan birinchi uch belgili kesmani chiqaradi. Kiritilgan satr kamida uch belgi uzunlikda deb hisoblashingiz mumkin. Dastur uchta belgini chiqarishi kerak, aks holda hech narsa chiqarmasligi kerak.

Qidirilayotgan belgining birinchi uchrashidan keyin satrda ikkitadan kam belgi qolgan holatga alohida e'tibor bering. Bunday holda hech narsa chiqarilmasligi kerak va dastur bajarilishida hech qanday indekslash xatolari bo'lmasligi kerak.

<sample-output>

Please type in a word: **mammoth**
Please type in a character: **m**
mam

</sample-output>

<sample-output>

Please type in a word: **banana**
Please type in a character: **n**
nan

</sample-output>

<sample-output>

Please type in a word: **tomato**
Please type in a character: **x**

</sample-output>

<sample-output>

Please type in a word: **python**
Please type in a character: **n**

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Barcha qism satrlarni topish" tmcname="part03-21_find_all_substrings">

Iltimos, oldingi dasturning kengaytirilgan versiyasini yozing, u _kamida uch belgi uzunlikdagi barcha qism satrlarni_ chiqaradi va ular foydalanuvchi ko'rsatgan belgi bilan boshlanadi. Kiritilgan satr kamida uch belgi uzunlikda deb hisoblashingiz mumkin.

<sample-output>

Please type in a word: **mammoth**
Please type in a character: **m**
mam
mmo
mot

</sample-output>

<sample-output>

Please type in a word: **banana**
Please type in a character: **n**
nan

</sample-output>

**Maslahat:** quyidagi misol bu mashqni qanday yechish mumkinligi haqida sizga ilhom berishi mumkin:

```python
word = input("Word: ")
while True:
    if len(word) == 0:
        break
    print(word)
    word = word[2:]
```

<sample-output>

Word: **mammoth**
mammoth
mmoth
oth
h

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Ikkinchi uchrash" tmcname="part03-22_second_occurrence">

Iltimos, qism satrning _ikkinchi_ uchrashini topadigan dastur yozing. Agar ikkinchi (yoki birinchi) uchrash bo'lmasa, dastur shunga mos xabar chiqarishi kerak.

Bu mashqda uchrashlar bir-birining ustiga tushishi _mumkin emas_. Masalan, `aaaa` satrida `aa` qism satrining ikkinchi uchrashi 2 indeksida.

Kutilayotgan natijaga bir nechta misol:

<sample-output>

Please type in a string: **abcabc**
Please type in a substring: **ab**
The second occurrence of the substring is at index 3.

</sample-output>

<sample-output>

Please type in a string: **methodology**
Please type in a substring: **o**
The second occurrence of the substring is at index 6.

</sample-output>

<sample-output>

Please type in a string: **aybabtu**
Please type in a substring: **ba**
The substring does not occur twice in the string.

</sample-output>

</in-browser-programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="6bfa7eab-80de-52e2-afe5-285af914099f"></quiz>
-->
