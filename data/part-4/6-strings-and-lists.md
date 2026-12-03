---
path: '/part-4/6-strings-and-lists'
title: 'Satrlar va ro''yxatlar haqida batafsilroq'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz satrlar (string) va ro'yxatlar (list)ni kesib olish (slicing) uchun ko'proq metod (method)lar bilan tanishasiz
- Siz satrlarning immutability (o'zgarmasligi) nimani anglatishini tushunasiz
- Siz `count` va `replace` metod-laridan foydalana olasiz

</text-box>

Siz satrning bir qismiga murojaat qilish uchun `[]` sintaksisi bilan allaqachon tanishsiz:

```python
my_string = "exemplary"
print(my_string[3:7])
```

<sample-output>

mpla

</sample-output>

Xuddi shu sintaksis ro'yxatlar bilan ham ishlaydi. Ro'yxatlarni xuddi satrlar kabi kesib olish mumkin:

```python
my_list = [3,4,2,4,6,1,2,4,2]
print(my_list[3:7])
```

<sample-output>

[4, 6, 1, 2]

</sample-output>

## Kesib olish haqida batafsilroq

Aslida `[]` sintaksisi `range` funksiyasiga juda o'xshash ishlaydi, ya'ni unga qadam ham berishimiz mumkin:

```python
my_string = "exemplary"
print(my_string[0:7:2])
my_list = [1,2,3,4,5,6,7,8]
print(my_list[6:2:-1])
```

<sample-output>

eepa
[7, 6, 5, 4]

</sample-output>

Agar indekslardan birini tushirib qoldirsak, operator (operator) odatiy holda hamma narsani qamrab oladi. Bu, boshqa narsalar qatori, satrni teskari aylantiradigan juda qisqa dastur yozish imkonini beradi:

```python
my_string = input("Please type in a string: ")
print(my_string[::-1])
```

<sample-output>

Please type in a string: **exemplary**
yralpmexe

</sample-output>

<!--a similar warning is in sections 3-4, 4-6 and 5-1, check them all if you're changing this-->
## Ogohlantirish: funksiyalar ichida global o'zgaruvchilardan foydalanish

Biz function (funksiya) ta'riflari ichida yangi variable (o'zgaruvchi)-larni tayinlash mumkinligini bilamiz, lekin funksiya o'zidan tashqarida, asosiy funksiyada tayinlangan o'zgaruvchilarni ham ko'ra oladi. Bunday o'zgaruvchilar _global_ o'zgaruvchilar deb ataladi.

Funksiyalar ichidan global o'zgaruvchilardan foydalanish odatda yomon fikr. Boshqa muammolar qatori, bunday qilish topish qiyin bo'lgan xatolik (bug)larga sabab bo'lishi mumkin.

Quyida global o'zgaruvchidan "xato tufayli" foydalanadigan funksiya misoli keltirilgan:

```python
def print_reversed(names: list):
    # using the global variable instead of the parameter by accident
    i = len(name_list) - 1
    while i >= 0:
        print(name_list[i])
        i -= 1

# here the global variable is assigned
name_list = ["Steve", "Jean", "Katherine", "Paul"]
print_reversed(name_list)
print()
print_reversed(["Huey", "Dewey", "Louie"])
```

<sample-output>

Paul
Katherine
Jean
Steve

Paul
Katherine
Jean
Steve

</sample-output>

Ikkala funksiya chaqiruvida ham to'g'ri turdagi argument (argument) bo'lishiga qaramay, funksiya doim `name_list` global o'zgaruvchisida saqlangan narsani chiqaradi.

Vaziyatni yanada chalkashtirish uchun shuni eslang: avtomatik testlar uchun funksiyalaringizni sinash kodining hammasi `if __name__ == "__main__":` blokiga joylashtirilishi kerak. Oldingi misolni o'zgartirish kerak:

