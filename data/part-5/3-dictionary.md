---
path: '/part-5/3-dictionary'
title: "Dictionary (lug'at)"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Dictionary (lug'at) ma'lumotlar tuzilmasi bilan tanishasiz
- Dictionary-dan turli turdagi kalit va qiymatlar bilan foydalana olasiz
- Dictionary mazmuni bo'ylab qanday aylanib chiqishni bilib olasiz
- Dictionary-larning ba'zi odatiy qo'llanilish holatlarini ayta olasiz

</text-box>

List (ro'yxat)-lar ko'p holatlarda qulay bo'lishi mumkin, lekin ularning cheklovi shundaki, elementlarga index (indeks)-lar orqali murojaat qilinadi: 0, 1, 2 va hokazo. Agar list-dan biror elementni topmoqchi bo'lsangiz, uning indeksini bilishingiz kerak yoki eng yomon holatda butun list bo'ylab aylanib chiqishingiz kerak bo'ladi.

Python-dagi yana bir markaziy ma'lumotlar tuzilmasi _dictionary_ (lug'at)dir. Dictionary-da elementlar _kalitlar_ (keys) bilan indekslanadi. Har bir kalit bitta _qiymat_ (value)-ga mos keladi. Dictionary-da saqlangan qiymatlarga kalit yordamida murojaat qilish va ularni o'zgartirish mumkin.

## Dictionary-dan foydalanish

Quyidagi misol dictionary ma'lumotlar tuzilmasi qanday ishlashini ko'rsatadi. Bu yerda fincha tilidan ingliz tiliga oddiy dictionary keltirilgan:

```python
my_dictionary = {}

my_dictionary["apina"] = "monkey"
my_dictionary["banaani"] = "banana"
my_dictionary["cembalo"] = "harpsichord"

print(len(my_dictionary))
print(my_dictionary)
print(my_dictionary["apina"])
```

<sample-output>

3
{'apina': 'monkey', 'banaani': 'banana', 'cembalo': 'harpsichord'}
monkey

</sample-output>

`{}` yozuvi bo'sh dictionary yaratadi va endi unga mazmun qo'shishimiz mumkin. Uchta kalit-qiymat juftligi qo'shiladi: `"apina"` kaliti `"monkey"` qiymatiga, `"banaani"` kaliti `"banana"` qiymatiga va `"cembalo"` kaliti `"harpsichord"` qiymatiga mos keladi. Nihoyat, dictionary-dagi kalit-qiymat juftliklari soni, butun dictionary va `"apina"` kalitiga mos keladigan qiymat chiqariladi.

Dictionary aniqlangandan keyin, undan foydalanuvchi kiritgan ma'lumot bilan ham foydalanishimiz mumkin:

```python
word = input("Please type in a word: ")
if word in my_dictionary:
    print("Translation: ", my_dictionary[word])
else:
    print("Word not found")
```

Yuqoridagi `in` operator (operator)-ning ishlatilishiga e'tibor bering. U dictionary turidagi variable (o'zgaruvchi)-ga qo'llanilganda, birinchi operand dictionary-da saqlangan kalitlar orasida bor-yo'qligini tekshiradi. Turli kiritishlarda bu dastur quyidagilarni chiqarishi mumkin:

<sample-output>

Please type in a word: **apina**
Translation: monkey

</sample-output>

<sample-output>

Please type in a word: **pöllö**
Word not found

</sample-output>

## Dictionary-da nimalarni saqlash mumkin?

Ma'lumotlar turi dictionary (lug'at) deb ataladi, lekin u faqat string (satr)-larni o'z ichiga olishi shart emas. Masalan, quyidagi dictionary-da kalitlar satrlar, qiymatlar esa butun sonlardir:

```python
results = {}
results["Mary"] = 4
results["Alice"] = 5
results["Larry"] = 2
```

Bu yerda kalitlar butun sonlar, qiymatlar esa list-lardir:

```python
lists = {}
lists[5] = [1, 2, 3]
lists[42] = [5, 4, 5, 4, 5]
lists[100] = [5, 2, 3]
```

## Kalit va qiymatlar qanday ishlaydi

Har bir kalit dictionary-da faqat bir marta uchrashi mumkin. Agar dictionary-da allaqachon mavjud bo'lgan kalit bilan yozuv qo'shsangiz, o'sha kalitga mos asl qiymat yangi qiymat bilan almashtiriladi:

