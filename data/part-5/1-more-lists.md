---
path: '/part-5/1-more-lists'
title: "Ko'proq list (ro'yxat)lar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Turli turdagi elementlarga ega list (ro'yxat)lar yarata olasiz
- Ma'lumotlarni tartibga solish uchun list-lardan qanday foydalanishni bilib olasiz
- Matritsani ikki o'lchamli list sifatida saqlay olasiz

</text-box>

<!--the same text is in sections 3-1, 5-1 and 6-1, check them all if you're changing this-->
<text-box variant='hint' name="Ushbu kursdagi mashqlar haqida">

Malakali dasturchi bo'lish ko'p mashq qilishni, ba'zan hatto ancha mexanik mashqlarni ham talab qiladi. Bu shuningdek masalalarni yechish ko'nikmalarini rivojlantirish va intuitsiyadan foydalanishni o'z ichiga oladi. Shuning uchun ushbu kursda turli xil mashqlar juda ko'p. Ularning ba'zilari sizdan materialda o'rgangan narsangizni oddiygina qo'llashni talab qiladi, ba'zilari esa ataylab murakkabroq va ochiq yechimli.

Ba'zi mashqlar dastlab juda qiyin tuyulishi mumkin, lekin bunda tashvishlanishga hojat yo'q. Mashqlarning hech biri qat'iy majburiy emas, aslida kursdan o'tish uchun _har bir qismdagi ballarning atigi 25 % i talab qilinadi._ Kursdan o'tish haqida batafsil ma'lumotni [baholash sahifasida](/grading-and-exams) topishingiz mumkin.

**Mashqlar qiyinlik darajasi bo'yicha biror tartibda joylashtirilmagan.** Har bir bo'lim odatda ba'zi yangi dasturlash tushunchalarini taqdim etadi, so'ngra bu tushunchalar ham oddiyroq, ham murakkabroq mashqlar bilan mustahkamlanadi. **Agar siz juda qiyin tuyulgan mashqqa duch kelsangiz, keyingisiga o'ting.** Keyinroq vaqtingiz bo'lsa, qiyinroq mashqlarga istalgan payt qaytishingiz mumkin.

Ishlar muqarrar ravishda qiyinlashganda, bir tasalli so'z: bu hafta imkonsiz darajada qiyin tuyulgan topshiriq, taxminan to'rt haftadan keyin ancha oson bo'lib tuyulishi ehtimoldan xoli emas.

</text-box>

## Turli turdagi ma'lumotlarga ega list-lar

Oldingi qismda biz asosan butun son elementli list-lar bilan ishladik, lekin list-larda istalgan turdagi qiymatlarni saqlash mumkin. String (satr)-lar list-i quyidagicha ko'rinishi mumkin:

```python
names = ["Marlyn", "Ruth", "Paul"]
print(names)
names.append("David")
print(names)

print("Number of names on the list:", len(names))
print("Names in alphabetical order:")
names.sort()
for name in names:
  print(name)
```

<sample-output>

['Marlyn', 'Ruth', 'Paul']
['Marlyn', 'Ruth', 'Paul', 'David']
Number of names on the list: 4
Names in alphabetical order:
David
Marlyn
Paul
Ruth

</sample-output>

Floating point number (haqiqiy son)-lar ham list elementi bo'la oladi:

```python
measurements = [-2.5, 1.1, 7.5, 14.6, 21.0, 19.2]

for measure in measurements:
    print(measure)

mean = sum(measurements) / len(measurements)

print("The mean is:", mean)
```

<sample-output>

-2.5
1.1
7.5
14.6
21.0
19.2
The mean is: 10.15

</sample-output>

<!--a similar warning is in sections 3-4, 4-6 and 5-1, check them all if you're changing this-->
## Eslatma: function-lar ichida global variable-lardan foydalanish

