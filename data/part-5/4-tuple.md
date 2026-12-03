---
path: '/part-5/4-tuple'
title: 'Tuple (kortej)'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Tuple (kortej) ma'lumotlar turi bilan tanishasiz
- Turli xil qiymatlardan tuple-lar yarata olasiz
- Tuple va list (ro'yxat) o'rtasidagi farqni bilib olasiz
- Tuple-larning ba'zi odatiy qo'llanilish holatlarini ayta olasiz

</text-box>

Tuple ko'p jihatdan list-ga o'xshash ma'lumotlar tuzilmasidir. Ikkalasi o'rtasidagi eng muhim farqlar:

* Tuple-lar doira qavslar `()` ichiga olinadi, list-lar esa kvadrat qavslar `[]` ichiga olinadi
* Tuple-lar _o'zgarmas_ (immutable), list-ning mazmuni esa o'zgarishi mumkin

Quyidagi kod nuqtaning koordinatalarini o'z ichiga olgan tuple yaratadi:

```python
point = (10, 20)
```

Tuple-da saqlangan elementlarga xuddi list-dagi elementlar kabi index (indeks) orqali murojaat qilinadi:

```python
point = (10, 20)
print("x coordinate:", point[0])
print("y coordinate:", point[1])
```

<sample-output>

x coordinate: 10
y coordinate: 20

</sample-output>

Tuple-da saqlangan qiymatlarni tuple aniqlanganidan keyin o'zgartirib bo'lmaydi. Quyidagi kod _ishlamaydi_:

```python
point = (10, 20)
point[0] = 15
```

<sample-output>

TypeError: 'tuple' object does not support item assignment

</sample-output>

<programming-exercise name='Tuple yaratish' tmcname='part05-23_create_tuple'>

Iltimos, `create_tuple(x: int, y: int, z: int)` nomli function (funksiya) yozing. U argument sifatida uchta butun son oladi va quyidagi mezonlarga asoslanib tuple yaratib, uni qaytaradi:

1. Tuple-ning birinchi elementi argument-lar ichidagi eng kichigi
2. Tuple-ning ikkinchi elementi argument-lar ichidagi eng kattasi
3. Tuple-ning uchinchi elementi argument-larning yig'indisi

Foydalanishga misol:

```python

if __name__ == "__main__":
    print(create_tuple(5, 3, -1))

```

<sample-output>

(-1, 5, 7)

</sample-output>


</programming-exercise>

<programming-exercise name='Eng keksa inson' tmcname='part05-24_oldest_person'>

Iltimos, argument sifatida tuple-lar list-ini oladigan `oldest_person(people: list)` nomli function yozing. Har bir tuple-da birinchi element insonning ismi, ikkinchi element esa tug'ilgan yili. Function ro'yxatdagi eng keksa insonni topib, uning ismini qaytarishi kerak.

Function ishlashiga misol:

```python
p1 = ("Adam", 1977)
p2 = ("Ellen", 1985)
p3 = ("Mary", 1953)
p4 = ("Ernest", 1997)
people = [p1, p2, p3, p4]

print(oldest_person(people))
```

<sample-output>

Mary

</sample-output>

</programming-exercise>

<programming-exercise name='Keksaroq insonlar' tmcname='part05-25_older_people'>

Ushbu mashqda biz oldingi mashqda tasvirlangan tuple-lar bilan ishlaymiz.

Iltimos, `older_people(people: list, year: int)` nomli function yozing. U ro'yxatdagi argument sifatida berilgan yildan _oldin_ tug'ilgan barcha insonlarni tanlab oladi. Function bu insonlarning ismlarini yangi list-da qaytarishi kerak.

Foydalanishga misol:

```python
p1 = ("Adam", 1977)
p2 = ("Ellen", 1985)
p3 = ("Mary", 1953)
p4 = ("Ernest", 1997)
people = [p1, p2, p3, p4]

older = older_people(people, 1979)
print(older)
```

<sample-output>

[ 'Adam', 'Mary' ]

</sample-output>

</programming-exercise>

## Tuple nima uchun kerak?

Tuple-lar qandaydir tarzda o'zaro bog'liq bo'lgan, qat'iy belgilangan qiymatlar to'plami mavjud bo'lganda juda mos keladi. Masalan, nuqtaning x va y koordinatalari bilan ishlash kerak bo'lganda tuple tabiiy tanlovdir, chunki koordinatalar doim ikkita qiymatdan iborat bo'ladi:

```python
point = (10, 20)
```

Texnik jihatdan, ularni saqlash uchun list-dan foydalanish ham mumkin, albatta:

```python
point = [10, 20]
```

List ma'lum tartibdagi ketma-ket elementlar to'plamidir. List-ning o'lchami ham o'zgarishi mumkin. Nuqtaning koordinatalarini saqlayotganimizda, biz aynan x va y koordinatalarini saqlamoqchimiz, shu qiymatlarni o'z ichiga olgan ixtiyoriy list-ni emas.

Tuple-lar list-lardan farqli o'laroq o'zgarmas bo'lgani uchun, ulardan dictionary (lug'at)-da kalit sifatida foydalanish mumkin. Quyidagi kod dictionary yaratadi, uning kalitlari koordinata nuqtalaridir:

