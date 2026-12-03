---
path: '/part-9/6-more-examples-with-classes'
title: "Class-lar bilan yana misollar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Class (sinf) va object (obyekt)-larning yana bir nechta misollari bilan tanish bo'lasiz
- Method (metod)-laringizda parameter (parametr)-lar uchun default value (standart qiymat)-lardan foydalana olasiz

</text-box>

Quyidagi misol ikkita class-dan iborat. `Point` class-i ikki o'lchovli fazodagi nuqtaning modeli. `Line` class-i ikki nuqta orasidagi kesmaning modeli. Quyidagi kod izohlangan, class-lar qanday ishlashini tushunish uchun izohlarni o'qing.

```python
import math

class Point:
    """ The class represents a point in two-dimensional space """

    def __init__(self, x: float, y: float):
        # These attributes are public because any value is acceptable for x and y
        self.x = x
        self.y = y

    # This class method returns a new Point at origo (0, 0)
    # It is possible to return a new instance of the class from within the class
    @classmethod
    def origo(cls):
        return Point(0, 0)

    # This class method creates a new Point based on an existing Point
    # The original Point can be mirrored on either or both of the x and y axes
    # For example, the Point (1, 3) mirrored on the x-axis is (1, -3)
    @classmethod
    def mirrored(cls, point: "Point", mirror_x: bool, mirror_y: bool):
        x = point.x
        y = point.y
        if mirror_x:
            y = -y
        if mirror_y:
            x = -x

        return Point(x, y)

    def __str__(self):
        return f"({self.x}, {self.y})"


class Line:
    """ The class represents a line segment in two-dimensional space """

    def __init__(self, beginning: Point, end: Point):
        # These attributes are public because any two Points are acceptable
        self.beginning = beginning
        self.end = end

    # This method uses the Pythagorean theorem to calculate the length of the line segment
    def length(self):
        sum_of_squares = (self.end.x - self.beginning.x) ** 2 + (self.end.y - self.beginning.y) ** 2
        return math.sqrt(sum_of_squares)

    # This method returns the Point in the middle of the line segment
    def centre_point(self):
        centre_x = (self.beginning.x + self.end.x) / 2
        centre_y = (self.beginning.y + self.end.y) / 2
        return Point(centre_x, centre_y)

    def __str__(self):
        return f"{self.beginning} ... {self.end}"
```

```python
point = Point(1,3)
print(point)

origo = Point.origo()
print(origo)

point2 = Point.mirrored(point, True, True)
print(point2)

line = Line(point, point2)
print(line.length())
print(line.centre_point())
print(line)
```

<sample-output>

(1, 3)
(0, 0)
(-1, -3)
6.324555320336759
(0.0, 0.0)
(1, 3) ... (-1, -3)

</sample-output>

## Parameter-larning default qiymatlari

Python dasturlashda odatda istalgan parameter uchun default value belgilash mumkin. Default value-lardan ham function (funksiya)-larda, ham method-larda foydalanish mumkin.

Agar parameter-da default value bo'lsa, function chaqirilganda argument (argument) sifatida qiymat kiritish shart emas. Agar argument berilsa, default value e'tiborga olinmaydi. Aks holda default value ishlatiladi.

Default value-lar ko'pincha constructor (konstruktor)-larda ishlatiladi. Agar object yaratilganda barcha ma'lumotlar mavjud bo'lmasligi kutilsa, bu muammoni hal qilishni mijozga (client) yuklashdan ko'ra, constructor method ta'rifiga default value kiritgan ma'qul. Bu class-dan foydalanishni mijoz nuqtai nazaridan osonlashtiradi, shuningdek object yaxlitligini ham ta'minlaydi. Masalan, belgilangan default value bilan "bo'sh" qiymat doimo bir xil bo'lishiga ishonch hosil qilamiz, agar mijoz alohida boshqa narsa bermoqchi bo'lmasa. Agar default value belgilanmasa, "bo'sh" qiymatni berish mijozning zimmasiga tushadi. Bu, masalan, bo'sh string (satr) `""`, maxsus bo'sh object `None` yoki `"not set"` satri bo'lishi mumkin.

