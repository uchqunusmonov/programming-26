---
path: '/part-5/2-references'
title: "Reference (havola)lar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Variable (o'zgaruvchi)-ga reference (havola) nimani anglatishini bilib olasiz
- Bitta object (obyekt)-ga bir nechta reference bo'lishi mumkinligini tushunasiz
- List (ro'yxat)-lardan function (funksiya)-larda parameter (parametr) sifatida foydalana olasiz
- Function-ning side effect (yon ta'sir)i nimani anglatishini bilib olasiz

</text-box>

Hozirgacha biz variable-ni uning qiymatini o'z ichiga olgan qandaydir "quti" deb tasavvur qilib keldik. Texnik jihatdan Python-da bunday emas. Variable-da qiymatning o'zi emas, balki variable-ning haqiqiy qiymati bo'lgan _obyekt_ga _havola_ (reference) saqlanadi. Obyekt masalan son, satr yoki list bo'lishi mumkin.

Amalda bu variable-ning qiymati variable-ning o'zida _saqlanmasligini_ anglatadi. Buning o'rniga, kompyuter xotirasida qiymat topiladigan joy haqidagi ma'lumot saqlanadi.

Reference ko'pincha variable-dan xotiradagi haqiqiy qiymatga yo'nalgan o'q bilan tasvirlanadi:

<img src="5_2_1.png">

Demak, reference qiymatni qayerdan topish mumkinligini aytadi. `id` function-i yordamida variable aynan qayerga ishora qilayotganini bilib olish mumkin:

```python
a = [1, 2, 3]
print(id(a))
b = "This is a reference, too"
print(id(b))
```

<sample-output>

4538357072
4537788912

</sample-output>

Reference, ya'ni variable-ning ID-si butun son bo'lib, uni variable qiymati saqlanayotgan kompyuter xotirasidagi manzil deb tasavvur qilish mumkin. Agar yuqoridagi kodni o'z kompyuteringizda bajarsangiz, natija ehtimol boshqacha bo'ladi, chunki sizning variable-laringiz boshqa joylarga ishora qiladi, ya'ni havolalar boshqacha bo'ladi.

Python Tutor vizualizatsiya vositasi ham [oldingi bo'limda](/part-5/1-more-lists#visualising-code-containing-lists-within-lists) ko'rganimizdek, reference-larni variable-dan haqiqiy mazmunga yo'nalgan o'qlar sifatida ko'rsatadi. Biroq satrlarga kelganda vosita biroz "aldaydi". U satrlarni go'yo variable-larning o'zida saqlanayotgandek ko'rsatadi:

<img src="5_2_2.png">

Aslida Python satrlari xotiradagi joylarga reference-lar bilan, list-larga juda o'xshash tarzda ishlanadi.

Python-ning ko'plab o'rnatilgan turlari, masalan `str`, _o'zgarmas_ (immutable) hisoblanadi. Bu obyektning qiymati yoki uning biror qismi o'zgara olmasligini anglatadi. Qiymat yangi qiymat bilan almashtirilishi mumkin:

<img src="5_2_3.png">

Python-ning ba'zi turlari _o'zgaruvchan_ (mutable). Masalan, list-ning mazmuni butunlay yangi list yaratmasdan o'zgarishi mumkin:

<img src="5_2_4.png">

Python-da `int`, `float` va `bool` kabi asosiy ma'lumotlar turlari ham o'zgarmas ekanligi sizni hayratga solishi mumkin. Quyidagi kodga qaraylik:

```python
number = 1
number = 2
number += 10
```

Yuqoridagi buyruqlar shunchaki variable-da saqlangan qiymatni o'zgartirayotganday ko'rinadi, lekin aslida har bir buyruq kompyuter xotirasida butunlay yangi son yaratadi.

Quyidagi dasturning chiqishi vaziyatni yoritib beradi:

```python
number = 1
print(id(number))
number += 10
print(id(number))
a = 1
print(id(a))
```

<sample-output>

4535856912
4535856944
4535856912

</sample-output>

Dastlab `number` variable-i 4535856912 xotira manziliga ishora qiladi. `number`-ga yangi qiymat berilganda, u 4535856944 manzilga ishora qiladi. Endi `a` variable-iga 1 qiymati berilganda, `a` aynan `number` ham 1 qiymatini olgan paytda ishora qilgan joyga ishora qiladi.

Ko'rinishidan, Python 1 qiymatini 4535856912 xotira manzilida saqlagan. Variable-ga 1 qiymati berilganda, u kompyuter xotirasidagi shu manzilga _havola qiladi_.

Python-da _deyarli hamma narsa reference_ ekanligini yodda tutgan ma'qul, lekin bularning barchasi kundalik dasturlash vazifalarida kamdan-kam ahamiyatli bo'ladi. Shunday ekan, keling, amaliyroq masalalarga qaytaylik.

## Bitta list-ga bir nechta reference

List variable-ini yangi variable-ga berganingizda aslida nima sodir bo'ladi - list nusxalanadimi?

```python
a = [1, 2, 3]
b = a
b[0] = 10
```

`b = a` qiymat berish operatori `a` variable-ida saqlangan qiymatni `b` variable-iga nusxalaydi. Biroq `a`-da saqlangan qiymat list-ning _o'zi_ emas, balki list-ga _havola_.

Demak, `b = a` qiymat berish operatori reference-ni nusxalaydi. Natijada endi list joylashgan bitta xotira joyiga ikkita reference bor.

<img src="5_2_5.png">

List-ga ikkala reference-ning istalgan biri orqali murojaat qilish mumkin:

```python
list1 = [1, 2, 3, 4]
list2 = list1

list1[0] = 10
list2[1] = 20

print(list1)
print(list2)
```

<sample-output>

[10, 20, 3, 4]
[10, 20, 3, 4]

</sample-output>

Agar bitta list-ga bir nechta reference bo'lsa, list-ga murojaat qilish uchun ulardan istalgan biridan foydalanish mumkin. Boshqa tomondan, reference-lardan biri orqali kiritilgan o'zgarish boshqa reference-larga ham ta'sir qiladi, chunki ularning maqsadi bir xil.

Nima sodir bo'layotganini tushunishda vizualizatsiya vositasi yana juda foydali:

<img src="5_2_6.png">

## List-ni nusxalash

Agar list-ning haqiqiy alohida nusxasini yaratmoqchi bo'lsangiz, yangi list yaratib, unga asl list-dagi har bir elementni navbatma-navbat qo'shishingiz mumkin:


```python
my_list = [1, 2, 3, 3, 5]

new_list = []
for item in my_list:
    new_list.append(item)

new_list[0] = 10
new_list.append(6)
print("the original:", my_list)
print("the copy:", new_list)
```

<sample-output>

my_list [1, 2, 3, 3, 5]
new_list [10, 2, 3, 3, 5, 6]

</sample-output>

Vizualizatsiya vositasida nusxalash jarayonining lahzali ko'rinishi:

<img src="5_2_7.png">

`new_list` variable-i `my_list` variable-idan boshqa list-ga ishora qiladi.

List-ni nusxalashning osonroq yo'li avval slice (kesim)lar uchun ishlatgan kvadrat qavs operatori `[]`dir. `[:]` yozuvi to'plamdagi barcha elementlarni tanlaydi. Yon ta'sir sifatida u list-ning nusxasini yaratadi:

```python
my_list = [1,2,3,4]
new_list = my_list[:]

my_list[0] = 10
new_list[1] = 20

print(my_list)
print(new_list)
```

<sample-output>

[10, 2, 3, 4]
[1, 20, 3, 4]

</sample-output>

## List-lardan function-larda parameter sifatida foydalanish {#using-lists-as-parameters-in-functions}

List-ni function-ga argument (argument) sifatida uzatganingizda, siz shu list-ga reference uzatasiz. Bu function list-ni to'g'ridan-to'g'ri o'zgartira olishini anglatadi.

Quyidagi function argument sifatida list oladi va list oxiriga yangi element qo'shadi:

```python
def add_item(my_list: list):
    new_item = 10
    my_list.append(new_item)

a_list = [1,2,3]
print(a_list)
add_item(a_list)
print(a_list)
```

<sample-output>
[1, 2, 3]
[1, 2, 3, 10]
</sample-output>

E'tibor bering, `add_item` function-ining return value (qaytariladigan qiymat)i yo'q. U faqat argument sifatida olgan list-ni o'zgartiradi.

Vizualizatsiya vositasi bu yerda nima sodir bo'layotganini tushunishga yordam berishi mumkin:

<img src="5_2_8.png">

_Global frame_ main function-da aniqlangan variable-larni bildiradi, ko'k fonli *add_item* frame esa shu function ichidagi parametr va variable-larni ifodalaydi. Vizualizatsiyadan ko'rinib turibdiki, `add_item` function-i main function bilan aynan bir xil list-ga murojaat qiladi. `add_item` function-i ichida kiritilgan o'zgarishlar main function-ga ham ta'sir qiladi.

Bu funksionallikni amalga oshirishning yana bir usuli function ichida yangi list yaratib, uni qaytarishdir:

```python
def add_item(my_list: list) -> list:
    new_item = 10
    my_list_copy = my_list[:]
    my_list_copy.append(new_item)
    return my_list_copy

numbers = [1, 2, 3]
numbers2 = add_item(numbers)

print("original list:", numbers)
print("new list:", numbers2)
```

<sample-output>

original list: [1, 2, 3]
new list: [1, 2, 3, 10]

</sample-output>

Agar yuqoridagi kodda nima sodir bo'layotganini aniq tushunganingizga ishonchingiz komil bo'lmasa, iltimos, uni vizualizatsiya vositasida ko'rib chiqing.

## Argument sifatida berilgan list-ni tahrirlash

Quyida list-dagi har bir elementni o'nga oshirishi kerak bo'lgan function-ga urinish keltirilgan:

```python
def augment_all(my_list: list):
    new_list = []
    for item in my_list:
        new_list.append(item + 10)
    my_list = new_list

numbers = [1, 2, 3]
print("in the beginning:", numbers)
augment_all(numbers)
print("after the function is executed:", numbers)
```

<sample-output>

in the beginning: [1, 2, 3]
after the function is executed: [1, 2, 3]

</sample-output>

Nima sababdandir function ishlamayapti, xo'sh, nima bo'layapti?

Function argument sifatida list-ga _reference_ oladi. U `my_list` variable-ida saqlanadi. `my_list = new_list` qiymat berish operatori shu variable-ga yangi qiymat beradi. Endi `my_list` variable-i function ichida yaratilgan yangi list-ga ishora qiladi va asl list-ga reference function ichida endi mavjud emas. Biroq bu qiymat berish operatori function tashqarisida hech qanday ta'sir ko'rsatmaydi.

<!---
The following sequence of images illustrates the states of the variables at different stages during the execution of the function:

<img src="5_2_9.png" width="400">
-->

Bundan tashqari, yangi, oshirilgan qiymatlarni o'z ichiga olgan `new_list` variable-iga function tashqarisidan murojaat qilib bo'lmaydi. Function bajarilishi tugab, e'tibor main function-ga qaytganda u "yo'qoladi". Main function-dagi `numbers` variable-i doim asl list-ga ishora qiladi.

Vizualizatsiya vositasi bu yerda ham sizning do'stingiz. Iltimos, bosqichlarni diqqat bilan ko'rib chiqing va asl list function bajarilishidan umuman ta'sirlanmasligini kuzating:

<img src="5_2_10.png">

Buni tuzatishning bir yo'li yangi list-dagi barcha elementlarni eski list-ga birma-bir nusxalashdir:

```python
def augment_all(my_list: list):
    new_list = []
    for item in my_list:
        new_list.append(item + 10)

    # copy items from the new list into the old list
    for i in range(len(my_list)):
        my_list[i] = new_list[i]
```

Python-da to'plamdagi bir nechta elementga bir vaqtda qiymat berish uchun ixcham qisqartma ham bor:

```python
>>> my_list = [1, 2, 3, 4]
>>> my_list[1:3] = [10, 20]
>>> my_list
[1, 10, 20, 4]
```

Yuqoridagi misolda list-ning kesimiga boshqa to'plamdagi qiymatlar beriladi.

Bilganimizdek, kesim butun to'plamni o'z ichiga olishi mumkin:

```python
>>> my_list = [1, 2, 3, 4]
>>> my_list[:] = [100, 99, 98, 97]
>>> my_list
[100, 99, 98, 97]
```

Eski list-ning butun mazmuni almashtiriladi. Shundan ilhomlanib, oshiruvchi function-ning ishlaydigan versiyasi quyidagicha ko'rinishi mumkin:

```python
def augment_all(my_list: list):
    new_list = []
    for item in my_list:
        new_list.append(item + 10)

    my_list[:] = new_list
```

Aslida function ichida yangi list yaratishning umuman hojati yo'q. Yangi qiymatlarni to'g'ridan-to'g'ri asl list-ga berishimiz mumkin:

```python
def augment_all(my_list: list):
    for i in range(len(my_list)):
        my_list[i] += 10

```


<programming-exercise name="Ikkiga ko'paytirilgan elementlar" tmcname='part05-08_items_multiplied_by_two'>

Iltimos, argument sifatida butun sonlar list-ini oladigan `double_items(numbers: list)` nomli function yozing.

Function asl list-dagi barcha qiymatlar ikki baravar oshirilgan yangi list qaytarishi kerak. Function asl list-ni _o'zgartirmasligi_ kerak.

Function ishlashiga misol:

```python
if __name__ == "__main__":
    numbers = [2, 4, 5, 3, 11, -4]
    numbers_doubled = double_items(numbers)
    print("original:", numbers)
    print("doubled:", numbers_doubled)
```
<sample-output>

original: [2, 4, 5, 3, 11, -4]
doubled: [4, 8, 10, 6, 22, -8]

</sample-output>

</programming-exercise>


<programming-exercise name="Eng kichigini o'chirish" tmcname='part05-09_remove_smallest'>

Iltimos, argument sifatida butun sonlar list-ini oladigan `remove_smallest(numbers: list)` nomli function yozing.

Function list-dagi eng kichik elementni topib, o'chirishi kerak. List-da eng kichik element yagona deb hisoblashingiz mumkin.

Function-ning return value-si bo'lmasligi kerak - u parametr sifatida olgan list-ni to'g'ridan-to'g'ri o'zgartirishi kerak.

Function qanday ishlashiga misol:

```python
if __name__ == "__main__":
    numbers = [2, 4, 6, 1, 3, 5]
    remove_smallest(numbers)
    print(numbers)
```
<sample-output>

[2, 4, 6, 3, 5]

</sample-output>

</programming-exercise>


<programming-exercise name="Sudoku: setkani chiqarish va raqam qo'shish" tmcname='part05-10_sudoku_print_and_add'>

Ushbu mashqda biz oldingi bo'limdagi sudoku loyihasi uchun yana ikkita function-ni yakunlaymiz: `print_sudoku` va `add_number`.

`print_sudoku(sudoku: list)` function-i argument sifatida sudoku setkasini ifodalovchi ikki o'lchamli massivni oladi. Function setkani quyidagi misollarda ko'rsatilgan formatda chiqarishi kerak.

`add_number(sudoku: list, row_no: int, column_no: int, number:int)` function-i argument sifatida sudoku setkasini ifodalovchi ikki o'lchamli massivni, bitta katakning qator va ustun indekslariga ishora qiluvchi ikkita butun sonni va 1 dan 9 gacha bo'lgan bitta raqamni oladi. Function raqamni setkaning ko'rsatilgan joyiga qo'shishi kerak.

```python
sudoku  = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0]
]

print_sudoku(sudoku)
add_number(sudoku, 0, 0, 2)
add_number(sudoku, 1, 2, 7)
add_number(sudoku, 5, 7, 3)
print()
print("Three numbers added:")
print()
print_sudoku(sudoku)
```

<sample-output>

<pre>
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

Three numbers added:

2 _ _  _ _ _  _ _ _
_ _ 7  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ 3 _

_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

</pre>

</sample-output>

**Maslahat**

Esingizda bo'lsin, `print` function-ini qator o'tkazmasdan chaqirish mumkin:

```python
print("characters ", end="")
print("without carriage returns", end="")
```

<sample-output>

characters without carriage returns

</sample-output>

Ba'zan sizga faqat yangi qator kerak bo'ladi, buni argumentsiz print operatori bajaradi:

```python
print()
```

</programming-exercise>

<programming-exercise name="Sudoku: raqamni setka nusxasiga qo'shish" tmcname='part05-11_sudoku_add_to_copy'>

Bu sudoku bo'yicha eng oxirgi topshiriq. Bu safar biz setkaga yangi raqamlarni qo'shish function-ining biroz boshqacha versiyasini yaratamiz.

`copy_and_add(sudoku: list, row_no: int, column_no: int, number: int)` function-i argument sifatida sudoku setkasini ifodalovchi ikki o'lchamli massivni, bitta katakning qator va ustun indekslariga ishora qiluvchi ikkita butun sonni va 1 dan 9 gacha bo'lgan bitta raqamni oladi. Function yangi raqam to'g'ri joyga qo'shilgan asl setkaning nusxasini _qaytarishi_ kerak. Function parametr sifatida olingan asl setkani _o'zgartirmasligi_ kerak.

Oldingi mashqdagi `print_sudoku` function-i test qilish uchun foydali bo'lishi mumkin va u quyidagi misolda ishlatilgan:

```python
sudoku  = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0]
]

grid_copy = copy_and_add(sudoku, 0, 0, 2)
print("Original:")
print_sudoku(sudoku)
print()
print("Copy:")
print_sudoku(grid_copy)
```

<sample-output>

<pre>
Original:
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

Copy:
2 _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _
_ _ _  _ _ _  _ _ _

</pre>

</sample-output>

**Maslahat** 
Ichma-ich joylashgan list-lar bilan ishlaganda nusxalashda alohida ehtiyot bo'lish kerak. Aynan nimalarni aniq nusxalash kerak va o'zgarishlar aslida qayerda ta'sir qiladi? [Vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#mode=edit) bu yerda ham katta yordam beradi, garchi sudoku setkasining o'lchami ko'rinishni odatdagidan kamroq tartibli qilsa ham.

</programming-exercise>

<programming-exercise name='Krestiklar-nollar' tmcname='part05-12_tic_tac_toe'>

Krestiklar-nollar (Tic-Tac-Toe) 3 ga 3 setkada ikki o'yinchi tomonidan o'ynaladi, ular navbatma-navbat nollar va krestiklar kiritadi. Agar o'yinchilardan biri o'z belgilaridan uchtasini istalgan qator, ustun yoki diagonalga joylashtira olsa, u g'alaba qozonadi. Agar hech biri buni uddalay olmasa, durang bo'ladi.

Iltimos, berilgan belgini taxtadagi berilgan koordinatalarga qo'yadigan `play_turn(game_board: list, x: int, y: int, piece: str)` nomli function yozing. Taxtadagi koordinatalar qiymatlari 0 dan 2 gacha.

**Eslatma:** sudoku mashqlari bilan solishtirganda, bu yerda function oladigan argumentlar tartibi teskari. Avval `x` ustuni, keyin `y` qatori keladi.

Taxta quyidagi satrlardan iborat:

* `""`: bo'sh katak
* `"X"`: 1-o'yinchi belgisi
* `"O"`: 2-o'yinchi belgisi

Agar katak bo'sh bo'lsa va belgi o'yin taxtasiga muvaffaqiyatli qo'yilgan bo'lsa, function `True` qaytarishi kerak. Agar katak band bo'lsa yoki koordinatalar yaroqsiz bo'lsa, function `False` qaytarishi kerak.

Function bajarilishiga misol:

```python
game_board = [["", "", ""], ["", "", ""], ["", "", ""]]
print(play_turn(game_board, 2, 0, "X"))
print(game_board)
```

<sample-output>

True
[['', '', 'X'], ['', '', ''], ['', '', '']]

</sample-output>

</programming-exercise>

<programming-exercise name='Matritsani transponirlash' tmcname='part05-13_transpose_matrix'>

Iltimos, argument sifatida ikki o'lchamli butun sonlar massivini, ya'ni matritsani oladigan `transpose(matrix: list)` nomli function yozing. Function matritsani _transponirlashi_ kerak. Transponirlash asosan matritsani diagonali bo'ylab ag'darishni anglatadi: ustunlar qatorga, qatorlar ustunga aylanadi.

Matritsa kvadrat matritsa, ya'ni qatorlar va ustunlar soni teng deb hisoblashingiz mumkin.

Quyidagi matritsa

```python
1 2 3
4 5 6
7 8 9
```

transponirlangandan keyin quyidagicha ko'rinadi:

```python
1 4 7
2 5 8
3 6 9
```

Function-ning return value-si bo'lmasligi kerak. Matritsa reference orqali to'g'ridan-to'g'ri o'zgartirilishi kerak.

</programming-exercise>

## Function-larning yon ta'sirlari

Agar function argument sifatida list-ga reference olsa, u shu list-ni o'zgartira oladi. Agar dasturchi to'g'ridan-to'g'ri o'zgartirishlarni nazarda tutmagan bo'lsa, parametr sifatida olingan list-ni tasodifan o'zgartirish dasturning boshqa joylarida muammolarga olib kelishi mumkin.

Keling, list-dagi ikkinchi eng kichik elementni topishi kerak bo'lgan function-ni ko'rib chiqaylik:

```python
def second_smallest(my_list: list) -> int:
    # in an ordered list, the second smallest item is at index 1
    my_list.sort()
    return my_list[1]

numbers = [1, 4, 2, 5, 3, 6, 4, 7]
print(second_smallest(numbers))
print(numbers)
```

<sample-output>
2
[1, 2, 3, 4, 4, 5, 6, 7]
</sample-output>

Function ikkinchi eng kichik elementni ishonchli topadi, lekin bundan tashqari list-ni joyida saralaydi va elementlar tartibini o'zgartiradi. Agar tartib dasturning boshqa joylarida muhim bo'lsa, function-ni chaqirish xatolarga olib kelishi mumkin. Reference orqali murojaat qilingan obyektga ataylab qilinmagan o'zgartirishlar function-ning _yon ta'siri_ (side effect) deb ataladi.

Function-ga kichik o'zgartirish kiritib, yon ta'sirdan qochishimiz mumkin:

```python
def second_smallest(my_list: list) -> int:
    list_copy = sorted(my_list)
    return list_copy[1]

numbers = [1, 4, 2, 5, 3, 6, 4, 7]
print(second_smallest(numbers))
print(numbers)
```

<sample-output>

2
[1, 4, 2, 5, 3, 6, 4, 7]

</sample-output>

`sorted` function-i list-ning yangi, saralangan nusxasini qaytaradi, shuning uchun ikkinchi eng kichik elementni qidirish endi asl list tartibiga aralashmaydi.

Function-larning yon ta'sir keltirib chiqarishidan qochish odatda yaxshi dasturlash amaliyoti hisoblanadi. Yon ta'sirlar dasturning barcha holatlarda mo'ljallanganidek ishlashini tekshirishni qiyinlashtirishi mumkin.

Yon ta'sirlardan xoli function-lar _sof function-lar_ (pure functions) deb ham ataladi. Ayniqsa funksional dasturlash uslubiga amal qilinganda bu keng tarqalgan ideal hisoblanadi. Biz bu mavzuni yanada chuqurroq _Dasturlash bo'yicha ilg'or kurs_ (Advanced Course in Programming)da o'rganamiz, bu kurs ushbu kursdan keyingisidir.

<!---
A quiz to review the contents of this section:

<quiz id="b254a4f9-09bb-55c8-87c0-538f91e51ace"></quiz>
-->
