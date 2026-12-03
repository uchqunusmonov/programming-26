---
path: '/part-4/4-definite-iteration'
title: 'Aniq takrorlash'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz aniq (definite) va noaniq (indefinite) takrorlash o'rtasidagi farqni bilib olasiz
- Siz Python `for` loop (sikl)i qanday ishlashini bilib olasiz
- Siz ro'yxatlar (list) va satrlar (string) bo'ylab yurish uchun `for` siklidan foydalana olasiz

</text-box>

Ro'yxat elementlari bo'ylab yurish uchun `while` siklidan foydalanishingiz mumkin, xuddi satrlar bo'ylab yurish uchun while sikllaridan foydalanganimiz kabi. Quyidagi dastur ro'yxat elementlarini har birini alohida qatorga chiqaradi:

```python
my_list = [3, 2, 4, 5, 2]

index = 0
while index < len(my_list):
    print(my_list[index])
    index += 1
```

<sample-output>

3
2
4
5
2

</sample-output>

Bu, shubhasiz, ishlaydi, lekin ro'yxat bo'ylab yurishning ancha murakkab usuli, chunki ro'yxatning qaysi elementida turganingizni eslab qolish uchun `index` yordamchi variable (o'zgaruvchi)sidan foydalanishingiz kerak. Yaxshiyamki, Python ro'yxatlar, satrlar va shunga o'xshash boshqa tuzilmalar bo'ylab yurishning ancha tushunarli usulini taklif qiladi.

## for sikli

Tayyor elementlar to'plami bo'ylab yurmoqchi bo'lganingizda, Python-ning `for` sikli buni sizning o'rningizga bajaradi. Masalan, sikl ro'yxatdagi barcha elementlar bo'ylab birinchisidan oxirgisigacha yura oladi.

`while` siklidan foydalanganda dastur sikl necha marta iteration (takrorlanish) bajarishini oldindan "bilmaydi". U shart (condition) yolg'on bo'lguncha yoki sikldan boshqacha yo'l bilan chiqilguncha takrorlanaveradi. Shu sababli u _noaniq takrorlash (indefinite iteration)_ toifasiga kiradi. for siklida takrorlanishlar soni sikl sozlanayotganda aniqlanadi, shuning uchun u _aniq takrorlash (definite iteration)_ toifasiga kiradi.

G'oya shundaki, `for` sikli to'plamdagi elementlarni birma-bir oladi va har biri ustida bir xil amallarni bajaradi. Dasturchi qaysi element qachon qayta ishlanayotgani haqida qayg'urishi shart emas. for siklining sintaksisi quyidagicha:

```python
for <variable> in <collection>:
    <block>
```

`for` sikli to'plamdagi elementni oladi, uni o'zgaruvchiga tayinlaydi, kod blokini bajaradi va keyingi elementga o'tadi. To'plamdagi barcha elementlar qayta ishlangach, dasturning bajarilishi sikldan keyingi qatordan davom etadi.

<img src="4_4_1.png" alt="Ro'yxat bo'ylab takrorlash">

Quyidagi dastur `for` sikli yordamida ro'yxatdagi barcha elementlarni chiqaradi:

```python
my_list = [3, 2, 4, 5, 2]

for item in my_list:
    print(item)
```

<sample-output>

3
2
4
5
2

</sample-output>

Ushbu bo'limning boshidagi misol bilan solishtirganda, tuzilma tushunish uchun ancha oson. `for` sikli elementlar to'plami bo'ylab oddiy yurishni juda sodda qiladi.

Xuddi shu tamoyil satrdagi belgilarga ham tegishli:

```python
name = input("Please type in your name: ")

for character in name:
    print(character)
```

<sample-output>

Please type in your name: **Grace**
G
r
a
c
e

</sample-output>

<programming-exercise name='Yulduzlarga burkangan' tmcname='part04-20_star_studded'>