Keling, talabani ifodalovchi yana bir class-ni ko'rib chiqamiz. Yangi Student object-i yaratilganda mijoz ism va talaba raqamini berishi shart. Talaba raqami private bo'lib, keyinchalik o'zgartirilmasligi kerak. Bundan tashqari, Student object-ida o'quv kreditlari va izohlar uchun attribute (atribut)-lar bor, ularning default value-lari constructor-da belgilangan. Yangi qiymatlarni constructor-ga argument sifatida berish mumkin, lekin ularni tushirib qoldirish ham mumkin, shunda o'rniga default value-lar ishlatiladi. Har bir method nima qilishini yaxshiroq tushunish uchun koddagi izohlarga qarang.

```python
class Student:
    """ This class models a student """

    def __init__(self, name: str, student_number: str, credits: int = 0, notes: str = ""):
        # calling the setter method for the name attribute
        self.name = name

        if len(student_number) < 5:
            raise ValueError("A student number should have at least five characters")

        self.__student_number = student_number

        # calling the setter method for the credits attribute
        self.credits = credits

        self.__notes = notes

    @property
    def name(self):
        return self.__name

    @name.setter
    def name(self, name):
        if name != "":
            self.__name = name
        else:
            raise ValueError("The name cannot be an empty string")

    @property
    def student_number(self):
        return self.__student_number

    @property
    def credits(self):
        return self.__credits

    @credits.setter
    def credits(self, op):
        if op >= 0:
            self.__credits = op
        else:
            raise ValueError("The number of study credits cannot be below zero")

    @property
    def notes(self):
        return self.__notes

    @notes.setter
    def notes(self, notes):
        self.__notes = notes

    def summary(self):
        print(f"Student {self.__name} ({self.student_number}):")
        print(f"- credits: {self.__credits}")
        print(f"- notes: {self.notes}")
```

```python
# Passing only the name and the student number as arguments to the constructor
student1 = Student("Sally Student", "12345")
student1.summary()

# Passing the name, the student number and the number of study credits
student2 = Student("Sassy Student", "54321", 25)
student2.summary()

# Passing values for all the parameters
student3 = Student("Saul Student", "99999", 140, "extra time in exam")
student3.summary()

# Passing a value for notes, but not for study credits
# NB: the parameter must be named now that the arguments are not in order
student4 = Student("Sandy Student", "98765", notes="absent in academic year 20-21")
student4.summary()
```

<sample-output>

Student Sally Student (12345):
- credits: 0
- notes:
Student Sassy Student (54321):
- credits: 25
- notes:
Student Saul Student (99999):
- credits: 140
- notes: extra time in exam
Student Sandy Student (98765):
- credits: 0
- notes: absent in academic year 20-21

</sample-output>

Eslatma: `student_number` attribute-i uchun setter method yo'q, chunki talaba raqami o'zgarmasligi kerak.

Parameter-lar uchun default value-lardan foydalanishda bitta ancha jiddiy muammo bor. Talabaning yana bir turini modellashtiruvchi quyidagi misol bunga ko'proq oydinlik kiritadi:

```python
class Student:
    def __init__(self, name, completed_courses=[]):
        self.name = name
        self.completed_courses = completed_courses

    def add_course(self, course):
        self.completed_courses.append(course)
```

```python
student1 = Student("Sally Student")
student2 = Student("Sassy Student")

student1.add_course("ItP")
student1.add_course("ACiP")

print(student1.completed_courses)
print(student2.completed_courses)
```

<sample-output>

['ItP', 'ACiP']
['ItP', 'ACiP']

</sample-output>