```python
my_dictionary["suuri"] = "big"
my_dictionary["suuri"] = "large"
print(my_dictionary["suuri"])
```

<sample-output>

large

</sample-output>

Dictionary-dagi barcha kalitlar _o'zgarmas_ (immutable) bo'lishi kerak. Shuning uchun list-ni kalit sifatida ishlatib bo'lmaydi, chunki uni o'zgartirish mumkin. Masalan, quyidagi kodni bajarish xatoga olib keladi:

```python
my_dictionary[[1, 2, 3]] = 5
```

<sample-output>

TypeError: unhashable type: 'list'

</sample-output>

<text-box variant="hint" name="Hash jadval">

Yuqoridagi xato xabaridagi 'unhashable' so'ziga e'tibor bering. Bu dictionary ma'lumotlar turining ichki ishlashiga ishoradir. Python dictionary mazmunini _hash jadval_ (hash table)da saqlaydi. Har bir kalit _hash qiymat_ (hash value)ga keltiriladi va bu qiymat kalit kompyuter xotirasining qayerida saqlanishini belgilaydi. Yuqoridagi xato xabari list-ni hash qiymatga aylantirib bo'lmasligini, shuning uchun uni dictionary-da kalit sifatida ishlatib bo'lmasligini bildiradi.

_Ma'lumotlar tuzilmalari va algoritmlar_ (Data Structures and Algorithms) kurslarida hash jadvallar yanada chuqurroq o'rganiladi.

</text-box>

Kalitlardan farqli o'laroq, dictionary-da saqlangan _qiymatlar_ o'zgarishi mumkin, shuning uchun qiymat sifatida istalgan turdagi ma'lumot qabul qilinadi. Bitta qiymat bir dictionary-dagi bir nechta kalitga ham mos kelishi mumkin.

<programming-exercise name="O'nga ko'paytirish" tmcname='part05-14_times_ten'>

Iltimos, yangi dictionary yaratib, uni qaytaradigan `times_ten(start_index: int, end_index: int)` nomli function (funksiya) yozing. Dictionary kalitlari `start_index` va `end_index` oralig'idagi (ikkalasi ham kiradi) sonlar bo'lishi kerak

Har bir kalitga mos keladigan qiymat shu kalitning o'nga ko'paytmasi bo'lishi kerak.

Masalan:

```python
d = times_ten(3, 6)
print(d)
```

<sample-output>

{3: 30, 4: 40, 5: 50, 6: 60}

</sample-output>

</programming-exercise>

<programming-exercise name='Faktoriallar' tmcname='part05-15_factorials'>

Iltimos, 1 dan `n` gacha bo'lgan sonlarning faktoriallarini dictionary-da qaytaradigan `factorials(n: int)` nomli function yozing. Son kalit, shu sonning faktoriali esa unga mos keladigan qiymat bo'ladi.

Eslatma: `n` sonining faktoriali `n`! deb yoziladi va sonni o'zidan kichik har bir butun songa ko'paytirish orqali hisoblanadi. Masalan, 4 ning faktoriali 4 * 3 * 2 * 1 = 24 ga teng.

Function ishlashiga misol:

```python
k = factorials(5)
print(k[1])
print(k[3])
print(k[5])
```

<sample-output>

1
6
120

</sample-output>

</programming-exercise>

## Dictionary bo'ylab aylanib chiqish

Tanish `for item in collection` loop (sikl)-i dictionary bo'ylab aylanib chiqish uchun ham ishlatilishi mumkin. U to'g'ridan-to'g'ri dictionary-ga qo'llanilganda, sikl dictionary-da saqlangan kalitlar bo'ylab birma-bir o'tadi. Quyidagi misolda dictionary-da saqlangan barcha kalit va qiymatlar chiqariladi:

```python
my_dictionary = {}

my_dictionary["apina"] = "monkey"
my_dictionary["banaani"] = "banana"
my_dictionary["cembalo"] = "harpsichord"

for key in my_dictionary:
    print("key:", key)
    print("value:", my_dictionary[key])
```

<sample-output>

key: apina
value: monkey
key: banaani
value: banana
key: cembalo
value: harpsichord

</sample-output>