Iltimos, foydalanuvchidan satr kiritishni so'raydigan program (dastur) yozing. So'ng dastur kiritilgan har bir belgini alohida qatorga chiqaradi. Har bir belgidan keyin o'zining qatorida yulduzcha (*) chiqarilishi kerak.

U quyidagicha ishlashi kerak:

<sample-output>

Please type in a string: **Python**
P
*
y
*
t
*
h
*
o
*
n
*

</sample-output>

**Eslatma:** bu mashqda hech qanday function (funksiya) yozish talab qilinmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` blokiga joylashtirmasligingiz __kerak__.

</programming-exercise>

## `range` funksiyasi

Ko'pincha kodning ma'lum bir qismini necha marta takrorlamoqchi ekaningizni bilasiz. Masalan, 1 dan 100 gacha bo'lgan barcha sonlar bo'ylab yurishni xohlashingiz mumkin. `for` siklga ulangan `range` funksiyasi buni sizning o'rningizga bajaradi.

range funksiyasini chaqirishning bir necha xil usuli bor. Eng oddiy usul — funksiyaga faqat bitta argument (argument) berish, u diapazonning oxirgi nuqtasini bildiradi. Oxirgi nuqtaning o'zi kiritilmaydi, xuddi satr kesmalaridagi kabi. Boshqacha aytganda, `range(n)` funksiya chaqiruvi siklga 0 dan `n-1` gacha bo'lgan diapazonni beradi:

```python
for i in range(5):
    print(i)
```

<sample-output>

0
1
2
3
4

</sample-output>

Ikkita argument bilan funksiya ikki son orasidagi diapazonni qaytaradi. `range(a,b)` funksiyasi `a` dan boshlanib `b-1` da tugaydigan diapazonni beradi:

```python
for i in range(3, 7):
    print(i)
```

<sample-output>

3
4
5
6

</sample-output>

Nihoyat, uchinchi argument bilan diapazonning har bir qiymat orasidagi _qadam_ o'lchamini ham belgilashingiz mumkin. `range(a, b, c)` funksiya chaqiruvi `a` dan boshlanib, `b-1` da tugaydigan va har qadamda `c` ga o'zgaradigan diapazonni beradi:

```python
for i in range(1, 9, 2):
    print(i)
```

<sample-output>

1
3
5
7

</sample-output>

Qadam manfiy ham bo'lishi mumkin. Shunda diapazon teskari tartibda bo'ladi. E'tibor bering, bu yerda dastlabki ikkita argument ham almashtirilgan:

```python
for i in range(6, 2, -1):
    print(i)
```

<sample-output>

6
5
4
3

</sample-output>

<programming-exercise name='Manfiydan musbatgacha' tmcname='part04-21_negative_to_positive'>

Iltimos, foydalanuvchidan musbat butun son N ni so'raydigan dastur yozing. So'ng dastur -N va N orasidagi (ikkalasini ham qo'shgan holda) barcha sonlarni chiqaradi, lekin _0 sonini tashlab ketadi_. Har bir son alohida qatorga chiqarilishi kerak.

Kutilayotgan natijaga misol:

<sample-output>

Please type in a positive integer: **4**
-4
-3
-2
-1
1
2
3
4

</sample-output>

**Eslatma:** bu mashqda hech qanday funksiya yozish talab qilinmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` blokiga joylashtirmasligingiz __kerak__.

</programming-exercise>

## Diapazondan ro'yxatgacha

`range` funksiyasi range obyekti (object) qaytaradi, u ko'p jihatdan ro'yxatga o'xshab ishlaydi, lekin aslida ro'yxat emas. Funksiya qaytargan qiymatni chiqarishga urinsangiz, faqat range obyektining tavsifini ko'rasiz:

```python
numbers = range(2, 7)
print(numbers)
```

<sample-output>

range(2, 7)

</sample-output>