Sally ro'yxatiga tugallangan kurslarni qo'shish bu kurslarni Sassy ro'yxatiga ham qo'shadi. Aslida bu ikkalasi aynan bir xil list (ro'yxat), chunki Python default value-da saqlangan reference (havola)ni qayta ishlatadi. Yuqoridagi misolda ikkita yangi Student object-ini yaratish quyidagiga teng:

```python
courses = []
student1 = Student("Sally Student", courses)
student2 = Student("Sassy Student", courses)
```

Parameter-larning default value-lari hech qachon list kabi murakkabroq, mutable data structure (o'zgaruvchan ma'lumotlar tuzilmasi) instance-lari bo'lmasligi kerak. Muammoni `Student` class-ining constructor-iga quyidagi o'zgartirishlarni kiritish orqali aylanib o'tish mumkin:

```python
class Student:
    def __init__(self, name, completed_courses=None):
        self.name = name
        if completed_courses is None:
            self.completed_courses = []
        else:
            self.completed_courses = completed_courses

    def add_course(self, course):
        self.completed_courses.append(course)
```

```python
student1 = Student("Sally Student")
student2 = Student("Sassy Student")

student1.add_course("ItP")
student1.add_course("ACiP")

print(student1.completed_courses)
print(student2.completed_courses)
```

<sample-output>

['ItP', 'ACiP']
[]

</sample-output>

## Yakuniy mashq

Quyidagi mashq materialning ushbu qismini yakunlasa-da, uni yechish uchun zarur texnikalarning barchasi [object-lar attribute sifatida](/part-9/2-objects-as-attributes) bo'limida allaqachon ko'rib chiqilgan. Xususan, bu mashqda `@property` decorator yoki parameter-lar uchun default value-lardan foydalanish talab etilmaydi. Bu mashq [sovg'alar qutisi](/part-9/2-objects-as-attributes#programming-exercise-a-box-of-presents) va [xonadagi eng past odam](/part-9/2-objects-as-attributes#programming-exercise-the-shortest-person-in-the-room) mashqlariga juda o'xshash.


#### Keyingi mashq haqida muhim ma'lumot
Iltimos, e'tibor bering, Python yangilanishi natijasida yuzaga kelgan muammo mavjud bo'lib, u o'rnatilgan kutubxona va bu mashqning asl fayl nomi bilan to'qnashadi. Agar muammolarga duch kelsangiz, mashq papkasini qayta yuklab olishni tavsiya qilamiz. Yangi lokal test fayllarini olganingizdan so'ng, fayl nomi sifatida "code.py" yoki "code_1.py" dan foydalanishingiz mumkin. Visual Studio Code'dan foydalanayotganda test faylidagi muammolar haqida bildirishnomalar olishingiz mumkin. Biroq bu bildirishnomalarni xavfsiz tarzda e'tiborsiz qoldirish mumkin, chunki ular testning "code.py" yoki "code_1.py" fayllaridan import qila olmasligi sababli yuzaga keladi.

<programming-exercise name="Buyum, Chamadon va Yuk bo'limi" tmcname='part09-15_item_suitcase_hold'>

Ushbu mashqlar turkumida siz `Item`, `Suitcase` va `Cargo Hold` class-larini yaratasiz, bu sizga boshqa object-larga reference-lar saqlovchi object-lar bilan ishlashni yanada mashq qilish imkonini beradi.

## Item

Iltimos, turli xil buyumlarni yaratish uchun ishlatiladigan `Item` nomli class yarating. Har bir buyumning nomi va og'irligi (kilogrammda) bor.

Class-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
book = Item("ABC Book", 2)
phone = Item("Nokia 3210", 1)

print("Name of the book:", book.name())
print("Weight of the book:", book.weight())

print("Book:", book)
print("Phone:", phone)
```

Dasturingiz quyidagini chop etishi kerak:

<sample-output>

Name of the book: ABC Book
Weight of the book: 2
Book: ABC Book (2 kg)
Phone: Nokia 3210 (1 kg)

</sample-output>

`Item` `weight` va `name` method-larini taqdim etishi kerak, ular shu attribute-larda saqlangan qiymatlarni qaytaradi.

Nom va og'irlik class ichida inkapsulyatsiya (encapsulation) qilingan bo'lishi kerak. Quyidagi kod ishlamasligi kerak:

```python
book = Item("ABC Book", 2)
book.weight = 10
```

## Suitcase

Iltimos, `Suitcase` nomli class yozing. Chamadonga buyumlarni joylash mumkin bo'lishi kerak. Chamadonning ichidagi buyumlar uchun maksimal umumiy og'irligi ham bor.

Class-ingiz quyidagi a'zolarni o'z ichiga olishi kerak:

- maksimal og'irlikni argument sifatida qabul qiluvchi constructor
- argument sifatida berilgan buyumni chamadonga qo'shuvchi `add_item` nomli method. Method qaytariladigan qiymat (return value)ga ega emas.
- "x items (y kg)" formatidagi string qaytaruvchi `__str__` method

Class har qanday `Suitcase` ichida saqlangan buyumlarning umumiy og'irligi o'sha instance (nusxa) uchun belgilangan maksimal og'irlikdan oshmasligini ta'minlashi kerak. Agar `add_item` method-i chaqirilganda maksimal og'irlik oshib ketadigan bo'lsa, yangi buyum chamadonga qo'shilmasligi kerak.

Class-ingiz quyidagicha ishlashi kerak:

```python
book = Item("ABC Book", 2)
phone = Item("Nokia 3210", 1)
brick = Item("Brick", 4)

suitcase = Suitcase(5)
print(suitcase)

suitcase.add_item(book)
print(suitcase)

suitcase.add_item(phone)
print(suitcase)

suitcase.add_item(brick)
print(suitcase)
```

Yuqoridagini bajarish quyidagini chop etishi kerak

<sample-output>

0 items (0 kg)
1 items (2 kg)
2 items (3 kg)
2 items (3 kg)

</sample-output>

## Tilingizga e'tibor bering

"1 items" xabari grammatik jihatdan unchalik to'g'ri emas. Buning o'rniga "1 item" deyilishi kerak. Iltimos, `__str__` method-ingizga kerakli o'zgartirishlarni kiriting.

Oldingi misol endi quyidagini chop etishi kerak

<sample-output>

0 items (0 kg)
1 item (2 kg)
2 items (3 kg)
2 items (3 kg)

</sample-output>

## Barcha buyumlar

Iltimos, `Suitcase` class ta'rifingizga quyidagi method-larni qo'shing:

- `print_items` chamadonda saqlangan barcha buyumlarni chop etadi
- `weight` chamadonda saqlangan barcha buyumlarning umumiy og'irligini ifodalovchi butun son (integer) qaytaradi

Class-ingiz endi quyidagi dastur bilan ishlashi kerak:

```python
book = Item("ABC Book", 2)
phone = Item("Nokia 3210", 1)
brick = Item("Brick", 4)

suitcase = Suitcase(10)
suitcase.add_item(book)
suitcase.add_item(phone)
suitcase.add_item(brick)

print("The suitcase contains the following items:")
suitcase.print_items()
combined_weight = suitcase.weight()
print(f"Combined weight: {combined_weight} kg")
```

Yuqoridagi dasturni bajarish quyidagini chop etishi kerak:

<sample-output>

The suitcase contains the following items:
ABC Book (2 kg)
Nokia 3210 (1 kg)
Brick (4 kg)
Combined weight: 7 kg

</sample-output>

Agar `Suitcase` class-ingizni ikkitadan ortiq instance variable (nusxa o'zgaruvchisi) bilan amalga oshirgan bo'lsangiz, iltimos, kerakli o'zgartirishlarni kiriting, shunda har bir instance faqat ikkita data attribute-ga ega bo'ladi: maksimal og'irlik va ichidagi buyumlar list-i.

## Eng og'ir buyum

Iltimos, `Suitcase` class-ingizga yangi method qo'shing: `heaviest_item` eng og'ir bo'lgan `Item`ni qaytarishi kerak. Agar bir xil, eng og'ir vaznga ega ikki yoki undan ortiq buyum bo'lsa, method ulardan istalgan birini qaytarishi mumkin. Method object-ga reference qaytarishi kerak. Agar chamadon bo'sh bo'lsa, method `None` qaytarishi kerak.

Class-ingiz endi quyidagi dastur bilan ishlashi kerak:

```python
book = Item("ABC Book", 2)
phone = Item("Nokia 3210", 1)
brick = Item("Brick", 4)

suitcase = Suitcase(10)
suitcase.add_item(book)
suitcase.add_item(phone)
suitcase.add_item(brick)

heaviest = suitcase.heaviest_item()
print(f"The heaviest item: {heaviest}")
```

Yuqoridagi dasturni bajarish quyidagini chop etishi kerak:

<sample-output>

The heaviest item: Brick (4 kg)

</sample-output>

## Yuk bo'limi

Iltimos, quyidagi method-larga ega `CargoHold` nomli class yozing:

- maksimal og'irlikni argument sifatida qabul qiluvchi constructor
- argument sifatida berilgan chamadonni yuk bo'limiga qo'shuvchi `add_suitcase` nomli method
- "x suitcases, space for y kg" formatidagi string qaytaruvchi `__str__` method

Class har qanday `CargoHold` ichida saqlangan buyumlarning umumiy og'irligi o'sha instance uchun belgilangan maksimal og'irlikdan oshmasligini ta'minlashi kerak. Agar `add_suitcase` method-i chaqirilganda maksimal og'irlik oshib ketadigan bo'lsa, yangi chamadon yuk bo'limiga qo'shilmasligi kerak.

Class-ingiz endi quyidagi dastur bilan ishlashi kerak:

```python
cargo_hold = CargoHold(1000)
print(cargo_hold)

book = Item("ABC Book", 2)
phone = Item("Nokia 3210", 1)
brick = Item("Brick", 4)

adas_suitcase = Suitcase(10)
adas_suitcase.add_item(book)
adas_suitcase.add_item(phone)

peters_suitcase = Suitcase(10)
peters_suitcase.add_item(brick)

cargo_hold.add_suitcase(adas_suitcase)
print(cargo_hold)

cargo_hold.add_suitcase(peters_suitcase)
print(cargo_hold)
```

<sample-output>

0 suitcases, space for 1000 kg
1 suitcase, space for 997 kg
2 suitcases, space for 993 kg

</sample-output>

## Yuk bo'limining tarkibi

Iltimos, `CargoHold` class-ingizga `print_items` nomli method qo'shing. U yuk bo'limidagi barcha chamadonlardagi barcha buyumlarni chop etishi kerak.

Class-ingiz endi quyidagi dastur bilan ishlashi kerak:

```python
book = Item("ABC Book", 2)
phone = Item("Nokia 3210", 1)
brick = Item("Brick", 4)

adas_suitcase = Suitcase(10)
adas_suitcase.add_item(book)
adas_suitcase.add_item(phone)

peters_suitcase = Suitcase(10)
peters_suitcase.add_item(brick)

cargo_hold = CargoHold(1000)
cargo_hold.add_suitcase(adas_suitcase)
cargo_hold.add_suitcase(peters_suitcase)

print("The suitcases in the cargo hold contain the following items:")
cargo_hold.print_items()
```

Yuqoridagi dasturni bajarish quyidagini chop etishi kerak:

<sample-output>

The suitcases in the cargo hold contain the following items:
ABC Book (2 kg)
Nokia 3210 (1 kg)
Brick (4 kg)

</sample-output>

</programming-exercise>

Iltimos, ushbu haftaning materiallari bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="42accf05-8328-5277-bf26-259a59852362"></quiz>