Ba'zan dictionary-ning butun mazmuni bo'ylab o'tish kerak bo'ladi. `items` method (metod)-i dictionary-da saqlangan barcha kalit va qiymatlarni bir vaqtda bir juftlikdan qaytaradi:

```python

for key, value in my_dictionary.items():
    print("key:", key)
    print("value:", value)
```

Yuqoridagi misollarda kalitlar dictionary-ga qo'shilgan tartibda qayta ishlanishini payqagan bo'lishingiz mumkin. Kalitlar hash qiymat asosida qayta ishlanganligi sababli, ilovalarda tartib odatda ahamiyatli bo'lmasligi kerak. Aslida, Python-ning ko'plab eski versiyalarida tartibning qo'shilish vaqtiga mos kelishi kafolatlanmagan.

## Dictionary-lardan foydalanishning ba'zi murakkabroq usullari

Keling, so'zlar list-iga qaraylik:

```python
word_list = [
  "banana", "milk", "beer", "cheese", "sourmilk", "juice", "sausage",
  "tomato", "cucumber", "butter", "margarine", "cheese", "sausage",
  "beer", "sourmilk", "sourmilk", "butter", "beer", "chocolate"
]
```

Biz bu so'zlar list-ini turli usullarda tahlil qilmoqchimiz. Masalan, har bir so'z list-da necha marta uchrashini bilmoqchimiz.

Dictionary bunday ma'lumotni boshqarishda foydali vosita bo'lishi mumkin. Quyidagi misolda biz list-dagi elementlar bo'ylab birma-bir o'tamiz. List-dagi so'zlarni yangi dictionary-da kalit sifatida ishlatamiz, har bir kalitga mos qiymat esa so'z necha marta uchragani bo'ladi:

```python
def counts(my_list):
    words = {}
    for word in my_list:
        # if the word is not yet in the dictionary, initialize the value to zero
        if word not in words:
            words[word] = 0
        # increment the value
        words[word] += 1
    return words

# call the function
print(counts(word_list))
```

Dastur quyidagini chiqaradi:

<sample-output>

{'banana': 1, 'milk': 1, 'beer': 3, 'cheese': 2, 'sourmilk': 3, 'juice': 1, 'sausage': 2, 'tomato': 1, 'cucumber': 1, 'butter': 2, 'margarine': 1, 'chocolate': 1}

</sample-output>

Agar so'zlarni har bir so'zning bosh harfi bo'yicha guruhlamoqchi bo'lsak-chi? Buni amalga oshirishning bir usuli dictionary-lardan foydalanishdir:

```python
def categorize_by_initial(my_list):
    groups = {}
    for word in my_list:
        initial = word[0]
        # initialize a new list when the letter is first encountered
        if initial not in groups:
            groups[initial] = []
        # add the word to the appropriate list
        groups[initial].append(word)
    return groups

groups = categorize_by_initial(word_list)

for key, value in groups.items():
    print(f"words beginning with {key}:")
    for word in value:
        print(word)
```
Function tuzilishi oldingi mashqqa juda o'xshash, lekin bu safar kalitlarga mos keladigan qiymatlar list-lardir. Dastur quyidagini chiqaradi:

<sample-output>

words beginning with b:
banana
beer
butter
beer
butter
beer
words beginning with m:
milk
margarine
words beginning with c:
cheese
cucumber
cheese
chocolate
words beginning with s:
sourmilk
sausage
sausage
sourmilk
sourmilk
words beginning with j:
juice
words beginning with t:
tomato

</sample-output>

<programming-exercise name='Gistogramma' tmcname='part05-16_histogram'>

Iltimos, argument sifatida satr oladigan `histogram` nomli function yozing. Function satrdagi har bir harf necha marta uchrashini ko'rsatadigan gistogrammani chiqarishi kerak. Harfning har bir uchrashi shu harfga ajratilgan qatorda bitta yulduzcha bilan ifodalanishi kerak.

Masalan, `histogram("abba")` function chaqiruvi quyidagini chiqarishi kerak

<sample-output>

<pre>
a **
b **
</pre>

</sample-output>

`histogram("statistically")` esa quyidagini chiqarishi kerak

<sample-output>

<pre>
s **
t ***
a **
i **
c *
l **
y *
</pre>

</sample-output>

</programming-exercise>

