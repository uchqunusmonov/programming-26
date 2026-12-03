---
path: '/part-12/2-generators'
title: "Generator-lar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz Python generator-i (generator) nima ekanini bilib olasiz
- Siz `yield` kalit so'zi bilan tanish bo'lasiz
- Siz o'zingizning generator funksiyalaringizni (function) yoza olasiz

</text-box>

Biz elementlar ketma-ketligi bilan ishlaydigan va ketma-ketlikdagi keyingi element(lar) kerak bo'ladigan, lekin yangi element kerak bo'lganda har safar shu nuqtagacha bo'lgan butun ketma-ketlikni hosil qilishni istamaydigan holatlarga allaqachon duch kelganmiz. Fibonachchi soni kabi ba'zi rekursiv ketma-ketliklar bunday holatga yaxshi misol bo'ladi. Agar har bir funksiya chaqiruvi butun ketma-ketlikni kerakli nuqtagacha rekursiv tarzda hosil qilsa, biz ketma-ketlikning boshini ko'p marta qayta hosil qilamiz.

Python _generator-lari_ ketma-ketlikdagi faqat keyingi elementni u kerak bo'lganda hosil qilish usulidir, bunda ketma-ketlikni hosil qilish jarayoni (dasturning berilgan bajarilishi uchun) mohiyatan faqat bir marta ishga tushadi. Ular asosan oddiy funksiyalar kabi ishlaydi, chunki ularni chaqirish mumkin va ular qiymatlar qaytaradi, lekin generator funksiyasi qaytaradigan qiymat oddiy funksiyadan farq qiladi. Oddiy funksiya bir xil argumentlar berilganda har safar bir xil qiymat qaytarishi kerak. Generator funksiyasi esa o'zining joriy holatini eslab qolishi va ketma-ketlikdagi keyingi elementni qaytarishi kerak, u oldingi elementdan farq qilishi mumkin.

Aksariyat dasturlash muammolarini hal qilishning ko'plab usullari bo'lgani kabi, generator-larga o'xshash funksionallikka erishishning ham ko'plab usullari bor, lekin generator-lar dasturni tushunishni osonlashtirishga yordam beradi va ma'lum holatlarda xotira yoki boshqa hisoblash resurslarini tejashi mumkin.

## yield kalit so'zi

Generator funksiyasi `yield` kalit so'zini o'z ichiga olishi kerak, u funksiya qaytaradigan qiymatni belgilaydi. Noldan boshlanib, oldindan belgilangan maksimal qiymatda tugaydigan butun sonlarni (integer) hosil qiladigan funksiyani ko'rib chiqaylik:

```python

def counter(max_value: int):
    number = 0
    while number <= max_value:
        yield number
        number += 1

```

Endi `counter` funksiyasini `next()` funksiyasiga argument sifatida uzatish mumkin:

```python
if __name__ == "__main__":
    numbers = counter(10)
    print("First value:")
    print(next(numbers))
    print("Second value:")
    print(next(numbers))
```

<sample-output>

First value:
0
Second value:
1

</sample-output>

Yuqoridagi misoldan ko'rinib turibdiki, `yield` kalit so'zi `return` kalit so'ziga o'xshaydi: ikkalasi ham qaytariladigan qiymatni (return value) belgilash uchun ishlatiladi. Farqi shundaki, `yield` funksiyani `return` kabi "yopmaydi". `yield` kalit so'zi bor generator funksiyasi o'zining holatini kuzatib boradi va keyingi safar chaqirilganda xuddi shu holatdan davom etadi.

Bu generator ham maksimal qiymatni talab qiladi, yuqoridagi misolda u `10` edi. Generator qiymatlari tugaganda, u `StopIteration` istisnosini (exception) ko'taradi:

```python
if __name__ == "__main__":
    # creates a generator with maximum value 1
    numbers = counter(1)
    print(next(numbers))
    print(next(numbers))
    print(next(numbers))
```

<sample-output>

0
1
Traceback (most recent call last):
  File "generator_example.py", line 11, in <module>
    print(next(numbers))
StopIteration

</sample-output>

Istisnoni `try` - `except` bloki bilan ushlab olish mumkin:

```python
if __name__ == "__main__":
    numbers = counter(1)
    try:
        print(next(numbers))
        print(next(numbers))
        print(next(numbers))
    except StopIteration:
        print("ran out of numbers")
```

<sample-output>

0
1
ran out of numbers

</sample-output>

Generator-dagi barcha elementlarni aylanib chiqish `for` loop (sikl) yordamida osongina bajariladi:

```python
if __name__ == "__main__":
    numbers = counter(5)
    for number in numbers:
        print(number)
```

<sample-output>

0
1
2
3
4
5

</sample-output>

Generator-larning aniqlangan maksimal qiymati yoki tugash nuqtasi bo'lishi shart emas. Ular qiymatlarni cheksiz hosil qilishi mumkin (albatta, boshqa hisoblash va jismoniy cheklovlar doirasida). 