Biz function (funksiya) ta'riflari ichida yangi variable (o'zgaruvchi)-lar yaratish mumkinligini bilamiz, lekin function o'zidan tashqarida, main function-da yaratilgan variable-larni ham ko'ra oladi. Bunday variable-lar _global_ variable-lar deb ataladi.

Function-lar ichidan global variable-lardan foydalanish odatda yomon g'oya. Boshqa muammolar qatorida, bu izlash qiyin bo'lgan bug (xatolik)-larga sabab bo'lishi mumkin.

Quyida "xato tufayli" global variable-dan foydalanadigan function misoli keltirilgan:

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

Ikkala function chaqiruvida ham to'g'ri turdagi argument (argument) bo'lsa-da, function doim global `name_list` variable-ida saqlangan narsani chiqaradi.

Vaziyatni yanada chalkashtirish uchun shuni eslang: avtomatik testlar uchun function-laringizni sinash maqsadidagi barcha kod `if __name__ == "__main__":` bloki ichiga joylashtirilishi kerak. Oldingi misolni o'zgartirish kerak:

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

E'tibor bering, global variable endi `if` bloki ichida yaratilmoqda.

TMC tizimidagi avtomatik testlar `if` blokidagi kodning birortasini ham bajarmasdan ishga tushiriladi. Shuning uchun bu oxirgi misolda function nazariy jihatdan ham ishlamaydi, chunki u testlar bajarilayotganda umuman mavjud bo'lmagan `name_list` variable-iga murojaat qiladi.

## Ogohlantirish: parameter (parametr)ni qayta yozish va juda erta qaytish

Ushbu qismdagi mashqlarga o'tishdan oldin ko'rib chiqishimiz kerak bo'lgan bir nechta yangi xatolik manbalari bor. Keling, butun son list-da topilgan yoki topilmaganini aytadigan function-ni ko'rib chiqaylik. Ikkalasi ham function parametrlari sifatida aniqlangan:

```python
def number_in_list(numbers: list, number: int):
    for number in numbers:
        if number == number:
            return True
        else:
            return False
```

Bu function doim `True` qaytaradiganga o'xshaydi. Sababi `for` loop (sikl)i `number` parametrida saqlangan qiymatni qayta yozib yuboradi. Shu sababli `if` operatoridagi shart doim rost bo'ladi.

Parametr nomini o'zgartirish muammoni hal qiladi:

```python
def number_in_list(numbers: list, searched_number: int):
    for number in numbers:
        if number == searched_number:
            return True
        else:
            return False
```

Endi `if` operatoridagi shart yaxshiroq ko'rinadi. Lekin yangi muammo bor, chunki function hali ham to'g'ri ishlamayotganga o'xshaydi. Quyidagini sinab ko'rish xatolikni namoyon qiladi:

```python
found = number_in_list([1, 2, 3, 4], 3)
print(found)  # prints out False
```

Muammo shundaki, function list-dagi barcha sonlarni tekshirmasdan juda erta qaytadi. Aslida function list-ning faqat birinchi elementini olib, uning qiymatiga qarab `True` yoki `False` qaytaradi. Son list-da _yo'qligini_ list-dagi barcha elementlarni tekshirib chiqmaguncha bila olmaymiz. `return False` buyrug'i `for` siklidan tashqariga joylashtirilishi kerak:

```python
def number_in_list(numbers: list, searched_number: int):
    for number in numbers:
        if number == searched_number:
            return True

    return False
```

Keling, yana bitta noto'g'ri function-ni ko'rib chiqaylik:

```python
def unique_numbers(numbers: list):
    # a helper variable to store all the numbers we've already checked
    numbers = []
    for number in numbers:
        # have we seen this number already?
        if number in numbers:
            return False
        numbers.append(number)

    return True

unique = unique_numbers([1, 2, 2])
print(unique)  # prints out True
```

Bu function list-dagi barcha sonlar bir-biridan farq qilishini tekshirishi kerak, lekin u doim `True` qaytaradi.