<programming-exercise name='Telefon daftari, 1-versiya' tmcname='part05-17_phone_book_v1'>

Iltimos, telefon daftari ilovasini yozing. U quyidagicha ishlashi kerak:

<sample-output>

command (1 search, 2 add, 3 quit): **2**
name: **peter**
number: **040-5466745**
ok!
command (1 search, 2 add, 3 quit): **2**
name: **emily**
number: **045-1212344**
ok!
command (1 search, 2 add, 3 quit): **1**
name: **peter**
040-5466745
command (1 search, 2 add, 3 quit): **1**
name: **mary**
no number
command (1 search, 2 add, 3 quit): **2**
name: **peter**
number: **09-22223333**
ok!
command (1 search, 2 add, 3 quit): **1**
name: **peter**
09-22223333
command (1 search, 2 add, 3 quit): **3**
quitting...

</sample-output>

Yuqorida ko'rganingizdek, har bir ismga faqat bitta raqam biriktirilishi mumkin. Agar xuddi shu ism bilan yangi yozuv qo'shilsa, eski yozuvga biriktirilgan raqam yangi raqam bilan almashtiriladi.

**Eslatma:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.

</programming-exercise>

<programming-exercise name='Telefon daftari, 2-versiya' tmcname='part05-18_phone_book_v2'>

Iltimos, telefon daftari ilovasining yaxshilangan versiyasini yozing. Endi har bir yozuvda bir nechta telefon raqami bo'lishi mumkin. Ilova boshqa jihatdan xuddi yuqoridagidek ishlashi kerak, lekin bu safar ismga biriktirilgan _barcha_ raqamlar chiqarilishi kerak.

<sample-output>

command (1 search, 2 add, 3 quit): **2**
name: **peter**
number: **040-5466745**
ok!
command (1 search, 2 add, 3 quit): **2**
name: **emily**
number: **045-1212344**
ok!
command (1 search, 2 add, 3 quit): **1**
name: **peter**
040-5466745
command (1 search, 2 add, 3 quit): **1**
name: **mary**
no number
command (1 search, 2 add, 3 quit): **2**
name: **peter**
number: **09-22223333**
ok!
command (1 search, 2 add, 3 quit): **1**
name: **peter**
040-5466745
09-22223333
command (1 search, 2 add, 3 quit): **3**
quitting...

</sample-output>

</programming-exercise>

## Dictionary-dan kalit va qiymatlarni o'chirish

Dictionary-dan kalit-qiymat juftliklarini o'chirish ham tabiiyki mumkin. Buni amalga oshirishning ikki yo'li bor. Birinchisi `del` buyrug'i:

```python
staff = {"Alan": "lecturer", "Emily": "professor", "David": "lecturer"}
del staff["David"]
print(staff)
```

<sample-output>

{'Alan': 'lecturer', 'Emily': 'professor'}

</sample-output>

Agar `del` buyrug'i bilan dictionary-da mavjud bo'lmagan kalitni o'chirishga urinsangiz, xato yuz beradi:

```python
staff = {"Alan": "lecturer", "Emily": "professor", "David": "lecturer"}
del staff["Paul"]
```

<sample-output>

<pre>
>>> del staff["Paul"]
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 'Paul'
</pre>

</sample-output>

Shuning uchun kalitni o'chirishdan oldin uning dictionary-da bor-yo'qligini tekshirish kerak:

```python
staff = {"Alan": "lecturer", "Emily": "professor", "David": "lecturer"}
if "Paul" in staff:
  del staff["Paul"]
  print("Deleted")
else:
  print("This person is not a staff member")
```

Dictionary-dagi yozuvlarni o'chirishning ikkinchi yo'li `pop` method-idir:

```python
staff = {"Alan": "lecturer", "Emily": "professor", "David": "lecturer"}
deleted = staff.pop("David")
print(staff)
print(deleted, "deleted")
```

<sample-output>

{'Alan': 'lecturer', 'Emily': 'professor'}
lecturer deleted

</sample-output>

Yuqorida ko'rganingizdek, `pop` o'chirilgan yozuvdagi qiymatni ham qaytaradi.