`list` funksiyasi diapazonni ro'yxatga aylantiradi. Ro'yxat diapazondagi barcha qiymatlarni o'z ichiga oladi. Bundan keyingi Advanced Course in Programming kursi bu mavzuga ko'proq oydinlik kiritadi.

```python
numbers = list(range(2, 7))
print(numbers)
```

<sample-output>

[2, 3, 4, 5, 6]

</sample-output>

## Avtomatik testlar talablarini eslatish

Hozirgacha mashqlar sizdan funksiyalar yozishni so'raganda, andozalar (template) quyidagicha ko'rinardi:

```python
# Write your solution here
# You can test your function by calling it within the following block
if __name__ == "__main__":
    sentence = "it was a dark and stormy python"
    print(first_word(sentence))
    print(second_word(sentence))
    print(last_word(sentence))
```

Endi andozalarda `if __name__ == "__main__"` blokidan foydalanish haqida eslatmalar bo'lmaydi. Biroq avtomatik testlar baribir uning ishlatilishini talab qiladi, shuning uchun funksiyangizni dasturingizning asosiy funksiyasi ichida test qilganingizda blokni o'zingiz qo'shishingiz kerak bo'ladi.

**Eslatma:** ba'zi mashqlar, masalan, ushbu bo'limda keladigan _Palindromlar_ mashqi, sizdan yozgan funksiyangizni chaqiradigan kodni ham yozishni kutadi. Bu kod `if __name__ == "__main__"` blokiga joylashtirilmasligi _kerak_. Avtomatik testlar o'sha blok ichidagi hech qanday kodni bajarmaydi, shuning uchun funksiya chaqiruvlarini o'sha yerga qo'ysangiz, yechimingiz to'liq bo'lmaydi.

<programming-exercise name="Yulduzlar ro'yxati" tmcname='part04-22_list_of_stars'>

Iltimos, argument sifatida butun sonlar ro'yxatini oladigan `list_of_stars` nomli funksiya yozing. Funksiya yulduzcha belgilaridan iborat qatorlarni chiqarishi kerak. Ro'yxatdagi sonlar har bir qatorda nechta yulduzcha bo'lishini belgilaydi.

Masalan, `list_of_stars([3, 7, 1, 1, 2])` funksiya chaqiruvi bilan quyidagi chiqarilishi kerak:

<sample-output>

<pre>
***
*******
*
*
**
</pre>

</sample-output>

<!-- **Huomaa** että tällä hetkellä Windowsissa on ongelmia joidenkin tehtävien testien suorittamisessa. Jos törmäät seuraavaan virheilmoitukseen

<img src="4_3_2.png" alt="Listan iterointi">

voit suorittaa testit lähettämällä ne palvelimelle valitsemalla testien suoritusnapin oikealla puolella olevasta symbolista avautuvasta TMC-valikosta _Submit solutions_.

Ongelman saa korjattua menemällä laajennuksen asennusvalikkoon ja muuttamalla "TMC Data" -kohdassa tehtävien sijainnin johonkin toiseen sijaintiin, jonka tiedostopolku on lyhempi, allaolevassa kuvassa nappi _change path_. Siirrossa saattaa kestää hetken, joten odotathan operaation päättymistä.

<img src="4_3_3.png" alt="Iterating over a list">

Ongelmaan pyritään saamaan parempi ratkaisu lähipäivinä. -->

</programming-exercise>

<programming-exercise name='Anagrammalar' tmcname='part04-23_anagrams'>

Iltimos, argument sifatida ikkita satr oladigan `anagrams` nomli funksiya yozing. Agar satrlar bir-birining anagrammasi bo'lsa, funksiya `True` qaytaradi. Ikki so'z aynan bir xil belgilarni o'z ichiga olsa, ular anagramma hisoblanadi.

Funksiya qanday ishlashi kerakligiga bir nechta misol:

```python
print(anagrams("tame", "meta")) # True
print(anagrams("tame", "mate")) # True
print(anagrams("tame", "team")) # True
print(anagrams("tabby", "batty")) # False
print(anagrams("python", "java")) # False
```

