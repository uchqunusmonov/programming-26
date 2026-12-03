---
path: '/part-8/1-objects-and-methods'
title: "Obyektlar va metodlar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz dasturlashda object (obyekt) nima ekanini bilib olasiz
- Siz alohida obyektlarning mustaqilligi nimani anglatishini tushunasiz
- Siz obyektlarni yaratishni va ularga murojaat qilishni o'rganasiz

</text-box>

Bu Dasturlash bo'yicha ilg'or kursning birinchi qismi. Material Visual Studio Code muharriri bilan foydalanish uchun mo'ljallangan, xuddi oldingi Dasturlashga kirish kursi kabi. Agar Visual Studio Code'dan hali foydalanmagan bo'lsangiz, o'rnatish ko'rsatmalarini [bu yerda](https://www.mooc.fi/en/installation/vscode), oldingi kursdagi dasturlash muhiti bilan tanishtiruvni esa [bu yerda](/part-4/1-vscode) topasiz.

Dasturlashga kirish kursida biz dasturlarimizda o'zaro bog'liq ma'lumotlarni birga guruhlash ko'pincha mantiqli ekanini payqadik. Masalan, kitob haqida ma'lumotni saqlamoqchi bo'lsak, ma'lumotlarni bitta ma'lumotlar strukturasiga uyushtirish uchun tuple (kortej) yoki dictionary (lug'at)dan foydalanish mantiqli bo'lishi mumkin.

Kortej ishlatilganda yechim quyidagicha ko'rinishi mumkin:

```python
name = "In Search of Lost Typing"
author = "Marcel Pythons"
year = 1992

# Combine these in a tuple
book = (name, author, year)

# Print the name of the book
print(book[0])
```

Bunday holatda lug'atdan foydalanishning afzalligi shundaki, kalit sifatida index (indeks)lar o'rniga satrlardan foydalanishimiz mumkin. Ya'ni, ma'lumotlar strukturasida saqlanadigan elementlarga tavsiflovchi nomlar berishimiz mumkin:

```python
name = "In Search of Lost Typing"
author = "Marcel Pythons"
year = 1992

# Combine these in a dictionary
book = {"name": name, "author": author, "year": year}

# Print the name of the book
print(book["name"])
```

Ikkala holatda ham biz yangi _obyekt_ yaratmoqdamiz. Dasturlashda bu termin mustaqil butunlik degan aniq ma'noga ega, bu holatda u qandaydir tarzda o'zaro bog'liq bo'lgan ma'lumot bo'laklarini o'z ichiga oladi. Mustaqil bo'lish bitta obyektga kiritilgan har qanday o'zgarish boshqa obyektlarga ta'sir qilmasligini bildiradi.

Agar kitoblarning tuzilishi jihatidan bir xil ikkita tasvirini bir xil kalitli lug'atlar yordamida yaratsak, ularning biriga kiritilgan har qanday o'zgarish ikkinchisiga hech qanday ta'sir ko'rsatmaydi:

```python
book1 = {"name": "The Old Man and the Pythons", "author": "Ernest Pythons", "year": 1952}
book2 = {"name": "Seven Pythons", "author": "Aleksis Python", "year": 1894}

print(book1["name"])
print(book2["name"])

book1["name"] = "A Farewell to ARM Processors"

print(book1["name"])
print(book2["name"])
```

<sample-output>

The Old Man and the Pythons
Seven Pythons
A Farewell to ARM Processors
Seven Pythons

</sample-output>

<img src="8_1_1.png">

<text-box variant="info" name="Python obyektlari">

Dasturlashga kirish kursidan eslayotgan bo'lishingiz mumkin, Python'dagi har qanday qiymat ichkarida obyekt sifatida qayta ishlanadi. Bu o'zgaruvchida saqlangan qiymat _obyektga havola_ (reference) ekanini anglatadi. Ma'lumotlarning o'zi kompyuter xotirasida obyekt ichida saqlanadi. Agar `a = 3` buyrug'i bilan yangi o'zgaruvchiga qiymat tayinlasangiz, o'zgaruvchida saqlangan qiymat 3 _emas_, balki _3 qiymatini o'z ichiga olgan obyektga havola_ bo'ladi.

Boshqa ko'pgina dasturlash tillari (hech bo'lmaganda obyektga yo'naltirilgan dasturlashni qo'llab-quvvatlaydiganlari) maxsus aniqlangan _primitive data types_ (primitiv ma'lumot turlari)ni o'z ichiga oladi. Ular odatda hech bo'lmaganda butun sonlar, haqiqiy sonlar va mantiqiy qiymatlarni o'z ichiga oladi. Primitivlar to'g'ridan-to'g'ri qayta ishlanadi, ya'ni ular havola sifatida emas, balki bevosita o'zgaruvchilarda saqlanadi. Python'da bunday primitivlar yo'q, ammo Python'dagi asosiy ma'lumot turlari bilan ishlash amalda juda o'xshash. Bu asosiy ma'lumot turlarining obyektlari (masalan, sonlar, mantiqiy qiymatlar va satrlar) _immutable_ (o'zgarmas) bo'lib, ya'ni ularni xotirada o'zgartirib bo'lmaydi. Agar asosiy ma'lumot turidagi o'zgaruvchida saqlangan qiymatni o'zgartirish kerak bo'lsa, butun havola almashtiriladi, ammo obyektning o'zi xotirada o'zgarishsiz qoladi.

</text-box>

## Obyektlar va metodlar

Obyektda saqlangan ma'lumotlarga _metodlar_ orqali murojaat qilish mumkin. Method (metod) bu o'zi biriktirilgan aniq obyekt ustida ishlaydigan function (funksiya). Metodlarni boshqa funksiyalardan ajratib turadigan narsa ularning chaqirilish usulidir: avval maqsad qilingan obyektning nomi yoziladi, so'ng nuqta, keyin metod nomi, agar bo'lsa argumentlar bilan. Masalan, `values` metodi lug'at yoki `dict` turidagi obyektda saqlangan barcha qiymatlarni qaytaradi:

```python
# this creates an object of type dictionary with the name book
book = {"name": "The Old Man and the Pythons", "author": "Ernest Pythons", "year": 1952}

# Print out all the values
# The method call values() is written after the name of the variable
# Remember the dot notation!
for value in book.values():
    print(value)
```

<sample-output>

The Old Man and the Pythons
Ernest Pythons
1952

</sample-output>

Xuddi shunday, satr metodlari o'zi chaqirilgan satr obyektiga qaratilgan bo'ladi. Satr metodlariga ba'zi misollar: `count` va `find`:

```python
name = "Imaginary Irene"

# Print out the number of times the letter I is found
print(name.count("I"))

# The number of letters I found in another string
print("Irreverent Irises in Islington".count("I"))

# The index of the substring Irene
print(name.find("Irene"))

# This string has no such substring
print("A completely different string".find("Irene"))
```

<sample-output>

2
3
10
-1

</sample-output>

Satr metodlari qiymat qaytaradi, lekin satr mazmunini o'zgartirmaydi. Yuqorida aytilganidek, Python'dagi satrlar o'zgarmasdir. Biroq bu barcha metodlarga tegishli emas. Python ro'yxatlari o'zgaruvchan (mutable), shuning uchun Python ro'yxat metodlari o'zi chaqirilgan ro'yxat mazmunini o'zgartirishi mumkin:

```python
my_list = [1,2,3]

# Add a couple of items
my_list.append(5)
my_list.append(1)

print(my_list)

# Remove the first item
my_list.pop(0)

print(my_list)
```

<sample-output>

[1, 2, 3, 5, 1]
[2, 3, 5, 1]

</sample-output>

<programming-exercise name='The smallest average result' tmcname='part08-01_smallest_average'>

Iltimos, argument sifatida uchta lug'at obyektini qabul qiladigan `smallest_average(person1: dict, person2: dict, person3: dict)` nomli function yozing.

Har bir lug'at obyekti quyidagi kalitlarga moslashtirilgan qiymatlarni o'z ichiga oladi:

* `"name"`: ishtirokchining ismi
* `"result1"`: ishtirokchining birinchi natijasi (1 dan 10 gacha butun son)
* `"result2"`: ishtirokchining ikkinchi natijasi (yuqoridagidek)
* `"result3"`: ishtirokchining uchinchi natijasi (yuqoridagidek)

Funksiya har bir ishtirokchi uchun uchta natijaning o'rtachasini hisoblashi va so'ng o'rtacha natijasi eng kichik bo'lgan ishtirokchini qaytarishi kerak. Qaytariladigan qiymat ishtirokchi haqidagi ma'lumotlarni o'z ichiga olgan butun lug'at obyekti bo'lishi kerak.

Durang bo'lmaydi deb hisoblashingiz mumkin, ya'ni faqat bitta ishtirokchi eng kichik o'rtacha natijaga ega bo'ladi.

Funksiyaning ishlashiga misol:

```python
person1 = {"name": "Mary", "result1": 2, "result2": 3, "result3": 3}
person2 = {"name": "Gary", "result1": 5, "result2": 1, "result3": 8}
person3 = {"name": "Larry", "result1": 3, "result2": 1, "result3": 1}

print(smallest_average(person1, person2, person3))
```

<sample-output>

{'name': 'Larry', 'result1': 3, 'result2': 1, 'result3': 1}

</sample-output>

</programming-exercise>

<programming-exercise name='Row sums' tmcname='part08-02_row_sums '>

Python'da o'zgaruvchida saqlangan har bir qiymat obyektga havoladir, shuning uchun ro'yxatda saqlangan har qanday qiymat ham obyektga havoladir. Bu matritsa ma'lumotlar strukturasini modellashtirishda ham to'g'ri: yuqori darajadagi ro'yxatdagi har bir qiymat boshqa ro'yxatga havola bo'lib, u o'z navbatida matritsa elementlarini ifodalovchi obyektlarga havolalarni o'z ichiga oladi.

Iltimos, argument sifatida butun sonlar matritsasini qabul qiladigan `row_sums(my_matrix: list)` nomli function yozing.

Funksiya matritsadagi har bir qatorga yangi element qo'shishi kerak. Bu element o'sha qatordagi boshqa elementlarning yig'indisini o'z ichiga oladi. Funksiyaning qaytariladigan qiymati yo'q. U parametr sifatida berilgan matritsani joyida o'zgartirishi kerak.

Funksiyaning ishlashiga misol:

```python
my_matrix = [[1, 2], [3, 4]]
row_sums(my_matrix)
print(my_matrix)
```

<sample-output>

[[1, 2, 3], [3, 4, 7]]

</sample-output>

</programming-exercise>