Odatda `pop` ham dictionary-da mavjud bo'lmagan kalitni o'chirishga urinsangiz xatoga olib keladi. Buning oldini olish uchun method-ga ikkinchi argument (argument) berish mumkin, u _standart qaytariladigan qiymat_ (default return value)ni o'z ichiga oladi. Kalit dictionary-da topilmasa, shu qiymat qaytariladi. Bu yerda Python-ning maxsus `None` qiymati mos keladi:

```python
staff = {"Alan": "lecturer", "Emily": "professor", "David": "lecturer"}
deleted = staff.pop("Paul", None)
if deleted == None:
  print("This person is not a staff member")
else:
  print(deleted, "deleted")
```

<sample-output>

This person is not a staff member

</sample-output>

Eslatma: agar butun dictionary mazmunini o'chirish kerak bo'lsa va buni quyidagidek for sikli bilan qilishga urinsangiz

```python
staff = {"Alan": "lecturer", "Emily": "professor", "David": "lecturer"}
for key in staff:
  del staff[key]
```

xato xabarini olasiz:

<sample-output>

RuntimeError: dictionary changed size during iteration

</sample-output>

To'plam bo'ylab `for` sikli bilan aylanib chiqayotganda, sikl davom etayotgan paytda uning mazmuni o'zgarmasligi kerak.

Yaxshiyamki, aynan shu maqsad uchun dictionary method-i mavjud:

```python
staff.clear()
```

<programming-exercise name="Dictionary-ni teskari aylantirish" tmcname='part05-19_invert_dictionary'>

Iltimos, argument sifatida dictionary oladigan `invert(dictionary: dict)` nomli function yozing. Dictionary joyida (in place) teskari aylantirilishi kerak, ya'ni qiymatlar kalitga, kalitlar esa qiymatga aylanadi.

Foydalanishga misol:

```python
s = {1: "first", 2: "second", 3: "third", 4: "fourth"}
invert(s)
print(s)
```

<sample-output>

{"first": 1, "second": 2, "third": 3, "fourth": 4}

</sample-output>