Maslahat: `sorted` funksiyasini satrlarda ham ishlatish mumkin.

</programming-exercise>

<programming-exercise name='Palindromlar' tmcname='part04-24_palindromes'>

Iltimos, satr argument-ini oladigan va satr palindrom bo'lsa `True` qaytaradigan `palindromes` nomli funksiya yozing. Palindromlar — oldinga va orqaga aynan bir xil yoziladigan so'zlardir.

Shuningdek, foydalanuvchi palindrom kiritmaguncha so'zlarni kiritishni so'raydigan asosiy dastur ham yozing:

<sample-output>

Please type in a palindrome: **python**
that wasn't a palindrome
Please type in a palindrome: **java**
that wasn't a palindrome
Please type in a palindrome: **oddoreven**
that wasn't a palindrome
Please type in a palindrome: **neveroddoreven**
neveroddoreven is a palindrome!

</sample-output>

**Eslatma:** asosiy dastur `if __name__ == "__main__":` bloki ichida **bo'lmasligi kerak**

</programming-exercise>

<programming-exercise name="Musbat sonlar yig'indisi" tmcname='part04-25_sum_of_positives'>

Iltimos, argument sifatida butun sonlar ro'yxatini oladigan `sum_of_positives` nomli funksiya yozing. Funksiya ro'yxatdagi musbat qiymatlar yig'indisini qaytaradi.

```python
my_list = [1, -2, 3, -4, 5]
result = sum_of_positives(my_list)
print("The result is", result)
```

<sample-output>

The result is 9

</sample-output>

</programming-exercise>

