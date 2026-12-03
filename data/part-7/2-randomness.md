---
path: '/part-7/2-randomness'
title: 'Tasodifiylik'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz `random` modulidagi ba'zi function (funksiya)lar bilan tanish bo'lasiz 
- Siz dasturlaringizda tasodifiy sonlardan foydalana olasiz

</text-box>

Ushbu bo'lim Python standart kutubxonasidagi [random](https://docs.python.org/3/library/random.html?highlight=random#module-random) moduliga bag'ishlangan. U tasodifiy sonlar va boshqa tasodifiylashtirilgan funksionallikni yaratish vositalarini o'z ichiga oladi.

Materialning ushbu qismidagi bo'limlarda Python standart kutubxonasining [hujjatlariga](https://docs.python.org/3/library/) ko'plab havolalar bor. Hujjatlar qanday ishlashi bilan tanishish uchun havolalarga o'tib ko'rishni tavsiya qilamiz.

## Tasodifiy son yaratish

[randint(a, b)](https://docs.python.org/3/library/random.html?highlight=random#random.randint) funksiyasi `a` va `b` oralig'idagi (chegaralar ham kiradi) tasodifiy butun son qaytaradi. Masalan, quyidagi dastur oddiy o'yin kubigi kabi ishlaydi:

```python
from random import randint

print("The result of the throw:", randint(1, 6))
```

Uni bajarish quyidagini chiqarishi mumkin:

<sample-output>

The result of the throw: 4

</sample-output>

Quyidagi dastur kubikni o'n marta tashlaydi:

```python
from random import randint

for i in range(10):
    print("The result of the throw:", randint(1, 6))
```

Yuqoridagini ishga tushirish quyidagini chiqarishi mumkin

<sample-output>

The result of the throw: 5
The result of the throw: 4
The result of the throw: 3
The result of the throw: 2
The result of the throw: 3
The result of the throw: 4
The result of the throw: 6
The result of the throw: 4
The result of the throw: 4
The result of the throw: 3

</sample-output>

Eslatma: `randint` funksiyasi, masalan, slice-lar yoki avval uchratgan `range` funksiyasiga nisbatan biroz boshqacha ishlashini unutmaslik kerak. `randint(1, 6)` chaqiruvi 1 dan 6 gacha (6 ham kiradi) bo'lgan sonni beradi, `range(1, 6)` chaqiruvi esa 1 dan 5 gacha bo'lgan sonlar oralig'ini beradi.

## Qo'shimcha tasodifiylashtirish funksiyalari

[shuffle](https://docs.python.org/3/library/random.html?highlight=random#random.shuffle) funksiyasi argument sifatida berilgan istalgan ma'lumotlar strukturasini joyida aralashtiradi. Masalan, quyidagi dastur so'zlar ro'yxatini aralashtiradi:

```python
from random import shuffle

words = ["atlas", "banana", "carrot"]
shuffle(words)
print(words)
```

<sample-output>

['banana', 'atlas', 'carrot']

</sample-output>

`choice` funksiyasi ma'lumotlar strukturasidan tasodifiy tanlangan elementni qaytaradi:

```python
from random import choice

words = ["atlas", "banana", "carrot"]
print(choice(words))
```

<sample-output>

'carrot'

</sample-output>

## Lotereya raqamlari

Tasodifiylikni o'rganish uchun keng tarqalgan misol lotereya raqamlaridir. Keling, lotereya raqamlarini tortib ko'raylik. Finlyandiyada milliy lotereya 40 ta raqamdan iborat to'plamdan tashkil topgan bo'lib, har haftalik tortish uchun ulardan 7 tasi tanlanadi.

Raqamlar to'plamini tortishning birinchi urinishi quyidagicha ko'rinishi mumkin:

```python
from random import randint

for i in range(7):
    print(randint(1, 40))
```

Biroq bu uzoq muddatda ishlamaydi, chunki yetti raqamdan iborat bitta haftalik tortishda bir xil raqam ikki marta chiqishi mumkin. Tortilgan raqamlarning hammasi noyob ekanini ta'minlash usuli kerak.

Bir imkoniyat tortilgan raqamlarni list (ro'yxat)da saqlash va raqamni faqat ro'yxatda hali bo'lmasa qo'shishdir. Buni ro'yxat uzunligi yettiga yetguncha takrorlash mumkin:

```python
from random import randint

weekly_draw = []
while len(weekly_draw) < 7:
    new_rnd = randint(1, 40)
    if new_rnd not in weekly_draw:
        weekly_draw.append(new_rnd)

print(weekly_draw)
```

Ixchamroq yondashuv `shuffle` funksiyasidan foydalanishdir:

```python
from random import shuffle

number_pool = list(range(1, 41))
shuffle(number_pool)
weekly_draw = number_pool[0:7]
print(weekly_draw)
```

Bu yerda g'oya shundan iboratki, avval 1 dan 40 gacha mavjud raqamlarni o'z ichiga olgan ro'yxat yaratamiz, xuddi lotereya mashinasidagi sharlar kabi. So'ng raqamlar to'plami aralashtiriladi va haftalik tortish uchun dastlabki yettita raqam tanlanadi. Bu bizni loop (sikl) yozish zahmatidan qutqaradi.

Aslida, `random` moduli lotereya raqamlarini tanlashning yanada osonroq usulini o'z ichiga oladi: [sample](https://docs.python.org/3/library/random.html?highlight=random#random.sample) funksiyasi. U berilgan ma'lumotlar strukturasidan belgilangan o'lchamdagi tasodifiy tanlovni qaytaradi:

```python
from random import sample

number_pool = list(range(1, 41))
weekly_draw = sample(number_pool, 7)
print(weekly_draw)
```

<programming-exercise name='Lottery numbers' tmcname='part07-04_lottery_numbers'>

Iltimos, `lottery_numbers(amount: int, lower: int, upper: int)` nomli function yozing. U birinchi argument bilan belgilangan miqdorda tasodifiy sonlar yaratadi. Barcha sonlar `lower` dan `upper` gacha chegaralar ichida bo'lishi kerak. Sonlar ro'yxatda saqlanib, qaytarilishi kerak. Qaytarilgan ro'yxatda sonlar o'sish tartibida bo'lishi kerak.

Bular lotereya raqamlari bo'lgani uchun, ro'yxatda hech bir son ikki marta uchramasligi kerak.

Funksiya qanday ishlashi kerakligiga misol:

```python
for number in lottery_numbers(7, 1, 40):
    print(number)
```

<sample-output>

4
7
11
16
22
29
38

</sample-output>

</programming-exercise>

## Bu tasodifiy sonlar qayerdan keladi?

[random](https://docs.python.org/3/library/random.html) moduli imkoniyatlari ma'lum bir boshlang'ich qiymat va ba'zi arifmetik amallar asosida tasodifiy sonlar hosil qiladigan algorithm (algoritm)ga asoslangan. Boshlang'ich qiymat ko'pincha _seed value_ (urug' qiymat) deb ataladi.

Seed value-ni foydalanuvchi [seed](https://docs.python.org/3/library/random.html?highlight=random#random.seed) funksiyasi yordamida berishi mumkin:

```python
from random import randint, seed

seed(1337)
# this will always produce the same "random" number
print(randint(1, 100))
```

Agar tasodifiylashtirishga tayanadigan funksiyalarimiz bo'lsa va seed value o'rnatsak, funksiya har safar bajarilganda bir xil natija beradi. Natija turli Python versiyalarida har xil bo'lishi mumkin, ammo seed value o'rnatish bilan tasodifiylik mohiyatan yo'qoladi. Bu, masalan, dasturni testlashda foydali xususiyat bo'lishi mumkin.

<text-box variant="info" name="Haqiqiy tasodifiylik">

Aniqroq aytganda, `random` moduli beradigan sonlar haqiqiy tasodifiy emas. Ular _pseudorandom_ (psevdotasodifiy)dir. Kompyuterlar mohiyatan deterministik mashinalardir. Ideal holatda ularning ishlashini oxirgi bitigacha oldindan aytib berish mumkin bo'lishi kerak. Shu sababli kompyuter yordamida haqiqiy tasodifiy sonlar yaratish juda qiyin. Biroq ko'pgina ilovalar uchun psevdotasodifiy sonlar yetarlicha yaxshi. Haqiqiy tasodifiy sonlar kerak bo'lganda, seed value odatda kompyuterdan tashqaridagi manbadan, masalan, fon radiatsiyasi, shovqin darajasi yoki [lava chiroqlari](https://blog.cloudflare.com/randomness-101-lavarand-in-production/) yordamida hosil qilinadi.

Tasodifiylik haqida qo'shimcha ma'lumot uchun <a href="https://www.random.org/randomness/">random.org</a> saytiga qarang.

</text-box>

<programming-exercise name='Password generator, part 1' tmcname='part07-05_password_generator_part_1'>

Iltimos, a dan z gacha kichik harflardan iborat, kerakli uzunlikdagi parollar yaratadigan function yozing.

Funksiya qanday ishlashi kerakligiga misol:

```python
for i in range(10):
    print(generate_password(8))
```

<sample-output>

lttehepy
olsxttjl
cbjncrzo
dwxqjdgu
gpfdcecs
jabyvgar
xnbbonbl
ktmsjyww
ejhprmel
rjkoacib

</sample-output>

</programming-exercise>

<programming-exercise name='Password generator, part 2' tmcname='part07-06_password_generator_part_2'>

Iltimos, parol generatoringizning yaxshilangan versiyasini yozing. Funksiya endi uchta argument qabul qiladi:

* Agar ikkinchi argument `True` bo'lsa, yaratilgan parol bir yoki bir nechta raqamni ham o'z ichiga olishi kerak.
* Agar uchinchi argument `True` bo'lsa, yaratilgan parol ushbu maxsus belgilardan bir yoki bir nechtasini ham o'z ichiga olishi kerak: `!?=+-()#`.

Ushbu ikkita qo'shimcha argumentga qaramay, parol har doim kamida bitta kichik harfni o'z ichiga olishi kerak. Funksiya faqat shu qoidalarga muvofiq parol tuzish mumkin bo'lgan argumentlar kombinatsiyalari bilan chaqiriladi deb hisoblashingiz mumkin. Ya'ni, argumentlar, masalan, ham raqam, ham maxsus belgi o'z ichiga olgan uzunligi 2 bo'lgan parolni belgilamaydi, chunki u holda majburiy kichik harf uchun joy qolmaydi.

Funksiya qanday ishlashi kerakligiga misol:

```python
for i in range(10):
    print(generate_strong_password(8, True, True))
```

<sample-output>

2?0n+u31
u=m4nl94
n#=i6r#(
da9?zvm?
7h)!)g?!
a=59x2n5
(jr6n3b5
9n(4i+2!
32+qba#=
n?b0a7ey

</sample-output>

</programming-exercise>

<programming-exercise name='Dice roller' tmcname='part07-07_dice_roller'>

Ushbu mashqda siz o'yin kubiklari ishtirok etadigan o'yinlarda ishlatilishi mumkin bo'lgan ba'zi funksiyalarni yozasiz.

Oddiy kubiklar o'rniga bu mashq _non-transitive dice_ (tranzitiv bo'lmagan kubiklar)ni belgilaydi. Ular haqida [bu yerda](https://singingbanana.com/dice/article.htm) o'qishingiz yoki [bu videoni ko'rishingiz](https://www.youtube.com/watch?v=LrIp6CKUlH8) mumkin.

Siz uchta kubikdan foydalanasiz:

- A kubigining tomonlari: 3, 3, 3, 3, 3, 6
- B kubigining tomonlari: 2, 2, 2, 5, 5, 5
- C kubigining tomonlari: 1, 4, 4, 4, 4, 4

Iltimos, argument bilan belgilangan kubikni tashlaydigan `roll(die: str)` nomli function yozing. Bu qanday ishlashi kerakligiga misol:

```python
for i in range(20):
    print(roll("A"), " ", end="")
print()
for i in range(20):
    print(roll("B"), " ", end="")
print()
for i in range(20):
    print(roll("C"), " ", end="")
```

<sample-output>

3  3  3  3  3  3  3  3  3  3  3  3  3  3  3  3  6  3  6  3
2  2  5  2  2  5  5  2  2  5  2  5  5  5  2  5  2  2  2  2
4  4  4  4  4  1  1  4  4  4  1  4  4  4  4  4  4  4  4  4

</sample-output>

Shuningdek, uchinchi argument bilan belgilangan miqdorda ikkala kubikni tashlaydigan `play(die1: str, die2: str, times: int)` nomli function yozing. Funksiya tuple (kortej) qaytarishi kerak. Birinchi element 1-kubik necha marta yutganini, ikkinchisi 2-kubik necha marta yutganini, uchinchisi esa durranglar sonini ko'rsatishi kerak.

```python
result = play("A", "C", 1000)
print(result)
result = play("B", "B", 1000)
print(result)
```

<sample-output>

(292, 708, 0)
(249, 273, 478)

</sample-output>

</programming-exercise>

<programming-exercise name='Random words' tmcname='part07-08_random_words'>

Mashq shablonida ingliz tilidagi ba'zi so'zlarni, har bir qatorda bittadan, o'z ichiga olgan `words.txt` fayli bor.

Iltimos, `words.txt` faylidan `n` ta tasodifiy so'z o'z ichiga olgan ro'yxatni qaytaradigan `words(n: int, beginning: str)` nomli function yozing. Barcha so'zlar ikkinchi argument bilan belgilangan satrdan boshlanishi kerak. 

Bir xil so'z ro'yxatda ikki marta uchramasligi kerak. Agar belgilangan satrdan boshlanadigan so'zlar yetarli bo'lmasa, funksiya `ValueError` exception (istisno)ini chiqarishi kerak.

Funksiyaning ishlashiga misol:

```python
word_list = words(3, "ca")
for word in word_list:
    print(word)
```

<sample-output>

cat
car
carbon

</sample-output>

</programming-exercise>

<!---
<quiz id="d53a6898-f390-55ef-b266-95694bcbe704"></quiz>
-->