```python
points = {}
points[(3, 5)] = "monkey"
points[(5, 0)] = "banana"
points[(1, 2)] = "harpsichord"
print(points[(3, 5)])
```

<sample-output>
monkey
</sample-output>

List-lar yordamida xuddi shunday dictionary aniqlashga urinish _ishlamaydi_:

```python
points = {}
points[[3, 5]] = "monkey"
points[[5, 0]] = "banana"
points[[1, 2]] = "harpsichord"
print(points[[3, 5]])
```

<sample-output>

TypeError: unhashable type: 'list'

</sample-output>

## Qavssiz tuple-lar

Tuple-larni aniqlashda qavslar qat'iy shart emas. Quyidagi ikkita variable (o'zgaruvchi)-ga qiymat berish natijasi jihatidan bir xil:

```python
numbers = (1, 2, 3)
```

```python
numbers = 1, 2, 3
```

Bu tuple-lar yordamida bir nechta qiymatni osongina qaytarish mumkinligini anglatadi. Quyidagi misolga qaraylik:

```python
def minmax(my_list):
  return min(my_list), max(my_list)

my_list = [33, 5, 21, 7, 88, 312, 5]

min_value, max_value = minmax(my_list)
print(f"The smallest item is {min_value} and the greatest item is {max_value}")
```

<sample-output>

The smallest item is 5 and the greatest item is 312

</sample-output>

Bu function tuple ichida ikkita qiymat qaytaradi. Qaytarilgan qiymat bir vaqtning o'zida ikkita variable-ga beriladi:

```python
min_value, max_value = minmax(my_list)
```

Qavslardan foydalanish yozuvni aniqroq qilishi mumkin. Qiymat berish operatorining chap tomonida ham tuple bor, u ikkita variable nomini o'z ichiga oladi. Function qaytargan tuple ichidagi qiymatlar shu ikki variable-ga beriladi.

```python
(min_value, max_value) = minmax(my_list)
```

Oldingi bo'limdagi dictionary-ning `items` metod (method)-ini eslab qolgan bo'lishingiz mumkin. Biz uni dictionary-da saqlangan barcha kalit va qiymatlarga murojaat qilish uchun ishlatgan edik:

```python
my_dictionary = {}

my_dictionary["apina"] = "monkey"
my_dictionary["banaani"] = "banana"
my_dictionary["cembalo"] = "harpsichord"

for key, value in my_dictionary.items():
    print("key:", key)
    print("value:", value)
```

Bu yerda ham tuple-lar ishlamoqda. `my_dictionary.items()` metod-i har bir kalit-qiymat juftligini tuple sifatida qaytaradi, unda birinchi element kalit, ikkinchi element esa qiymat bo'ladi.

Tuple-larning yana bir keng tarqalgan qo'llanilishi ikkita variable-ning qiymatlarini almashtirishdir:

```python
number1, number2 = number2, number1
```

Yuqoridagi qiymat berish operatori `number1` va `number2` variable-larida saqlangan qiymatlarni almashtiradi. Natija yordamchi variable ishlatilgan quyidagi kod bilan erishiladigan natija bilan bir xil:

```python
helper_var = number1
number1 = number2
number2 = helper_var
```

<programming-exercise name="Talabalar ma'lumotlar bazasi" tmcname='part05-26_student_database'>

Ushbu mashqlar seriyasida siz oddiy talabalar ma'lumotlar bazasini yaratasiz. Boshlashdan oldin, ko'rsatmalarni o'qib chiqish va dasturingiz saqlaydigan ma'lumotlarni tartibga solish uchun qanday ma'lumotlar tuzilmalari kerakligini o'ylab ko'rish uchun biroz vaqt ajrating.

#### talabalarni qo'shish