Lekin e'tiborli bo'ling: generator-ni `for` siklida aylanib chiqish faqat generator qaysidir nuqtada tugasagina ishlaydi. Agar generator cheksiz sikl asosida qurilgan bo'lsa, uni oddiy `for` sikli bilan aylanib chiqishga urinish, xuddi tugashi yoki to'xtash sharti (condition) bo'lmagan `while` sikli kabi, cheksiz bajarilishga olib keladi.

<programming-exercise name='Juft sonlar' tmcname='part12-08_even_numbers'>

Iltimos, ikkita butun sonni argument sifatida qabul qiladigan `even_numbers(beginning: int, maximum: int)` nomli generator funksiyasini yozing. Funksiya `beginning` dan boshlanib, ko'pi bilan `maximum` bilan tugaydigan juft sonlarni hosil qilishi kerak.

Funksiya qanday ishlashiga ikkita misol:

```python
numbers = even_numbers(2, 10)
for number in numbers:
    print(number)
```

<sample-output>

2
4
6
8
10

</sample-output>

```python
numbers = even_numbers(11, 21)
for number in numbers:
    print(number)
```

<sample-output>

12
14
16
18
20

</sample-output>

</programming-exercise>

<programming-exercise name='Tub sonlar' tmcname='part12-09_prime_numbers'>

Tub son faqat o'ziga va 1 soniga bo'linadigan sondir. Odatga ko'ra tub sonlar 2 sonidan boshlab musbat butun sonlar sifatida ta'riflanadi. Dastlabki oltita tub son 2, 3, 5, 7, 11 va 13.

Iltimos, yangi generator yaratadigan `prime_numbers()` generator funksiyasini yozing. Generator yangi tub sonlarni 2 dan boshlab, birin-ketin tartib bilan qaytarishi kerak. Eslatma: bu generator hech qachon tugamaydi. U sonlar kerak bo'lgancha hosil qilaveradi.

Masalan:

```python
numbers = prime_numbers()
for i in range(8):
    print(next(numbers))
```

<sample-output>

2
3
5
7
11
13
17
19

</sample-output>

**Maslahat:** sonning tub ekanini tekshirish uchun siklni ishlatishingiz mumkin. Agar `x` sonini tekshirayotgan bo'lsak, sikl `2` dan `x-1` gacha bo'lgan sonlardan o'tadi. Agar `x` ulardan birortasiga bo'linsa, u tub son emas.

</programming-exercise>


## Generator comprehension-lar

Generator yaratish uchun funksiya ta'rifi shart emas. Buning o'rniga list comprehension-ga (ro'yxat comprehension-i) o'xshash tuzilmadan foydalanishimiz mumkin. Bu safar ro'yxat yoki lug'at o'rniga generator-ni belgilash uchun _dumaloq_ qavslardan foydalanamiz:

```python
# This generator returns squares of integers
squares = (x ** 2 for x in range(1, 64))

print(squares) # the printout of a generator object isn't too informative

for i in range(5):
    print(next(squares))
```

<sample-output>

<generator object &lt;genexpr&gt; at 0x000002B4224EBFC0>
1
4
9
16
25

</sample-output>

Quyidagi misolda biz ingliz alifbosining har biri uch belgidan iborat qism satrlarini (substring) chop etamiz. Bu generator-dagi dastlabki 10 ta elementni chop etadi:

```python
substrings = ("abcdefghijklmnopqrstuvwxyz"[i : i + 3] for i in range(24))

# print out first 10 substrings
for i in range(10):
    print(next(substrings))
```

<sample-output>

abc
bcd
cde
def
efg
fgh
ghi
hij
ijk
jkl

</sample-output>

<programming-exercise name="Tasodifiy so'zlar" tmcname='part12-10_random_words'>

Iltimos, berilgan parametrlarga (parameter) asosan tasodifiy so'zlar hosil qilish uchun yangi generator qaytaradigan `word_generator(characters: str, length: int, amount: int)` nomli funksiya yozing.

Tasodifiy so'z `characters` nomli satrdan `length` argumentida ko'rsatilgan miqdorda belgi tanlash orqali hosil qilinadi. Bir xil belgi tasodifiy so'zda ko'p marta uchrashi mumkin.

Generator tugashdan oldin `amount` argumentida ko'rsatilgan miqdorda so'z qaytaradi.

So'z generator-ining ishlashiga misol:

```python
wordgen = word_generator("abcdefg", 3, 5)
for word in wordgen:
    print(word)
```

<sample-output>

dbf
baf
ead
fga
ccc

</sample-output>

Eslatma: bu funksiyani qanday amalga oshirish sizning ixtiyoringizda. Siz "an'anaviy" generator-dan ham, generator comprehension-dan ham bir xil darajada foydalanishingiz mumkin.

</programming-exercise>
