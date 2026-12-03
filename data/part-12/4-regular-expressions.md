---
path: '/part-12/4-regular-expressions'
title: "Regular expression-lar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz regular expression-lar (muntazam ifodalar) nima ekanini bilib olasiz
- Siz regular expression-lardan o'z dasturlaringizda foydalana olasiz

</text-box>

Biz Python matnni qayta ishlash uchun ajoyib muhit ekanini allaqachon aniqladik. Matnni qayta ishlash uchun yana bir kuchli vosita _regular expression-lar_ (regular expressions) bo'lib, ular ko'pincha _regex_ yoki _regexp_ deb qisqartiriladi. Bu ma'lum bir andozaga (pattern) amal qiladigan satrlarni (string) tanlash va qidirish usulidir. Ushbu bo'lim sizni regular expression-larning asoslari bilan tanishtiradi, lekin ko'proq ma'lumotni internetda, shu jumladan Python [qo'llanmasida](https://docs.python.org/3/howto/regex.html) topasiz.

## Regular expression-lar nima?

Regular expression-lar faqat Python xususiyati emas. Ular, ma'lum ma'noda, dasturlash tili ichidagi dasturlash tilini ifodalaydi. Ular ma'lum darajada ko'plab turli dasturlash tillari bo'ylab mos keladi. Regular expression-larning o'ziga xos sintaksisi bor. G'oya ma'lum qoidalarga amal qiladigan satrlar to'plamini aniqlashdan iborat.

Sintaksisga chuqurroq kirishdan oldin oddiy misoldan boshlaylik:

```python
import re

words = ["Python", "Pantone", "Pontoon", "Pollute", "Pantheon"]

for word in words:
    # the string should begin with "P" and end with "on"
    if re.search("^P.*on$", word):
        print(word, "found!")
```

<sample-output>

Python found!
Pontoon found!
Pantheon found!

</sample-output>

Python-da regular expression-lardan foydalanish uchun `re` modulini (module) `import` qilishimiz kerak. `re` moduli regular expression-lar bilan ishlash uchun ko'plab funksiyalarni (function) o'z ichiga oladi. Yuqoridagi misolda `search` funksiyasi ikkita satr argumentini (argument) qabul qiladi: andoza satri va andoza qidiriladigan maqsad satri.

Bu ikkinchi misol satrdagi har qanday sonlarni qidiradi. `findall` funksiyasi andozaga mos keladigan barcha nusxalar ro'yxatini (list) qaytaradi:

```python
import re

sentence = "First, 2 !#third 44 five 678xyz962"

numbers = re.findall("\d+", sentence)

for number in numbers:
    print(number)
```

<sample-output>

2
44
678
962

</sample-output>

## Regular expression-lar sintaksisi

Keling, regular expression-larning asosiy sintaksisi bilan tanishaylik. Quyidagi misollarning ko'pchiligi shu sinov dasturidan foydalanadi:

```python
import re

expression = input("Please type in an expression: ")

while True:
    input_string = input("Please type in a string: ")
    if input_string == "":
        break
    if re.search(expression, input_string):
        print("Found!")
    else:
        print("Not found.")
```

### Muqobil qism satrlar

Vertikal chiziq `|`, shuningdek quvur (pipe) belgisi deb ham ataladi, muqobil qism satrlarni moslashtirishga imkon beradi. Shunday qilib, uning ma'nosi _yoki_. Masalan, `911|112` ifodasi yo `911` qism satrini, yo `112` qism satrini o'z ichiga olgan satrlarga mos keladi.

Sinov dasturi bilan misol:

<sample-output>

Please type in an expression: **aa|ee|ii**
Please type in a string: **aardvark**
Found!
Please type in a string: **feelings**
Found!
Please type in a string: **radii**
Found!
Please type in a string: **smooch**
Not found.
Please type in a string: **continuum**
Not found.

</sample-output>


### Belgilar guruhlari

Kvadrat qavslar qabul qilinadigan belgilar guruhlarini belgilash uchun ishlatiladi. Masalan, `[aeio]` ifodasi a, e, i yoki o belgilaridan birortasini o'z ichiga olgan barcha satrlarga mos keladi. 

Belgilar oralig'ini moslashtirish uchun chiziqcha ham ruxsat etiladi. Masalan, `[0-68a-d]` ifodasi 0 dan 6 gacha raqamni, yoki sakkizni, yoki a dan d gacha belgini o'z ichiga olgan barcha satrlarga mos keladi. Bu yozuvda barcha oraliqlar _chegaralarni o'z ichiga oladi_.

Ikki juft qavsni birlashtirish ketma-ket ikkita belgini moslashtirishga imkon beradi. Masalan, `[1-3][0-9]` ifodasi 10 dan 39 gacha (shu sonlarni ham o'z ichiga olgan holda) har qanday ikki xonali songa mos keladi.

Sinov dasturi bilan misol:

<sample-output>

Please type in an expression: **[C-FRSO]**
Please type in a string: **C**
Found!
Please type in a string: **E**
Found!
Please type in a string: **G**
Not found.
Please type in a string: **R**
Found!
Please type in a string: **O**
Found!
Please type in a string: **T**
Not found.

</sample-output>

### Takrorlanuvchi moslashuvlar

Ifodaning istalgan qismini quyidagi operatorlar (operator) bilan takrorlash mumkin:

* `*` istalgan marta, shu jumladan nol marta takrorlanadi
* `+` istalgan marta, lekin kamida bir marta takrorlanadi
* `{m}` aynan `m` marta takrorlanadi

Bu operatorlar ifodaning operatordan bevosita oldingi qismi ustida ishlaydi. Masalan, `ba+b` ifodasi boshqalar qatori `bab`, `baab` va `baaaaaaaaaaab` qism satrlariga mos keladi. `A[BCDE]*Z` ifodasi boshqalar qatori `AZ`, `ADZ` yoki `ABCDEBCDEBCDEZ` qism satrlariga mos keladi.

Sinov dasturi bilan misol:

<sample-output>

Please type in an expression: **1[234]\*5**
Please type in a string: **15**
Found!
Please type in a string: **125**
Found!
Please type in a string: **145**
Found!
Please type in a string: **12342345**
Found!
Please type in a string: **126**
Not found.
Please type in a string: **165**
Not found.

</sample-output>


### Boshqa maxsus belgilar

Nuqta istalgan bitta belgiga mos kelishi mumkin bo'lgan joker belgidir. Masalan, `c...o` ifodasi `c` bilan boshlanib `o` bilan tugaydigan har qanday besh belgili qism satrga mos keladi, masalan `c-3po` yoki `cello`.

`^` belgisi moslashuv satr boshida bo'lishi kerakligini, `$` esa moslashuv satr oxirida bo'lishi kerakligini bildiradi. Ular moslashuvlardan ko'rsatilganlardan boshqa har qanday belgilarni chiqarib tashlash uchun ham ishlatilishi mumkin:

<sample-output>

Please type in an expression: **\^[123]\*$**
Please type in a string: **4**
Not found.
Please type in a string: **1221**
Found!
Please type in a string: **333333333**
Found!

</sample-output>

Ba'zan regular expression sintaksisi uchun zahiralangan maxsus belgilarni moslashtirish kerak bo'ladi. Teskari chiziq `\` maxsus belgilarni _ekranlash_ (escape) uchun ishlatilishi mumkin. Shunday qilib, `1+` ifodasi bir yoki bir nechta `1` raqamiga mos keladi, lekin `1\+` ifodasi `1+` satriga mos keladi.

<sample-output>

Please type in an expression: **^\\\***
Please type in a string: **moi\***
Not found.
Please type in a string: **m\*o\*i**
Not found.
Please type in a string: **\*moi**
Found!

</sample-output>

Dumaloq qavslar ifodaning turli qismlarini guruhlash uchun ishlatilishi mumkin. Masalan, `(ab)+c` ifodasi `abc`, `ababc` va `ababababababc` qism satrlariga mos keladi, lekin `ac` yoki `bc` satrlariga mos kelmaydi, chunki butun `ab` qism satri kamida bir marta uchrashi kerak.

<sample-output>

Please type in an expression: **^(jabba).\*(hut)$**
Please type in a string: **jabba the hut**
Found!
Please type in a string: **jabba a hut**
Found!
Please type in a string: **jarjar the hut**
Not found.
Please type in a string: **jabba the smut**
Not found.

</sample-output>

<programming-exercise name='Regular expression-lar' tmcname='part12-14_regular_expressions'>

Mana regular expression sintaksisi bilan tanishish uchun ba'zi mashqlar.

## Hafta kunlari

Regular expression yordamida `is_dotw(my_string: str)` nomli funksiya yozing. Agar argument sifatida uzatilgan satr hafta kunining qisqartmasini (Mon, Tue, Wed, Thu, Fri, Sat, Sun) o'z ichiga olsa, funksiya `True` qaytarishi kerak.

Funksiya qanday ishlashi kerakligiga ba'zi misollar:

```python
print(is_dotw("Mon"))
print(is_dotw("Fri"))
print(is_dotw("Tui"))
```

<sample-output>

True
True
False

</sample-output>

## Unli harflarni tekshirish

Iltimos, berilgan satrdagi barcha belgilar unli harf ekanini tekshirish uchun regular expression-dan foydalanadigan `all_vowels(my_string: str)` nomli funksiya yozing.

Funksiya qanday ishlashi kerakligiga ba'zi misollar:

```python
print(all_vowels("eioueioieoieou"))
print(all_vowels("autoooo"))
```

<sample-output>

True
False

</sample-output>

## Kun vaqti

Iltimos, `XX:YY:ZZ` formatidagi satr soat, daqiqa va soniya uchun ikki xonadan iborat 24 soatlik formatdagi to'g'ri vaqt ekanini tekshirish uchun regular expression-dan foydalanadigan `time_of_day(my_string: str)` nomli funksiya yozing.

Funksiya qanday ishlashi kerakligiga ba'zi misollar:

```python
print(time_of_day("12:43:01"))
print(time_of_day("AB:01:CD"))
print(time_of_day("17:59:59"))
print(time_of_day("33:66:77"))
```

<sample-output>

True
False
True
False

</sample-output>

</programming-exercise>

## Yakuniy mashq

Materialning ushbu qismini yakunlash uchun, sal kengroq dastur qurish orqali obyektlar (object) va sinflar (class) ustida yana ishlaymiz. Bu mashq albatta regular expression-larni talab qilmaydi, lekin [funksiyalar argument sifatida](/part-12/1-functions-as-arguments) va [list comprehension-lar](/part-11/1-list-comprehensions) haqidagi bo'limlar foydali bo'lishi mumkin.

Shuningdek, [10-qismdagi](/part-10/4-application-development) misollar to'plami ham sizga foydali bo'lishi mumkin.

<programming-exercise name='Xokkey statistikasi' tmcname='part12-15_hockey_statistics'>

Ushbu mashqda siz NHL xokkey ligasi statistikasini bir necha turli usulda ko'rib chiqish uchun ilova yaratasiz.

Mashq shablonida ikkita JSON fayli bor: `partial.json` va `all.json`. Ulardan birinchisi asosan sinov uchun mo'ljallangan. Ikkinchisi ko'p ma'lumotni o'z ichiga oladi, chunki unda 2019-20 mavsumi uchun NHL ning barcha o'yinchilari statistikasi bor.

Bitta o'yinchi uchun yozuv quyidagi formatda:

```json
{
    "name": "Patrik Laine",
    "nationality": "FIN",
    "assists": 35,
    "goals": 28,
    "penalties": 22,
    "team": "WPG",
    "games": 68
}
```

Ikkala fayl ham yuqoridagi formatdagi yozuvlar ro'yxatini o'z ichiga oladi.

Agar JSON fayllari bilan ishlash haqida eslatma kerak bo'lsa, iltimos, [ushbu kurs materialining 7-qismiga](/part-7/4-data-processing#reading-json-files) qarang.

## Qidirish va ro'yxatga olish

Iltimos, avval fayl nomini so'raydigan, so'ngra quyidagi funksiyalarni taklif qiladigan interaktiv ilova yozing:

- bitta o'yinchi statistikasini ismi bo'yicha qidirish
- jamoa nomlarining barcha qisqartmalarini alifbo tartibida ro'yxatga olish
- mamlakatlarning barcha qisqartmalarini alifbo tartibida ro'yxatga olish

Bu funksionalliklar sizga bitta mashq balini beradi. Ilovangiz endi quyidagicha ishlashi kerak:

<sample-output>

file name: **partial.json**
read the data of 14 players

commands:
0 quit
1 search for player
2 teams
3 countries
4 players in team
5 players from country
6 most points
7 most goals

command: **1**
name: **Travis Zajac**
<pre>
Travis Zajac         NJD   9 + 16 =  25
</pre>

command: **2**
BUF
CGY
DAL
NJD
NYI
OTT
PIT
WPG
WSH

command: **3**
CAN
CHE
CZE
SWE
USA

command: **0**

</sample-output>

Eslatma: o'yinchi uchun chop etish formati aynan quyidagicha bo'lishi kerak:

<sample-output>

<pre>
Leon Draisaitl       EDM  43 + 67 = 110
Connor McDavid       EDM  34 + 63 =  97
Travis Zajac         NJD   9 + 16 =  25
Mike Green           EDM   3 +  8 =  11
Markus Granlund      EDM   3 +  1 =   4
123456789012345678901234567890123456789
</pre>

</sample-output>

Yuqoridagi namunadagi oxirgi qator chiqishdagi turli maydonlar kengligini hisoblashga yordam berish uchun qo'yilgan, yakuniy topshirig'ingizda raqamlar qatorini chop etmasligingiz kerak. 

Jamoa qisqartmasi 22-belgidan boshlab chop etiladi. `+` belgisi 30-belgi, `=` belgisi esa 35-belgi. Barcha maydonlar o'ng chetga tekislanishi kerak. Barcha bo'sh joylar probel belgilaridir.

F-satrlar (f-strings) talab qilinadigan chop etishga erishishning, ehtimol, eng oson usuli. Jarayon 6-qismdagi [ushbu mashqqa](/part-6/1-reading-files#programming-exercise-course-grading-part-3) o'xshaydi.

## O'yinchilarni ochkolar bo'yicha ro'yxatga olish

Bu ikki funksionallik sizga ikkinchi mashq balini beradi:

- ma'lum bir jamoadagi o'yinchilarni to'plangan ochkolar tartibida, eng yuqoridan eng pastgacha ro'yxatga olish. Ochkolar _gollar_ + _assistlar_ ga teng
- ma'lum bir mamlakatdan bo'lgan o'yinchilarni to'plangan ochkolar tartibida, eng yuqoridan eng pastgacha ro'yxatga olish

Ilovangiz endi quyidagicha ishlashi kerak:

<sample-output>

file name: **partial.json**
read the data of 14 players

commands:
0 quit
1 search for player
2 teams
3 countries
4 players in team
5 players from country
6 most points
7 most goals

command: **4**
team: **OTT**
<pre>
Drake Batherson      OTT   3 +  7 =  10
Jonathan Davidsson   OTT   0 +  1 =   1
</pre>

command: **5**
country: **CAN**
<pre>
Jared McCann         PIT  14 + 21 =  35
Travis Zajac         NJD   9 + 16 =  25
Taylor Fedun         DAL   2 +  7 =   9
Mark Jankowski       CGY   5 +  2 =   7
Logan Shaw           WPG   3 +  2 =   5
</pre>

command: **0**

</sample-output>

## Eng muvaffaqiyatli o'yinchilar

Bu ikki funksionallik sizga uchinchi mashq balini beradi:

- eng ko'p ochko to'plagan `n` ta o'yinchi ro'yxati
  - agar ikki o'yinchining hisobi bir xil bo'lsa, ko'proq gol urgani birinchi keladi
- eng ko'p gol urgan `n` ta o'yinchi ro'yxati
  - agar ikki o'yinchining gollari soni bir xil bo'lsa, kamroq o'yin o'ynagani birinchi keladi

Ilovangiz endi quyidagicha ishlashi kerak:

<sample-output>

file name: **partial.json**
read the data of 14 players

commands:
0 quit
1 search for player
2 teams
3 countries
4 players in team
5 players from country
6 most points
7 most goals

command: **6**
how many: **2**
<pre>
Jakub Vrana          WSH  25 + 27 =  52
Jared McCann         PIT  14 + 21 =  35
</pre>

command: **6**
how many: **5**

<pre>
Jakub Vrana          WSH  25 + 27 =  52
Jared McCann         PIT  14 + 21 =  35
John Klingberg       DAL   6 + 26 =  32
Travis Zajac         NJD   9 + 16 =  25
Conor Sheary         BUF  10 + 13 =  23
</pre>

command: **7**
how many: **6**

<pre>
Jakub Vrana          WSH  25 + 27 =  52
Jared McCann         PIT  14 + 21 =  35
Conor Sheary         BUF  10 + 13 =  23
Travis Zajac         NJD   9 + 16 =  25
John Klingberg       DAL   6 + 26 =  32
Mark Jankowski       CGY   5 +  2 =   7
</pre>

command: **0**

</sample-output>

</programming-exercise>

Iltimos, kursning ushbu qismi bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="a03c9f5a-33a9-5aff-8d93-a89625034903"></quiz>