```python
def print_reversed(names: list):
    # using the global variable instead of the parameter by accident
    i = len(name_list) - 1
    while i>=0:
        print(name_list[i])
        i -= 1

# All the code for testing the function should be within this block
if __name__ == "__main__":
    # here the global variable is assigned
    name_list = ["Steve", "Jean", "Katherine", "Paul"]
    print_reversed(name_list)
    print()
    print_reversed(["Huey", "Dewey", "Louie"])
```

E'tibor bering, global o'zgaruvchi endi `if` bloki ichida tayinlangan.

TMC tizimidagi avtomatik testlar `if` blokidagi hech qanday kodni ishga tushirmasdan bajariladi. Shunday qilib, bu keyingi misolda funksiya nazariy jihatdan ham ishlamas edi, chunki u testlar bajarilganda umuman mavjud bo'lmaydigan `name_list` o'zgaruvchisiga murojaat qiladi.

<programming-exercise name='Hammasi teskari' tmcname='part04-33_everything_reversed'>

Iltimos, argument sifatida satrlar ro'yxatini oladigan `everything_reversed` nomli funksiya yozing. Funksiya asl ro'yxatdagi barcha elementlari teskari aylantirilgan yangi ro'yxat qaytaradi. Shuningdek, yangi ro'yxatda elementlar tartibi ham teskari bo'lishi kerak.

Funksiya qanday ishlashi kerakligiga misol:

```python
my_list = ["Hi", "there", "example", "one more"]
new_list = everything_reversed(my_list)
print(new_list)
```

<sample-output>

['erom eno', 'elpmaxe', 'ereht', 'iH']

</sample-output>

</programming-exercise>

## Satrlar o'zgarmasdir

