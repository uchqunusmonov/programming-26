---
path: '/part-9/2-objects-as-attributes'
title: "Obyektlar attribute sifatida"
hidden: False
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Object (obyekt)-larni boshqa object-larda attribute (atribut) sifatida ishlatishni bilib olasiz
- `None` kalit so'zi bilan tanishasiz

</text-box>

Biz list (ro'yxat)-larni attribute sifatida ishlatuvchi class (sinf)-lar misollarini allaqachon ko'rdik. Class-larimizga attribute sifatida mutable (o'zgaruvchan) object-larni kiritishga hech narsa to'sqinlik qilmagani uchun, o'zimiz aniqlagan boshqa class-larda attribute sifatida o'z class-larimizning instance (nusxa)-laridan ham foydalanishimiz mumkin. Quyidagi misollarda biz `Course`, `Student` va `CompletedCourse` class-larini aniqlaymiz. Tugallangan kurs birinchi ikkita class-dan foydalanadi. Class ta'riflari o'z class-larimiz instance-laridan attribute sifatida foydalanish texnikasiga yaxshiroq e'tibor qaratish uchun juda qisqa va sodda qilingan.

Har bir class alohida file (fayl)-da aniqlangan deb faraz qilamiz.

Avval `course.py` nomli file-da `Course` class-ini aniqlaymiz:

```python
class Course:
    def __init__(self, name: str, code: str, credits: int):
        self.name = name
        self.code = code
        self.credits = credits
```

Keyin `student.py` nomli file-da `Student` class-ini aniqlaymiz:

```python
class Student:
    def __init__(self, name: str, student_number: str, credits: int):
        self.name = name
        self.student_number = student_number
        self.credits = credits
```

Nihoyat, `completedcourse.py` nomli file-da `CompletedCourse` class-i aniqlanadi. U qolgan ikkita class-dan foydalangani uchun, ularni ishlatishdan oldin import qilish kerak:

```python
from course import Course
from student import Student

class CompletedCourse:
    def __init__(self, student: Student, course: Course, grade: int):
        self.student = student
        self.course = course
        self.grade = grade
```

Mana, ba'zi tugallangan kurslarni list-ga qo'shuvchi main function (asosiy funksiya) misoli:

```python
from completedcourse import CompletedCourse
from course import Course
from student import Student

# Create a list of students
students = []
students.append(Student("Ollie", "1234", 10))
students.append(Student("Peter", "3210", 23))
students.append(Student("Lena", "9999", 43))
students.append(Student("Tina", "3333", 8))

# Create a course named Introduction to Programming
itp = Course("Introduction to Programming", "itp1", 5)

# Add completed courses for each student, with grade 3 for all
completed = []
for student in students:
    completed.append(CompletedCourse(student, itp, 3))

# Print out the name of the student for each completed course
for course in completed:
    print(course.student.name)
```

<sample-output>

Ollie
Peter
Lena
Tina

</sample-output>

`print(course.student.name)` qatoridagi barcha nuqtalarda aynan nima sodir bo'layotgan?

* `course` bu `CompletedCourse` class-ining instance-i
* `student` `CompletedCourse` object-ining attribute-iga ishora qiladi, u `Student` turidagi object
* `Student` object-idagi `name` attribute-i talabaning ismini saqlaydi

## Import qachon kerak bo'ladi?

Yuqoridagi misollarda `import` statement (operator) bir necha marta uchradi:

```python
from completedcourse import CompletedCourse
from course import Course
from student import Student

# rest of the main function
```

`import` statement faqat joriy file (yoki Python interpreter sessiyasi) tashqarisida biror joyda aniqlangan koddan foydalanishda kerak bo'ladi. Bunga Python standard library (standart kutubxona)-da aniqlangan biror narsadan foydalanmoqchi bo'lgan holatlar ham kiradi. Masalan, `math` module (modul)-i ba'zi matematik amallarni o'z ichiga oladi:

```python
import math

x = 10
print(f"the square root of {x} is {math.sqrt(x)}")
```

Yuqoridagi misolda biz uchala class har biri alohida file-da aniqlangan va main function yana boshqa file-dan ishga tushirilgan deb faraz qildik. Shu sababli `import` statement-lar kerak bo'lgan.

Agar barcha dastur kodi bitta file-da yozilgan bo'lsa, bu kursdagi ko'pgina mashqlar sizga shunday qilishni maslahat berganidek, o'zingiz aniqlagan class-lardan foydalanish uchun `import` statement-lar **kerak bo'lmaydi**.

Agar siz taxminan quyidagicha narsa yozayotganingizni sezsangiz 

```python
from person import Person

# more code goes here
```

demak, nimadir noto'g'ri qilgansiz. Agar eslatma kerak bo'lsa, `import` statement ushbu kurs materialining [7-qismida](/part-7/1-modules) birinchi marta kiritilgan.

<programming-exercise name='Uy hayvonlari' tmcname='part09-06_pets'>

Mashq shablonida ikkita class konturi bor: `Person` va `Pet`. Har bir shaxsning bitta uy hayvoni bor. Iltimos, `Person` class-idagi `__str__` method (metod)-ini quyidagi misolda ko'rsatilganidek, shaxsning uy hayvoni haqidagi ma'lumotni ham chop etadigan qilib o'zgartiring.

Method qaytaradigan string (satr) _quyida ko'rsatilgan formatga aniq rioya qilishi kerak_.

```python
hulda = Pet("Hulda", "mixed-breed dog")
levi = Person("Levi", hulda)

print(levi)
```

<sample-output>

Levi, whose pal is Hulda, a mixed-breed dog

</sample-output>

**Eslatma:** barcha class ta'riflari bitta matn file-ida. Hech narsani `import` qilishingiz shart emas.

</programming-exercise>

## Object-ning list-i object-ning attribute-i sifatida

Yuqoridagi misollarda biz boshqa class-larning yagona instance-laridan attribute sifatida foydalandik: Person-ning attribute-i sifatida bitta Pet bor, CompletedCourse-ning attribute-lari sifatida esa bitta Student va bitta Course bor.

Object oriented programming (obyektga yo'naltirilgan dasturlash)da ko'pincha attribute sifatida object-lar _to'plami_ (collection) kerak bo'ladi. Masalan, sport jamoasi va uning o'yinchilari o'rtasidagi munosabat shu andozaga amal qiladi:

```python
class Player:
    def __init__(self, name: str, goals: int):
        self.name = name
        self.goals = goals

    def __str__(self):
        return f"{self.name} ({self.goals} goals)"

class Team:
    def __init__(self, name: str):
        self.name = name
        self.players = []

    def add_player(self, player: Player):
        self.players.append(player)

    def summary(self):
        goals = []
        for player in self.players:
            goals.append(player.goals)
        print("Team:", self.name)
        print("Players:", len(self.players))
        print("Goals scored by each player:", goals)
```

Class-imizning ishlashiga misol:

```python
ca = Team("Campus Allstars")
ca.add_player(Player("Eric", 10))
ca.add_player(Player("Emily", 22))
ca.add_player(Player("Andy", 1))
ca.summary()
```

<sample-output>

Team: Campus Allstars
Players: 3
Goals scored by each player: [10, 22, 1]

</sample-output>

<programming-exercise name="Sovg'alar qutisi" tmcname='part09-07_box_of_presents'>

Ushbu mashqda siz sovg'alarni o'rashni mashq qilasiz. Siz ikkita class yozasiz: `Present` va `Box`. Sovg'aning nomi va og'irligi bor, quti esa sovg'alarni o'z ichiga oladi.

## Present class-i

Iltimos, turli xil sovg'alarni ifodalash uchun ishlatiladigan `Present` class-ini aniqlang. Class ta'rifi sovg'aning nomi va og'irligi (kg hisobida) uchun attribute-larni o'z ichiga olishi kerak. Class instance-lari quyidagicha ishlashi kerak:

```python
book = Present("ABC Book", 2)

print("The name of the present:", book.name)
print("The weight of the present:", book.weight)
print("Present:", book)
```

Bu quyidagini chop etishi kerak

<sample-output>

The name of the present: ABC Book
The weight of the present: 2
Present: ABC Book (2 kg)

</sample-output>

## Box class-i

Iltimos, `Box` class-ini aniqlang. Qutiga sovg'alar qo'shish mumkin bo'lishi va quti ichidagi sovg'alarning umumiy og'irligini hisoblab borishi kerak. Class ta'rifi quyidagi method-larni o'z ichiga olishi kerak:

- `add_present(self, present: Present)` argument sifatida berilgan sovg'ani qutiga qo'shadi. Method qaytariladigan qiymatga ega emas.
- `total_weight(self)` qutidagi sovg'alarning umumiy og'irligini qaytaradi.

Class-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
book = Present("ABC Book", 2)

box = Box()
box.add_present(book)
print(box.total_weight())

cd = Present("Pink Floyd: Dark Side of the Moon", 1)
box.add_present(cd)
print(box.total_weight())
```

<sample-output>

2
3

</sample-output>

</programming-exercise>

## None: hech narsaga havola

Python dasturlashda barcha initsializatsiya qilingan variable (o'zgaruvchi)-lar biror object-ga ishora qiladi. Biroq, xatolarga olib kelmasdan mavjud bo'lmagan narsaga murojaat qilish kerak bo'ladigan holatlar muqarrar. `None` kalit so'zi aynan shunday "bo'sh" object-ni ifodalaydi.

Yuqoridagi Team va Player misolini davom ettirib, jamoadagi o'yinchilarni ismi bo'yicha qidirish method-ini qo'shmoqchimiz deylik. Agar bunday o'yinchi topilmasa, `None` qaytarish mantiqan to'g'ri bo'lishi mumkin:

```python
class Player:
    def __init__(self, name: str, goals: int):
        self.name = name
        self.goals = goals

    def __str__(self):
        return f"{self.name} ({self.goals} goals)"

class Team:
    def __init__(self, name: str):
        self.name = name
        self.players = []

    def add_player(self, player: Player):
        self.players.append(player)

    def find_player(self, name: str):
        for player in self.players:
            if player.name == name:
                return player
        return None
```

Keling, function-ni sinab ko'ramiz:

```python
ca = Team("Campus Allstars")
ca.add_player(Player("Eric", 10))
ca.add_player(Player("Amily", 22))
ca.add_player(Player("Andy", 1))

player1 = ca.find_player("Andy")
print(player1)
player2 = ca.find_player("Charlie")
print(player2)
```

<sample-output>

Andy (1 goals)
None

</sample-output>

Biroq `None` bilan ehtiyot bo'ling. U ba'zan hal qilganidan ko'ra ko'proq muammo keltirib chiqarishi mumkin. `None` ga baho beriladigan reference (havola) orqali method yoki attribute-ga murojaat qilishga urinish keng tarqalgan dasturlash xatosidir:

```python
ca = Team("Campus Allstars")
ca.add_player(Player("Eric", 10))

player = ca.find_player("Charlie")
print(f"Goals by Charlie: {player.goals}")
```

Yuqoridagini bajarish xatoga olib keladi:

<sample-output>

Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
AttributeError: 'NoneType' object has no attribute 'goals'

</sample-output>

Return value (qaytariladigan qiymat)ning attribute yoki method-lariga murojaat qilishdan oldin `None`ni tekshirish yaxshi g'oya:

```python
ca = Team("Campus Allstars")
ca.add_player(Player("Eric", 10))

player = ca.find_player("Charlie")
if player is not None:
    print(f"Goals by Charlie: {player.goals}")
else:
    print(f"Charlie doesn't play in Campus Allstars :(")
```

<sample-output>

Charlie doesn't play in Campus Allstars :(

</sample-output>

<programming-exercise name="Xonadagi eng past odam" tmcname='part09-08_shortest_in_room'>

Mashq shablonida `Person` class-i bor. Shaxsning ismi va bo'yi bor. Ushbu mashqda siz `Room` class-ini amalga oshirasiz. Xonaga istalgan sondagi odamlarni qo'shishingiz mumkin, shuningdek xonadagi eng past odamni qidirib topishingiz va olib tashlashingiz mumkin.

## Room

Iltimos, `Room` class-ini aniqlang. Unda attribute sifatida odamlar list-i bo'lishi va quyidagi method-lar mavjud bo'lishi kerak:

- `add(person: Person)` argument sifatida berilgan odamni xonaga qo'shadi.
- `is_empty()` xona bo'sh yoki bo'sh emasligiga qarab `True` yoki `False` qaytaradi.
- `print_contents()` xonadagi odamlar list-ining mazmunini chop etadi.

Iltimos, quyidagi foydalanish misolini ko'rib chiqing:

```python
room = Room()
print("Is the room empty?", room.is_empty())
room.add(Person("Lea", 183))
room.add(Person("Kenya", 172))
room.add(Person("Ally", 166))
room.add(Person("Nina", 162))
room.add(Person("Dorothy", 155))
print("Is the room empty?", room.is_empty())
room.print_contents()
```

<sample-output>

Is the room empty? True
Is the room empty? False
There are 5 persons in the room, and their combined height is 838 cm
Lea (183 cm)
Kenya (172 cm)
Ally (166 cm)
Nina (162 cm)
Dorothy (155 cm)

</sample-output>

## Eng past odam

Iltimos, `Room` class ta'rifi ichida `shortest()` method-ini aniqlang. Method o'zi chaqirilgan xonadagi eng past odamni qaytarishi kerak. Agar xona bo'sh bo'lsa, method `None` qaytarishi kerak. Method odamni xonadan _olib tashlamasligi_ kerak.

```python
room = Room()

print("Is the room empty?", room.is_empty())
print("Shortest:", room.shortest())

room.add(Person("Lea", 183))
room.add(Person("Kenya", 172))
room.add(Person("Nina", 162))
room.add(Person("Ally", 166))

print()

print("Is the room empty?", room.is_empty())
print("Shortest:", room.shortest())

print()

room.print_contents()
```

<sample-output>

Is the room empty? True
Shortest: None

Is the room empty? False
Shortest: Nina

There are 4 persons in the room, and their combined height is 683 cm
Lea (183 cm)
Kenya (172 cm)
Nina (162 cm)
Ally (166 cm)

</sample-output>

## Odamni xonadan olib tashlash

Iltimos, `Room` class ta'rifi ichida `remove_shortest()` method-ini aniqlang. Method xonadagi eng past `Person` object-ini olib tashlashi va object-ga reference-ni qaytarishi kerak. Agar xona bo'sh bo'lsa, method `None` qaytarishi kerak.

```python
room = Room()

room.add(Person("Lea", 183))
room.add(Person("Kenya", 172))
room.add(Person("Nina", 162))
room.add(Person("Ally", 166))
room.print_contents()

print()

removed = room.remove_shortest()
print(f"Removed from room: {removed.name}")

print()

room.print_contents()
```

<sample-output>

There are 4 persons in the room, and their combined height is 683 cm
Lea (183 cm)
Kenya (172 cm)
Nina (162 cm)
Ally (166 cm)

Removed from room: Nina

There are 3 persons in the room, and their combined height is 521 cm
Lea (183 cm)
Kenya (172 cm)
Ally (166 cm)

</sample-output>

**Maslahat**: list-dan elementlarni olib tashlash bo'yicha ko'rsatmalarni [4-qismda](/part-4/3-lists#removing-items-from-a-list) topasiz.

**Maslahat 2**: method ichidan har doim xuddi shu class-ning boshqa method-ini chaqirish mumkin. Quyidagi to'liq ishlashi kerak:

```python
class Room:
    # ...
    def shortest(self):
        # your code goes here

    def remove_shortest(self):
        shortest_person = self.shortest()
        # ...
```

</programming-exercise>