Bu mashqlarda biz ro'yxatlarni argument va qaytariladigan qiymat sifatida ishlatamiz. Bu [oldingi bo'limda](/part-4/3-lists#a-list-as-an-argument-or-a-return-value) ko'rib chiqilgan, agar takrorlash kerak bo'lsa.

<programming-exercise name='Juft sonlar' tmcname='part04-26_even_numbers'>

Iltimos, argument sifatida butun sonlar ro'yxatini oladigan `even_numbers` nomli funksiya yozing. Funksiya asl ro'yxatdagi juft sonlarni o'z ichiga olgan yangi ro'yxat qaytaradi.

```python
my_list = [1, 2, 3, 4, 5]
new_list = even_numbers(my_list)
print("original", my_list)
print("new", new_list)
```

<sample-output>

original [1, 2, 3, 4, 5]
new [2, 4]

</sample-output>

</programming-exercise>

<programming-exercise name="Ro'yxatlar yig'indisi" tmcname='part04-27_sum_of_lists'>

Iltimos, argument sifatida butun sonlarning ikkita ro'yxatini oladigan `list_sum` nomli funksiya yozing. Funksiya ikkita asl ro'yxatdagi har bir indeksdagi elementlar yig'indisini o'z ichiga olgan yangi ro'yxat qaytaradi. Ikkala ro'yxatda ham elementlar soni bir xil deb hisoblashingiz mumkin.

Funksiya ish jarayoniga misol:

```python
a = [1, 2, 3]
b = [7, 8, 9]
print(list_sum(a, b)) # [8, 10, 12]
```

</programming-exercise>

<programming-exercise name='Turli sonlar' tmcname='part04-28_distinct_numbers'>

Iltimos, argument sifatida butun sonlar ro'yxatini oladigan `distinct_numbers` nomli funksiya yozing. Funksiya asl ro'yxatdagi sonlarni kattaligi tartibida va har bir turli son faqat bir marta uchraydigan qilib o'z ichiga olgan yangi ro'yxat qaytaradi.

```python
my_list = [3, 2, 2, 1, 3, 3, 1]
print(distinct_numbers(my_list)) # [1, 2, 3]
```

</programming-exercise>

## Ro'yxatdagi eng yaxshi yoki eng yomon elementni topish

Dasturlashdagi juda keng tarqalgan vazifa — ma'lum mezonlarga ko'ra ro'yxatdagi eng yaxshi yoki eng yomon elementni topishdir. Oddiy yechim — hozirgacha qayta ishlangan elementlardan qaysi biri eng mos kelganini "eslab qolish" uchun yordamchi o'zgaruvchidan foydalanish. Bu vaqtinchalik eng yaxshi tanlov keyin har bir element bilan navbatma-navbat solishtiriladi va takrorlash oxirida o'zgaruvchi to'plamdagi eng yaxshisini o'z ichiga oladi.

Hali to'liq kompilyatsiya bo'lmaydigan taxminiy qoralama:

```python
best = initial_value # The initial value depends on the situation
for item in my_list:
    if item is better than best:
        best = item

# We now have the best one figured out!
```

Yakuniy dastur kodining tafsilotlari ro'yxatdagi elementlar turiga va shuningdek eng yaxshi (yoki eng yomon) elementni tanlash mezonlariga bog'liq. Ba'zan sizga bir nechta yordamchi o'zgaruvchi kerak bo'lishi mumkin.

Keling, bu usulni biroz mashq qilaylik.

<programming-exercise name="Ro'yxatdagi eng uzunining uzunligi" tmcname='part04-29_length_of_longest'>

Iltimos, argument sifatida satrlar ro'yxatini oladigan `length_of_longest` nomli funksiya yozing. Funksiya eng uzun satr uzunligini qaytaradi.

```python
my_list = ["first", "second", "fourth", "eleventh"]

result = length_of_longest(my_list)
print(result)
```

```python
my_list = ["adele", "mark", "dorothy", "tim", "hedy", "richard"]

result = length_of_longest(my_list)
print(result)
```

<sample-output>

8
7

</sample-output>

</programming-exercise>

<programming-exercise name="Ro'yxatdagi eng qisqasi" tmcname='part04-30_shortest_in_list'>

Iltimos, argument sifatida satrlar ro'yxatini oladigan `shortest` nomli funksiya yozing. Funksiya satrlardan qaysi biri eng qisqa bo'lsa, o'shani qaytaradi. Agar bir nechtasi teng darajada qisqa bo'lsa, funksiya eng qisqa satrlardan istalganini qaytarishi mumkin (testlarda bunday holat bo'lmaydi). Ro'yxatda bo'sh satrlar bo'lmaydi deb hisoblashingiz mumkin.


```python
my_list = ["first", "second", "fourth", "eleventh"]

result = shortest(my_list)
print(result)
```

```python
my_list = ["adele", "mark", "dorothy", "tim", "hedy", "richard"]

result = shortest(my_list)
print(result)
```

<sample-output>

first
tim

</sample-output>

</programming-exercise>

<programming-exercise name="Ro'yxatdagi barcha eng uzunlari" tmcname='part04-31_all_longest_in_list'>

Iltimos, argument sifatida satrlar ro'yxatini oladigan `all_the_longest` nomli funksiya yozing. Funksiya asl ro'yxatdagi eng uzun satrni o'z ichiga olgan yangi ro'yxat qaytarishi kerak. Agar bir nechtasi teng darajada uzun bo'lsa, funksiya eng uzun satrlarning barchasini qaytarishi kerak.

Qaytarilgan ro'yxatdagi satrlar tartibi asl ro'yxatdagi bilan bir xil bo'lishi kerak.

```python
my_list = ["first", "second", "fourth", "eleventh"]

result = all_the_longest(my_list)
print(result) # ['eleventh']
```

```python
my_list = ["adele", "mark", "dorothy", "tim", "hedy", "richard"]

result = all_the_longest(my_list)
print(result) # ['dorothy', 'richard']
```

</programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="b1a91143-3137-5833-a771-6801f541a43b"></quiz>
-->