Avval ma'lumotlar bazasiga yangi talaba qo'shadigan `add_student` nomli function yozing. Shuningdek, bitta talabaning ma'lumotlarini chiqaradigan `print_student` function-ining dastlabki versiyasini ham yozing.

Bu function-lar quyidagicha ishlatiladi:

```python
students = {}
add_student(students, "Peter")
add_student(students, "Eliza")
print_student(students, "Peter")
print_student(students, "Eliza")
print_student(students, "Jack")
```

Dasturingiz endi quyidagini chiqarishi kerak

<sample-output>

<pre>
Peter:
 no completed courses
Eliza:
 no completed courses
Jack: no such person in the database
</pre>

</sample-output>

#### tugallangan kurslarni qo'shish

Iltimos, ma'lumotlar bazasidagi ma'lum bir talabaning ma'lumotlariga tugallangan kursni qo'shadigan `add_course` nomli function yozing. Kurs ma'lumoti kurs nomi va bahodan iborat tuple-dir:

```python
students = {}
add_student(students, "Peter")
add_course(students, "Peter", ("Introduction to Programming", 3))
add_course(students, "Peter", ("Advanced Course in Programming", 2))
print_student(students, "Peter")
```

Ba'zi kurslar qo'shilgandan keyin chiqariladigan ma'lumot o'zgaradi:

<sample-output>

<pre>
Peter:
 2 completed courses:
  Introduction to Programming 3
  Advanced Course in Programming 2
 average grade 2.5
</pre>

</sample-output>

#### kurslarni qayta topshirish

Kurs ma'lumotlarini qo'shishda bahosi 0 bo'lgan kurslar e'tiborga olinmasligi kerak. Bundan tashqari, agar kurs ma'lumotlar bazasida o'sha talabaning ma'lumotlarida allaqachon mavjud bo'lsa, kurs qayta topshirilganda ma'lumotlar bazasida qayd etilgan baho hech qachon pasaytirilmasligi kerak.

```python
students = {}
add_student(students, "Peter")
add_course(students, "Peter", ("Introduction to Programming", 3))
add_course(students, "Peter", ("Advanced Course in Programming", 2))
add_course(students, "Peter", ("Data Structures and Algorithms", 0))
add_course(students, "Peter", ("Introduction to Programming", 2))
print_student(students, "Peter")
```

<sample-output>

<pre>
Peter:
 2 completed courses:
  Introduction to Programming 3
  Advanced Course in Programming 2
 average grade 2.5
</pre>

</sample-output>

#### ma'lumotlar bazasining xulosasi

Iltimos, ma'lumotlar bazasida saqlangan barcha ma'lumotlar asosida xulosa chiqaradigan `summary` nomli function yozing.

```python
students = {}
add_student(students, "Peter")
add_student(students, "Eliza")
add_course(students, "Peter", ("Data Structures and Algorithms", 1))
add_course(students, "Peter", ("Introduction to Programming", 1))
add_course(students, "Peter", ("Advanced Course in Programming", 1))
add_course(students, "Eliza", ("Introduction to Programming", 5))
add_course(students, "Eliza", ("Introduction to Computer Science", 4))
summary(students)
```

Bu quyidagini chiqarishi kerak

<sample-output>

<pre>
students 2
most courses completed 3 Peter
best average grade 4.5 Eliza
</pre>

</sample-output>

</programming-exercise>

<programming-exercise name="Harflar kvadrati" tmcname="part05-27_letter_square">

Ushbu qismdagi bu yakuniy mashq nisbatan murakkab masala yechish topshirig'idir. Uni ko'plab turli usullar bilan yechish mumkin. Materialning joriy bo'limi tuple-lar haqida bo'lsa-da, tuple-lar uni yechishning eng yaxshi usuli bo'lishi shart emas.

Iltimos, quyidagi misollarda ko'rsatilganidek harflar kvadratini chiqaradigan dastur yozing. Qatlamlar soni ko'pi bilan 26 ta bo'ladi deb hisoblashingiz mumkin.

<sample-output>

Layers: **3**
<pre>
CCCCC
CBBBC
CBABC
CBBBC
CCCCC
</pre>

</sample-output>

<sample-output>

Layers: **4**
<pre>
DDDDDDD
DCCCCCD
DCBBBCD
DCBABCD
DCBBBCD
DCCCCCD
DDDDDDD
</pre>

</sample-output>

**Eslatma:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.

</programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="69694e01-4c47-5b9d-8a00-b0d96a477dc7"></quiz>
-->


Iltimos, ushbu haftaning materiallari bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="751a95a2-e308-58a0-8283-74fbef6259ed"></quiz>