**Eslatma:** list-lar haqida [bu yerda](/part-5/2-references#using-lists-as-parameters-in-functions) ko'rib chiqilgan tamoyillar argument sifatida uzatilgan dictionary-larga ham tegishli.

Agar bu mashqni bajarishda qiyinchilikka duch kelsangiz, [vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#mode=edit) kodingiz nima qilayotganini yoki nima qilmayotganini tushunishga yordam berishi mumkin.

</programming-exercise>

<programming-exercise name="So'zlar bilan yozilgan sonlar" tmcname='part05-20_numbers_spelled_out'>

Iltimos, yangi dictionary qaytaradigan `dict_of_numbers()` nomli function yozing. Dictionary-ning kalitlari 0 dan 99 gacha bo'lgan sonlar bo'lishi kerak. Har bir kalitga biriktirilgan qiymat sonning so'zlar bilan yozilishi bo'lishi kerak. Iltimos, quyidagi misolga qarang:

```python
numbers = dict_of_numbers()
print(numbers[2])
print(numbers[11])
print(numbers[45])
print(numbers[99])
print(numbers[0])
```

<sample-output>

two
eleven
forty-five
ninety-nine
zero

</sample-output>

Eslatma: iltimos, har bir so'z bilan yozilgan sonni qo'lda tuzmang. Yechimingizda sikllar va dictionary-lardan qanday foydalanishni o'ylab toping.

</programming-exercise>

## Tuzilmali ma'lumotlar uchun dictionary-lardan foydalanish

Dictionary-lar ma'lumotlarni tuzilmalashtirish uchun juda foydali. Quyidagi kod ba'zi shaxsiy ma'lumotlarni o'z ichiga olgan dictionary yaratadi:

```python
person = {"name": "Pippa Python", "height": 154, "weight": 61, "age": 44}
```

Bu bizda Pippa Python ismli, bo'yi 154, vazni 61 va yoshi 44 bo'lgan inson borligini anglatadi. Xuddi shu ma'lumotni variable-larda ham saqlash mumkin edi:

```python
name = "Pippa Python"
height = 154
weight = 61
age = 44
```

Dictionary-ning afzalligi shundaki, u to'plamdir. U o'zaro bog'liq ma'lumotlarni bitta variable ostida to'playdi, shuning uchun turli tarkibiy qismlarga murojaat qilish oson. Xuddi shu afzallikni list ham taqdim etadi:

```python
person = ["Pippa Python", 153, 61, 44]
```

List-lar bilan dasturchi list-ning har bir indeksida nima saqlanganini eslab qolishi kerak. `person[2]` da vazn, `person[3]` da esa insonning yoshi saqlanayotganini hech narsa ko'rsatmaydi. Dictionary-dan foydalanilganda bu muammo bo'lmaydi, chunki har bir ma'lumot nomlangan kalit orqali olinadi.

Faraz qilaylik, bir nechta insonni xuddi shu formatda aniqlaganmiz, ularning ma'lumotlariga quyidagicha murojaat qilishimiz mumkin:

```python
person1 = {"name": "Pippa Python", "height": 154, "weight": 61, "age": 44}
person2 = {"name": "Peter Pythons", "height": 174, "weight": 103, "age": 31}
person3 = {"name": "Pedro Python", "height": 191, "weight": 71, "age": 14}

people = [person1, person2, person3]

for person in people:
    print(person["name"])

combined_height = 0
for person in people:
    combined_height += person["height"]

print("The average height is", combined_height / len(people))
```

<sample-output>

Pippa Python
Peter Pythons
Pedro Python
The average height is 173.0

</sample-output>

<programming-exercise name="Filmlar ma'lumotlar bazasi" tmcname='part05-21_movie_database'>

Iltimos, filmlar ma'lumotlar bazasiga yangi film obyekti (object) qo'shadigan `add_movie(database: list, name: str, director: str, year: int, runtime: int)` nomli function yozing.

Ma'lumotlar bazasi list bo'lib, list-dagi har bir film obyekti dictionary-dir. Dictionary quyidagi kalitlarni o'z ichiga olishi kerak.

* name
* director
* year
* runtime

Bu kalitlarga biriktirilgan qiymatlar function-ga argument sifatida beriladi.

Foydalanishga misol:

```python
database = []
add_movie(database, "Gone with the Python", "Victor Pything", 2017, 116)
add_movie(database, "Pythons on a Plane", "Renny Pytholin", 2001, 94)
print(database)
```

<sample-output>

[{"name": "Gone with the Python", "director": "Victor Pything", "year": 2017, "runtime": 116}, {"name": "Pythons on a Plane", "director": "Renny Pytholin", "year": 2001, "runtime": 94}]

</sample-output>

</programming-exercise>

<programming-exercise name='Filmlarni topish' tmcname='part05-22_find_movies'>

Iltimos, oldingi mashqda yaratilgan filmlar ma'lumotlar bazasini qayta ishlaydigan `find_movies(database: list, search_term: str)` nomli function yozing. Function faqat nomida izlanayotgan so'z bor filmlarni o'z ichiga olgan yangi list tuzishi kerak. Bu yerda bosh va kichik harflar ahamiyatga ega emas. `ana` bo'yicha qidiruv `Anaconda` va `Management` ikkalasini ham o'z ichiga olgan list qaytarishi kerak.

Foydalanishga misol:

```python
database = [{"name": "Gone with the Python", "director": "Victor Pything", "year": 2017, "runtime": 116},
{"name": "Pythons on a Plane", "director": "Renny Pytholin", "year": 2001, "runtime": 94},
{"name": "Dawn of the Dead Programmers", "director": "M. Night Python", "year": 2011, "runtime": 101}]

my_movies = find_movies(database, "python")
print(my_movies)
```

<sample-output>

[{"name": "Gone with the Python", "director": "Victor Pything", "year": 2017, "runtime": 116}, {"name": "Pythons on a Plane", "director": "Renny Pytholin", "year": 2001, "runtime": 94}]

</sample-output>

</programming-exercise>

Kursning shu bosqichida siz dasturlashni o'rganish bilan bog'liq tadqiqotda ishtirok etishni tanlashingiz mumkin. Ishtirok ixtiyoriy va tadqiqotda to'plangan ma'lumotlardan alohida ishtirokchilarni aniqlab bo'lmaydi. Tajribadan istalgan vaqtda erkin chiqib ketishingiz mumkin. [Tadqiqotni boshlash uchun shu yerni bosing!](https://runestone.academy/ns/books/published/p3pt/index.html)

<!---
A quiz to review the contents of this section:

<quiz id="6361eeca-a2e2-5577-892c-749706d754f0"></quiz>
-->