Satrlar va ro'yxatlar ko'p jihatdan o'xshash, ayniqsa turli operator-lar bilan o'zini tutishida. Asosiy farq shundaki, satrlar _immutable (o'zgarmas)_dir. Bu ularni o'zgartirib bo'lmasligini anglatadi.

```python
my_string = "exemplary"
my_string[0] = "a"
```

Satrlarni o'zgartirib bo'lmaydi, shuning uchun bu dasturning bajarilishi xatoga (error) sabab bo'ladi:

<sample-output>

TypeError: 'str' object does not support item assignment

</sample-output>

Agar satrni `sort` metod-i bilan saralashga urinsangiz, shunga o'xshash xato yuz beradi.

Satrlarning o'zi o'zgarmas, lekin ularni saqlovchi o'zgaruvchilar o'zgarmas emas. Satr boshqa satr bilan almashtirilishi mumkin.

Shuning uchun quyidagi ikkita misol tub jihatdan farq qiladi:

```python
my_list = [1,2,3]
my_list[0] = 10
```

<img src="4_6_1.png">

```python
my_string = "Hey"
my_string = my_string + "!"
```

<img src="4_6_2.png">

Birinchi misol havola (reference) qilingan ro'yxat mazmunini o'zgartiradi. Ikkinchi misol asl satrga havolani boshqa satrga havola bilan almashtiradi. Asl satr hali ham kompyuter xotirasining qayeridadir turibdi, lekin unga havola yo'q va uni dasturda boshqa ishlatib bo'lmaydi.

Biz bu mavzuga keyingi qismda qaytamiz, u yerda ro'yxatlarga havolalar batafsilroq o'rganiladi.

## Ro'yxatlar va satrlar uchun ko'proq metodlar

`count` metod-i ko'rsatilgan element yoki qism satr tekshirilayotgan obyektda necha marta uchrashini sanaydi. Metod satrlar va ro'yxatlar bilan bir xil ishlaydi:

```python
my_string = "How much wood would a woodchuck chuck if a woodchuck could chuck wood"
print(my_string.count("ch"))

my_list = [1,2,3,1,4,5,1,6]
print(my_list.count(1))
```

<sample-output>

5
3

</sample-output>

Metod bir-birining ustiga tushadigan uchrashlarni sanamaydi. Masalan, `aaaa` satrida metod `aa` qism satrining faqat ikkita uchrashini sanaydi, garchi ustma-ust tushishga ruxsat berilganda aslida uchta bo'lar edi.

`replace` metod-i yangi satr yaratadi, unda ko'rsatilgan qism satr boshqa satr bilan almashtiriladi:

```python
my_string = "Hi there"
new_string = my_string.replace("Hi", "Hey")
print(new_string)
```

<sample-output>

Hey there

</sample-output>

Metod qism satrning barcha uchrashlarini almashtiradi:

```python
sentence = "sheila sells seashells on the seashore"
print(sentence.replace("she", "SHE"))
```

<sample-output>

SHEila sells seaSHElls on the seashore

</sample-output>

`replace` metod-idan foydalanganda odatiy xato — satrlar o'zgarmas ekanini unutishdir:

```python
my_string = "Python is fun"

# Replaces the substring but doesn't store the result...
my_string.replace("Python", "Java")
print(my_string)
```

<sample-output>

Python is fun

</sample-output>

Agar eski satr endi kerak bo'lmasa, yangi satrni o'sha o'zgaruvchiga tayinlash mumkin:

```python
my_string = "Python is fun"

# Replaces the substring and stores the result in the same variable
my_string = my_string.replace("Python", "Java")
print(my_string)
```

<sample-output>

Java is fun

</sample-output>

<programming-exercise name="Eng ko'p uchraydigan belgi" tmcname='part04-34_most_common_character'>

Iltimos, satr argument-ini oladigan `most_common_character` nomli funksiya yozing. Funksiya satr ichida eng ko'p uchragan belgini qaytaradi. Agar teng sondagi uchrashlarga ega bir nechta belgi bo'lsa, satrda birinchi bo'lib kelgani qaytarilishi kerak.

Kutilayotgan natijaga misol:

```python
first_string = "abcdbde"
print(most_common_character(first_string))

second_string = "exemplaryelementary"
print(most_common_character(second_string))
```

<sample-output>

b
e

</sample-output>

</programming-exercise>


<programming-exercise name="Unli harflarsiz" tmcname='part04-35_no_vowels_allowed'>

Iltimos, satr argument-ini oladigan `no_vowels` nomli funksiya yozing. Funksiya yangi satr qaytaradi, u asl satr bilan bir xil bo'lishi, lekin barcha unli harflar olib tashlangan bo'lishi kerak.

Satr faqat ingliz alifbosining kichik harflaridan a...z iborat belgilarni o'z ichiga oladi deb hisoblashingiz mumkin.

Kutilayotgan natijaga misol:

```python
my_string = "this is an example"
print(no_vowels(my_string))
```

<sample-output>

ths s n xmpl

</sample-output>

</programming-exercise>


<programming-exercise name="Baqirish mumkin emas" tmcname='part04-36_no_shouting_allowed'>

Python-ning `isupper()` satr metod-i, agar satr _faqat_ bosh harflardan iborat bo'lsa, `True` qaytaradi.

Ba'zi misollar:

```python
print("XYZ".isupper())

is_it_upper = "Abc".isupper()
print(is_it_upper)
```

<sample-output>

True
False

</sample-output>

Iltimos, `isupper` metod-idan foydalanib, argument sifatida satrlar ro'yxatini oladigan `no_shouting` nomli funksiya yozing. Funksiya yangi ro'yxat qaytaradi, unda asl ro'yxatdan faqat to'liq bosh harflardan iborat bo'lmagan elementlar bo'ladi.

Kutilayotgan natijaga misol:

```python
my_list = ["ABC", "def", "UPPER", "ANOTHERUPPER", "lower", "another lower", "Capitalized"]
pruned_list = no_shouting(my_list)
print(pruned_list)
```

<sample-output>

['def', 'lower', 'another lower', 'Capitalized']

</sample-output>

</programming-exercise>

<programming-exercise name="Ro'yxatdagi qo'shnilar" tmcname='part04-37_neighbours_in_list'>

Butun sonlar ro'yxati berilgan bo'lsin. Ro'yxatdagi ikkita ketma-ket element, agar ularning farqi 1 bo'lsa, qo'shni hisoblanadi deb kelishaylik. Demak, 1 va 2 elementlari qo'shni bo'lar edi, 56 va 55 elementlari ham shunday.

Iltimos, ro'yxat ichidagi eng uzun qo'shnilar ketma-ketligini qidiradigan va uning uzunligini qaytaradigan `longest_series_of_neighbours` nomli funksiya yozing.

Masalan, `[1, 2, 5, 4, 3, 4]` ro'yxatida eng uzun qo'shnilar ro'yxati `[5, 4, 3, 4]` bo'lar edi, uzunligi 4.

Funksiya chaqiruviga misol:

```python
my_list = [1, 2, 5, 7, 6, 5, 6, 3, 4, 1, 0]
print(longest_series_of_neighbours(my_list))
```

<sample-output>

4

</sample-output>

</programming-exercise>

## Kattaroq dasturlash loyihasini ishlab chiqish

Ushbu to'rtinchi qism biroz kattaroq dasturlash loyihasi bilan yakunlanadi, unda siz hozirgacha o'rganilgan ko'plab usullarni qo'llaysiz.

Har qanday dasturlash loyihasiga yondashishdagi 1-qoida — hamma narsani bir vaqtda yechishga urinmaslik. Dastur yordamchi funksiyalar kabi kichikroq qismlardan qurilishi kerak. Keyingisiga o'tishdan oldin har bir qismning ishlashini tekshirishingiz kerak. Agar bir vaqtda juda ko'p narsani hal qilishga urinsangiz, ehtimol faqat tartibsizlik yuzaga keladi.

Buning uchun sizga funksiyalaringizni asosiy funksiyadan tashqarida sinash usuli kerak bo'ladi. Buni asosiy funksiyani aniq belgilab, bu funksiyani dasturdagi har qanday boshqa funksiyadan tashqarida chaqirish orqali amalga oshirishingiz mumkin. Shunda sinash uchun bitta funksiya chaqiruvini izohga (comment) olish oson. Quyidagi dasturlash loyihasini qurishdagi dastlabki qadamlar quyidagicha ko'rinishi mumkin:

```python
def main():
    points = []
    # your program code goes here

main()
```

Endi yordamchi funksiyalarni asosiy funksiyani ishga tushirmasdan sinab ko'rish mumkin:

```python
# helper function for determining the grade based on the amount of points
def grade(points):
    # more code

def main():
    all_points = []
    # your program code goes here

# comment out the main function
#main()

# test the helper function
student_points = 35
result = grade(student_points)
print(result)
```

## Ma'lumotlarni bir funksiyadan boshqasiga uzatish {#passing-data-from-one-function-to-another}

<!--- see also section 6-4, some significant overlap-->
Dastur bir nechta funksiyadan iborat bo'lsa, savol tug'iladi: ma'lumotlarni bir funksiyadan boshqasiga qanday uzatish kerak?

Quyidagi misol foydalanuvchidan bir nechta butun son qiymatlarini so'raydi. So'ng dastur bu qiymatlarni chiqaradi va ular ustida "tahlil" o'tkazadi. Dastur uchta alohida funksiyaga bo'lingan:

```python
def input_from_user(how_many: int):
    print(f"Please type in {how_many} numbers:")
    numbers = []

    for i in range(how_many):
        number = int(input(f"Number {i+1}: "))
        numbers.append(number)

    return numbers

def print_result(numbers: list):
    print("The numbers are: ")
    for number in numbers:
        print(number)

def analyze(numbers: list):
    mean = sum(numbers) / len(numbers)
    return f"There are altogether {len(numbers)} numbers, the mean is {mean}, the smallest is {min(numbers)} and the greatest is {max(numbers)}"

# the "main function" using these functions
inputs = input_from_user(5)
print_result(inputs)
analysis_result = analyze(inputs)
print(analysis_result)
```

Dastur ishga tushirilganda, u quyidagicha o'tishi mumkin:

<sample-output>

Please type in 5 numbers:
Number 1: **10**
Number 2: **34**
Number 3: **-32**
Number 4: **99**
Number 5: **-53**
The numbers are:
10
34
-32
99
-53
There are altogether 5 numbers, the mean is 11.6, the smallest is -53 and the greatest is 99

</sample-output>

Bu yerdagi g'oya shundaki, asosiy funksiya dastur qayta ishlagan barcha ma'lumotlarni "saqlaydi". Bu holda kerak bo'lgan yagona narsa `inputs` o'zgaruvchisidagi foydalanuvchi kiritgan ma'lumotdir.

Agar funksiyada kiritilgan ma'lumot kerak bo'lsa, u argument sifatida uzatiladi. Bu `print_result` va `analyze` funksiyalarida sodir bo'ladi. Agar funksiya dasturning boshqa joyida kerak bo'ladigan ma'lumot hosil qilsa, funksiya uni `return` buyrug'i bilan qaytaradi va u asosiy funksiyadagi o'zgaruvchida saqlanadi. Bu `input_from_user` va `analyze` funksiyalarida sodir bo'ladi.

Asosiy funksiyadagi `inputs` global o'zgaruvchisidan yordamchi funksiyalarda to'g'ridan-to'g'ri foydalanishingiz mumkin edi. Nima uchun bu yomon fikr ekanini biz allaqachon ko'rib chiqdik, lekin [mana yana bir tushuntirish](https://softwareengineering.stackexchange.com/questions/148108/why-is-global-state-so-evil). Agar funksiyalar global o'zgaruvchini o'zgartira olsa, dasturda kutilmagan narsalar yuz berishi mumkin, ayniqsa funksiyalar soni ko'payganda.

Ma'lumotlarni funksiyalarga uzatish va ulardan olish argument-lar va qaytariladigan qiymat (return value)lar yordamida eng yaxshi hal qilinadi.

Yuqoridagi misoldagi yashirin asosiy funksiyani ham o'z funksiyasiga ajratishingiz mumkin edi. Shunda `inputs` o'zgaruvchisi endi global o'zgaruvchi bo'lmas, balki `main` funksiyasi ichidagi lokal o'zgaruvchi bo'lar edi:

```python
# your main function goes here
def main():
    inputs = input_from_user(5)
    print_result(inputs)
    analysis_result = analyze(inputs)

    print(analysis_result)

# run the main function
main()
```

<programming-exercise name="Baholash statistikasi" tmcname='part04-38_grade_statistics'>

Bu mashqda siz universitet kursi uchun baholash statistikasini chiqaradigan dastur yozasiz.

Dastur foydalanuvchidan kursdagi turli talabalarning natijalarini so'raydi. Bularga imtihon ballari va bajarilgan mashqlar soni kiradi. So'ng dastur natijalar asosida statistikani chiqaradi.

Imtihon ballari 0 dan 20 gacha bo'lgan butun sonlar. Bajarilgan mashqlar soni 0 dan 100 gacha bo'lgan butun son.

Dastur foydalanuvchi bo'sh qator kiritmaguncha kiritishni so'rashda davom etadi. Barcha qatorlar to'g'ri kiritilgan deb hisoblashingiz mumkin, ya'ni har bir qatorda ikkita butun son bor yoki qator bo'sh.

Ma'lumotlar qanday kiritilishiga misol:

<sample-output>

Exam points and exercises completed: **15 87**
Exam points and exercises completed: **10 55**
Exam points and exercises completed: **11 40**
Exam points and exercises completed: **4 17**
Exam points and exercises completed:
Statistics:

</sample-output>

Foydalanuvchi bo'sh qator kiritganda, dastur statistikani chiqaradi. U quyidagicha shakllantiriladi:

Bajarilgan mashqlar _mashq ballari_ga aylantiriladi: mashqlarning kamida 10 foizini bajarish bir ball, 20 foizi ikki ball beradi va hokazo. Barcha 100 ta mashqni bajarish 10 mashq balli beradi. Beriladigan mashq ballari soni butun qiymat, pastga yaxlitlangan.

Kurs bahosi quyidagi jadvalga asosan aniqlanadi:

imtihon ballari + mashq ballari   | baho
:--:|:----:
0–14 | 0 (ya'ni o'tmadi)
15–17 | 1
18–20 | 2
21–23 | 3
24–27 | 4
28–30 | 5

Shuningdek, imtihon chegarasi ham bor. Agar talaba imtihondan 10 balldan kam olgan bo'lsa, umumiy ballar soniga qaramay, u kursdan avtomatik ravishda o'ta olmaydi.

Yuqoridagi kiritilgan ma'lumotlar bilan dastur quyidagi statistikani chiqaradi:

<sample-output>

<pre>
Statistics:
Points average: 14.5
Pass percentage: 75.0
Grade distribution:
  5:
  4:
  3: *
  2:
  1: **
  0: *
</pre>

</sample-output>

Haqiqiy sonlar bir xonali o'nli kasr aniqligida chiqarilishi kerak.

**Eslatma:** bu mashqda hech qanday aniq funksiyalar yozish talab qilinmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` blokiga joylashtirmasligingiz __kerak__. Agar dasturingizdagi biror funksionallik, masalan, `main` funksiyasida bo'lsa, bu funksiyani chaqiradigan kodni odatdagidek kiritishingiz kerak, aniq funksiyalarni belgilaydigan mashqlardagi kabi `if` bloki ichiga joylashtirmasligingiz kerak.

**Maslahat:**

Bu dasturdagi foydalanuvchi kiritgan ma'lumot ikkita butun son qiymatli qatorlardan iborat:

<sample-output>

Exam points and exercises completed: **15 87**

</sample-output>

Avval kiritilgan qatorni ikkiga bo'lishingiz, so'ng bo'limlarni `int` funksiyasi bilan butun sonlarga aylantirishingiz kerak. Kiritilgan ma'lumotni bo'lishni [Birinchi, ikkinchi va oxirgi so'zlar](/part-4/2-more-functions#programming-exercise-first-second-and-last-words) mashqidagi kabi amalga oshirish mumkin, lekin yanada oddiyroq usul ham bor. `split` satr metod-i kiritilgan ma'lumotni chiroyli bo'laklarga bo'ladi. Ko'proq ma'lumotni internetda *python string split* deb qidirib topasiz.

<!-- **Huomaa** että tällä hetkellä Windowsissa on ongelmia joidenkin tehtävien testien suorittamisessa. Jos törmäät seuraavaan virheilmoitukseen

<img src="4_3_2.png" alt="Listan iterointi">

voit suorittaa testit lähettämällä ne palvelimelle valitsemalla testien suoritusnapin oikealla puolella olevasta symbolista avautuvasta TMC-valikosta _Submit solutions_.

Ongelman saa korjattua menemällä laajennuksen asennusvalikkoon ja muuttamalla "TMC Data" -kohdassa tehtävien sijainnin johonkin toiseen sijaintiin, jonka tiedostopolku on lyhempi, allaolevassa kuvassa nappi _change path_. Siirrossa saattaa kestää hetken, joten odotathan operaation päättymistä.

<img src="4_3_3.png" alt="Iterating over a list">

Ongelmaan pyritään saamaan parempi ratkaisu lähipäivinä. -->

</programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="925f1715-d762-5e44-a812-be13bff1aa44"></quiz>
-->

Iltimos, ushbu haftaning materiallari bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="1658e788-b6ce-50b0-93ee-151e9cb6a495"></quiz>