Bu yerda function yana xato tufayli o'z parametrida saqlangan qiymatni qayta yozib yuboradi. Function `numbers` variable-idan allaqachon tekshirilgan barcha sonlarni saqlash uchun foydalanmoqchi bo'ladi, lekin bu asl argument list-ni qayta yozib yuboradi. Yordamchi variable nomini o'zgartirish oson yechimdir:

```python
def unique_numbers(numbers: list):
    # a helper variable to store all the numbers we've already checked
    numbers_checked = []
    for number in numbers:
        # have we seen this number already?
        if number in numbers_checked:
            return False
        numbers_checked.append(number)

    return True

unique = unique_numbers([1, 2, 2])
print(unique)  # prints out False
```

Shunga o'xshash va boshqa ko'plab muammolarni debugger (xatolarni tuzatish vositasi) yoki [vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#mode=edit) yordamida topish va tuzatish mumkin. Ulardan samarali foydalanishni o'rganish naqadar muhimligini yetarlicha ta'kidlab bo'lmaydi.

<programming-exercise name='Eng uzun satr' tmcname='part05-01_longest_string'>

Iltimos, argument sifatida satrlar list-ini oladigan `longest(strings: list)` nomli function yozing. Function list-dagi eng uzun satrni topib, qaytaradi. List-da doim bitta eng uzun satr bor deb hisoblashingiz mumkin.

Kutilayotgan xatti-harakatga misol:

```python

if __name__ == "__main__":
    strings = ["hi", "hiya", "hello", "howdydoody", "hi there"]
    print(longest(strings))

```

<sample-output>

howdydoody

</sample-output>

</programming-exercise>

## List ichidagi list-lar

List elementlari o'zlari ham list bo'lishi mumkin:

```python
my_list = [[5, 2, 3], [4, 1], [2, 2, 5, 1]]
print(my_list)
print(my_list[1])
print(my_list[1][0])
```
<sample-output>

[[5, 2, 3], [4, 1], [2, 2, 5, 1]]
[4, 1]
4

</sample-output>

List ichidagi list-lar nima uchun foydali bo'lishi mumkin?

Esingizda bo'lsin, list-lar turli turdagi elementlarni o'z ichiga olishi mumkin. Siz inson haqidagi ma'lumotni list-da saqlashingiz mumkin. Masalan, birinchi element sifatida uning ismini, ikkinchi element sifatida yoshini, uchinchi element sifatida esa bo'yini metrda kiritishingiz mumkin:

```python
["Anne", 12, 1.45]
```

Insonlar ma'lumotlar bazasi esa list bo'lishi mumkin, uning elementlari bitta inson haqidagi ma'lumotni o'z ichiga olgan list-lar bo'ladi:

```python
persons = [["Betty", 10, 1.37], ["Peter", 7, 1.25], ["Emily", 32, 1.64], ["Alan", 39, 1.78]]

for person in persons:
  name = person[0]
  age = person[1]
  height = person[2]
  print(f"{name}: age {age} years, height {height} meters")
```

<sample-output>

Betty: age 10 years, height 1.37 meters
Peter: age 7 years, height 1.25 meters
Emily: age 32 years, height 1.64 meters
Alan: age 39 years, height 1.78 meters

</sample-output>

`for` sikli tashqi list-dagi elementlar bo'ylab birma-bir o'tadi. Ya'ni, bitta inson haqidagi ma'lumotni o'z ichiga olgan har bir list navbatma-navbat `person` variable-iga beriladi.

List-lar har doim ham ma'lumotni, masalan inson haqidagi ma'lumotni ifodalashning eng yaxshi usuli emas. Biz tez orada Python _dictionary_ (lug'at)lariga duch kelamiz, ular ko'pincha bunday holatlarga ko'proq mos keladi.

## Matritsalar

Ikki o'lchamli massiv yoki _matritsa_ ham list ichidagi list-ning tabiiy qo'llanilishidir.

Masalan, quyidagi matritsa

<img src="5_1_1.png">

Python-da ikki o'lchamli list sifatida quyidagicha ifodalanishi mumkin:

```python
my_matrix = [[1, 2, 3], [3, 2, 1], [4, 5, 6]]
```

Matritsa list-lardan iborat list bo'lgani uchun, matritsa ichidagi alohida elementlarga ketma-ket kvadrat qavslar yordamida murojaat qilish mumkin. Birinchi index (indeks) qatorga, ikkinchisi esa ustunga ishora qiladi. Indekslash noldan boshlanadi, shuning uchun masalan `my_matrix[0][1]` birinchi qatordagi ikkinchi elementga ishora qiladi.

```python
my_matrix = [[1, 2, 3], [3, 2, 1], [4, 5, 6]]

print(my_matrix[0][1])
my_matrix[1][0] = 10
print(my_matrix)
```

<sample-output>

2
[[1, 2, 3], [10, 2, 1], [4, 5, 6]]

</sample-output>

Har qanday boshqa list kabi, matritsaning qatorlari bo'ylab `for` sikli bilan aylanib chiqish mumkin. Quyidagi kod matritsaning har bir qatorini alohida qatorda chiqaradi:

```python
my_matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

for row in my_matrix:
    print(row)
```

<sample-output>

[1, 2, 3]
[4, 5, 6]
[7, 8, 9]

</sample-output>

Xuddi shunday, alohida elementlarga murojaat qilish uchun ichma-ich sikllardan foydalanish mumkin. Quyidagi kod ikkita `for` sikli yordamida matritsadagi har bir elementni alohida qatorda chiqaradi:

```python
my_matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

for row in my_matrix:
    print("a new row")
    for element in row:
        print(element)
```

<sample-output>

a new row
1
2
3
a new row
4
5
6
a new row
7
8
9

</sample-output>

## List ichida list-lar bo'lgan kodni vizualizatsiya qilish {#visualising-code-containing-lists-within-lists}

List ichida list-lar bo'lgan dasturlarni dastlab tushunish qiyin tuyulishi mumkin. Python Tutor-ning [vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html) ularning qanday ishlashini tushunishda katta yordam beradi. Quyida yuqoridagi misolning vizualizatsiyasi keltirilgan:

<img src="5_1_2.png">

Yuqoridagi rasm 3 ga 3 matritsa texnik jihatdan to'rtta list-dan iboratligini ko'rsatadi. Birinchi list butun matritsani ifodalaydi. Qolgan uchta list birinchi list-ning elementlari bo'lib, qatorlarni ifodalaydi.

Ko'p o'lchamli list-lar bo'ylab ichma-ich sikllar bilan aylanib chiqish mumkin bo'lgani uchun, list-larning o'zini ham ichma-ich joylashgan deb o'ylash tabiiy, lekin yuqoridagi rasm aslida bunday emasligini ko'rsatadi. Buning o'rniga, butun matritsani ifodalovchi list matritsadagi har bir qatorni ifodalovchi alohida list-ga "ishora qiladi". Bu _reference_ (havola) deb ataladi va [keyingi bo'limda](/part-5/2-references) bu g'oya chuqurroq o'rganiladi.

Yuqoridagi rasmda bajarilish matritsaning ikkinchi qatoriga yetib kelgan va `row` variable-i hozir aynan shu list-ga havola qiladi. `element` variable-i bajarilish hozir turgan elementni o'z ichiga oladi. `element`-da saqlangan qiymat list-ning o'rtadagi elementi, ya'ni 5.

## Matritsadagi elementlarga murojaat qilish

Matritsa ichidagi bitta qatorga murojaat qilish oddiy - shunchaki kerakli qatorni tanlang. Quyidagi function tanlangan qatordagi elementlar yig'indisini hisoblaydi:

```python
def sum_of_row(my_matrix, row_no: int):
    # choose the desired row from within the matrix
    row = my_matrix[row_no]
    row_sum = 0
    for item in row:
        row_sum += item

    return row_sum

m = [[4, 2, 3, 2], [9, 1, 12, 11], [7, 8, 9, 5], [2, 9, 15, 1]]

my_sum = sum_of_row(m, 1)
print(my_sum) # prints out 33 (which equals 9 + 1 + 12 + 11)
```

Matritsa ichidagi ustunlar bilan ishlash biroz murakkabroq, chunki matritsa qatorlar bo'yicha saqlanadi: 

```python
def sum_of_column(my_matrix, column_no: int):
    # go through each row and select the item at the chosen position
    column_sum = 0
    for row in my_matrix:
        column_sum += row[column_no]

    return column_sum

m = [[4, 2, 3, 2], [9, 1, 12, 11], [7, 8, 9, 5], [2, 9, 15, 1]]

my_sum = sum_of_column(m, 2)
print(my_sum) # prints out 39 (which equals 3 + 12 + 9 + 15)
```

Bu yerda ko'rib chiqilayotgan ustun _har bir qatordagi_ 2-indeksdagi elementlardan iborat.

Bu function-lar qanday ishlashini tushunish uchun [vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html) albatta tavsiya etiladi.

Matritsa ichidagi bitta elementning qiymatini o'zgartirish oddiy: matritsa ichidan qatorni, so'ngra qator ichidan ustunni tanlang:

```python
def change_value(my_matrix, row_no: int, column_no: int, new_value: int):
    # choose the desired row
    row = my_matrix[row_no]
    # select the correct item within the row
    row[column_no] = new_value

m = [[4, 2, 3, 2], [9, 1, 12, 11], [7, 8, 9, 5], [2, 9, 15, 1]]

print(m)
change_value(m, 2, 3, 1000)
print(m)
```

<sample-output>

[[4, 2, 3, 2], [9, 1, 12, 11], [7, 8, 9, 5], [2, 9, 15, 1]]
[[4, 2, 3, 2], [9, 1, 12, 11], [7, 8, 9, 1000], [2, 9, 15, 1]]

</sample-output>

E'tibor bering, yuqorida tanlangan elementga murojaat qilish uchun qator va ustun indekslaridan foydalandik. Agar matritsa mazmunini o'zgartirmoqchi bo'lsak, elementlarga ularning indekslari orqali murojaat qilishimiz kerak. Bu shuni anglatadiki, matritsa mazmunini o'zgartirmoqchi bo'lsak, matritsa bo'ylab aylanib chiqish uchun oddiy `for item in list` siklidan foydalana olmaymiz.

Buning o'rniga, elementlar indekslarini, masalan `while` sikli yoki `range` function-idan foydalanadigan `for` sikli yordamida kuzatib borishimiz kerak. Quyidagi kod matritsadagi har bir elementning qiymatini bittaga oshiradi:

```python
m = [[1,2,3], [4,5,6], [7,8,9]]

for i in range(len(m)): # using the number of rows in the matrix
    for j in range(len(m[i])): # using the number of items on each row 
        m[i][j] += 1

print(m)
```

<sample-output>

[[2, 3, 4], [5, 6, 7], [8, 9, 10]]

</sample-output>

Tashqi sikl noldan matritsa uzunligigacha, ya'ni matritsadagi qatorlar soniga qadar bo'lgan indekslar bo'ylab o'tadi. Ichki sikl esa noldan matritsa ichidagi har bir qator uzunligigacha bo'lgan indekslar bo'ylab o'tadi.

<programming-exercise name='Mos keladigan elementlar soni' tmcname='part05-02_number_of_elements'>

Iltimos, argument sifatida butun sonlarning ikki o'lchamli massivini va bitta butun son qiymatini oladigan `count_matching_elements(my_matrix: list, element: int)` nomli function yozing. Function matritsa ichida nechta element argument qiymatiga mos kelishini sanaydi.

Function qanday ishlashi kerakligiga misol:

```python
m = [[1, 2, 1], [0, 3, 4], [1, 0, 0]]
print(count_matching_elements(m, 1))
```

<sample-output>

3

</sample-output>

</programming-exercise>

## O'yinda ma'lumotlar tuzilmasi sifatida ikki o'lchamli massiv

Matritsa turli o'yinlarda juda foydali ma'lumotlar tuzilmasi bo'lishi mumkin. Masalan, quyidagi rasmdagi sudoku o'yinining setkasi

<img src="5_1_3.png">

matritsa shaklida quyidagicha ifodalanishi mumkin:

```python
sudoku = [
  [9, 0, 0, 0, 8, 0, 3, 0, 0],
  [0, 0, 0, 2, 5, 0, 7, 0, 0],
  [0, 2, 0, 3, 0, 0, 0, 0, 4],
  [0, 9, 4, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 7, 3, 0, 5, 6, 0],
  [7, 0, 5, 0, 6, 0, 4, 0, 0],
  [0, 0, 7, 8, 0, 3, 9, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 3],
  [3, 0, 0, 0, 0, 0, 0, 0, 2]
]
```

Bu yerda nol qiymati bo'sh katakni ifodalaydi, chunki nol tugallangan sudoku jumboqida qabul qilinadigan qiymat emas.

Quyida yuqoridagi sudoku setkasini chiqarish uchun oddiy function keltirilgan:

```python
def print_grid(sudoku):
    for row in sudoku:
        for square in row:
            if square > 0:
                print(f" {square}", end="")
            else:
                print(" _", end="")
        print()

print_grid(sudoku)
```

Chiqish quyidagicha ko'rinishi kerak::

```x

 9 _ _ _ 8 _ 3 _ _
 _ _ _ 2 5 _ 7 _ _
 _ 2 _ 3 _ _ _ _ 4
 _ 9 4 _ _ _ _ _ _
 _ _ _ 7 3 _ 5 6 _
 7 _ 5 _ 6 _ 4 _ _
 _ _ 7 8 _ 3 9 _ _
 _ _ 1 _ _ _ _ _ 3
 3 _ _ _ _ _ _ _ 2

```

O'yin taxtasi ko'rinishidagi har qanday keng tarqalgan o'yinni shunga o'xshash tarzda modellashtirish mumkin. Shaxmat, Minesweeper, Dengiz jangi (Battleship) yoki Mastermind kabi o'yinlarning barchasi ikki o'lchamli setkaga asoslangan. Sudoku uchun o'yin holatini ifodalashda raqamlardan foydalanish tabiiy, lekin boshqa o'yinlar uchun boshqa usullar yaxshiroq bo'lishi mumkin.

<programming-exercise name="Go o'yini" tmcname='part05-03_go'>

Go o'yinida ikki o'yinchi navbatma-navbat o'yin taxtasiga qora va oq toshlarni qo'yadi. G'olib - taxtada o'z o'yin donalari bilan kattaroq maydonni o'rab ola oladigan o'yinchi. 

Iltimos, argument sifatida ikki o'lchamli massivni oladigan `who_won(game_board: list)` nomli function yozing. Massiv quyidagi holatlarni ifodalovchi butun son qiymatlaridan iborat:

* 0: bo'sh katak
* 1: 1-o'yinchi o'yin donasi
* 2: 2-o'yinchi o'yin donasi

Go-ning hisoblash qoidalari ancha murakkab bo'lishi mumkin, lekin bu mashqda har bir o'yinchining taxtadagi donalari sonini solishtirish yetarli. Shuningdek, o'yin taxtasining o'lchami cheklanmagan.

Agar 1-o'yinchi g'alaba qozonsa, function 1 qiymatini, 2-o'yinchi g'alaba qozonsa, 2 qiymatini qaytarishi kerak. Agar ikkala o'yinchining taxtadagi donalari soni teng bo'lsa, function 0 qiymatini qaytarishi kerak.

</programming-exercise>

<programming-exercise name='Sudoku: qatorni tekshirish' tmcname='part05-04_sudoku_row'>

Iltimos, argument sifatida sudoku setkasini ifodalovchi ikki o'lchamli massivni va bitta qatorga ishora qiluvchi butun sonni oladigan `row_correct(sudoku: list, row_no: int)` nomli function yozing. Qatorlar 0 dan indekslanadi.

Function qator to'g'ri to'ldirilganligiga, ya'ni unda 1 dan 9 gacha bo'lgan raqamlarning har biri ko'pi bilan bir martadan uchrashiga qarab `True` yoki `False` qaytarishi kerak.

```python
sudoku = [
  [9, 0, 0, 0, 8, 0, 3, 0, 0],
  [2, 0, 0, 2, 5, 0, 7, 0, 0],
  [0, 2, 0, 3, 0, 0, 0, 0, 4],
  [2, 9, 4, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 7, 3, 0, 5, 6, 0],
  [7, 0, 5, 0, 6, 0, 4, 0, 0],
  [0, 0, 7, 8, 0, 3, 9, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 3],
  [3, 0, 0, 0, 0, 0, 0, 0, 2]
]

print(row_correct(sudoku, 0))
print(row_correct(sudoku, 1))
```

<sample-output>

True
False

</sample-output>

</programming-exercise>

<programming-exercise name='Sudoku: ustunni tekshirish' tmcname='part05-05_sudoku_column'>

Iltimos, argument sifatida sudoku setkasini ifodalovchi ikki o'lchamli massivni va bitta ustunga ishora qiluvchi butun sonni oladigan `column_correct(sudoku: list, column_no: int)` nomli function yozing. Ustunlar 0 dan indekslanadi. 

Function ustun to'g'ri to'ldirilganligiga, ya'ni unda 1 dan 9 gacha bo'lgan raqamlarning har biri ko'pi bilan bir martadan uchrashiga qarab `True` yoki `False` qaytarishi kerak.

```python
sudoku = [
  [9, 0, 0, 0, 8, 0, 3, 0, 0],
  [2, 0, 0, 2, 5, 0, 7, 0, 0],
  [0, 2, 0, 3, 0, 0, 0, 0, 4],
  [2, 9, 4, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 7, 3, 0, 5, 6, 0],
  [7, 0, 5, 0, 6, 0, 4, 0, 0],
  [0, 0, 7, 8, 0, 3, 9, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 3],
  [3, 0, 0, 0, 0, 0, 0, 0, 2]
]

print(column_correct(sudoku, 0))
print(column_correct(sudoku, 1))
```

<sample-output>

False
True

</sample-output>

</programming-exercise>

<programming-exercise name='Sudoku: blokni tekshirish' tmcname='part05-06_sudoku_block'>

Iltimos, argument sifatida sudoku setkasini ifodalovchi ikki o'lchamli massivni va bitta katakning qator va ustun indekslariga ishora qiluvchi ikkita butun sonni oladigan `block_correct(sudoku: list, row_no: int, column_no: int)` nomli function yozing. Qatorlar va ustunlar 0 dan indekslanadi. 

Function berilgan indekslardan o'ngga va pastga qarab joylashgan 3 ga 3 blok to'g'ri to'ldirilganligiga qarab `True` yoki `False` qaytarishi kerak. Ya'ni blokda 1 dan 9 gacha bo'lgan raqamlarning har biri ko'pi bilan bir martadan uchrashiga qarab.

E'tibor bering, bu function sudoku qoidalariga qat'iy amal qilmaydi. Haqiqiy sudoku o'yinida tekshiriladigan bloklar atigi 9 ta bo'lib, ular (0, 0), (0, 3), (0, 6), (3, 0), (3, 3), (3, 6), (6, 0), (6, 3) va (6, 6) indekslarida joylashgan. Bu yerda indekslarga bunday cheklovlar joriy qilinmasligi kerak.

```python
sudoku = [
  [9, 0, 0, 0, 8, 0, 3, 0, 0],
  [2, 0, 0, 2, 5, 0, 7, 0, 0],
  [0, 2, 0, 3, 0, 0, 0, 0, 4],
  [2, 9, 4, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 7, 3, 0, 5, 6, 0],
  [7, 0, 5, 0, 6, 0, 4, 0, 0],
  [0, 0, 7, 8, 0, 3, 9, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 3],
  [3, 0, 0, 0, 0, 0, 0, 0, 2]
]

print(block_correct(sudoku, 0, 0))
print(block_correct(sudoku, 1, 2))
```

<sample-output>

False
True

</sample-output>

Birinchi function chaqiruvi `0, 0` indekslaridagi katakdan boshlanuvchi 3 ga 3 blokni tekshirishi kerak:

<pre>
9 0 0
2 0 0
0 2 0
</pre>

Ikkinchi function chaqiruvi 1-qator, 2-ustundagi katakdan boshlanuvchi 3 ga 3 blokni tekshirishi kerak:

<pre>
0 2 5
0 3 0
4 0 0
</pre>

Bu ikkinchi blok haqiqiy sudoku o'yinida tekshirilmagan bo'lardi, lekin sizning function-ingiz uni tekshirishga imkon berishi kerak.

</programming-exercise>

<programming-exercise name='Sudoku: setkani tekshirish' tmcname='part05-07_sudoku_grid'>

Iltimos, argument sifatida sudoku setkasini ifodalovchi ikki o'lchamli massivni oladigan `sudoku_grid_correct(sudoku: list)` nomli function yozing. Function to'liq sudoku setkasi to'g'ri to'ldirilganligini aniqlash uchun oldingi uchta mashqdagi function-lardan foydalanishi kerak. Yuqoridagi mashqlardagi function-larni ushbu mashq uchun Python kod faylingizga nusxalang.

Function setkadagi to'qqizta qator, ustun va 3 ga 3 bloklarning har birini tekshirishi kerak. Agar ularning barchasida 1 dan 9 gacha bo'lgan raqamlarning har biri ko'pi bilan bir martadan uchrasa, function `True` qaytaradi. Agar bittasi ham noto'g'ri to'ldirilgan bo'lsa, function `False` qaytaradi. 

Ushbu mashqlar ustidagi sudoku setkasi rasmida setka ichidagi to'qqizta blok qalinroq chegaralar bilan ko'rsatilgan. Function aynan shu bloklarni tekshirishi kerak va ular (0, 0), (0, 3), (0, 6), (3, 0), (3, 3), (3, 6), (6, 0), (6, 3) va (6, 6) indekslaridan boshlanadi. 

```python
sudoku1 = [
  [9, 0, 0, 0, 8, 0, 3, 0, 0],
  [2, 0, 0, 2, 5, 0, 7, 0, 0],
  [0, 2, 0, 3, 0, 0, 0, 0, 4],
  [2, 9, 4, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 7, 3, 0, 5, 6, 0],
  [7, 0, 5, 0, 6, 0, 4, 0, 0],
  [0, 0, 7, 8, 0, 3, 9, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 3],
  [3, 0, 0, 0, 0, 0, 0, 0, 2]
]

print(sudoku_grid_correct(sudoku1))

sudoku2 = [
  [2, 6, 7, 8, 3, 9, 5, 0, 4],
  [9, 0, 3, 5, 1, 0, 6, 0, 0],
  [0, 5, 1, 6, 0, 0, 8, 3, 9],
  [5, 1, 9, 0, 4, 6, 3, 2, 8],
  [8, 0, 2, 1, 0, 5, 7, 0, 6],
  [6, 7, 4, 3, 2, 0, 0, 0, 5],
  [0, 0, 0, 4, 5, 7, 2, 6, 3],
  [3, 2, 0, 0, 8, 0, 0, 5, 7],
  [7, 4, 5, 0, 0, 3, 9, 0, 1]
]

print(sudoku_grid_correct(sudoku2))
```

<sample-output>

False
True

</sample-output>

</programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="ccb6dcbf-1065-513f-9294-15f42a318300"></quiz>
-->
