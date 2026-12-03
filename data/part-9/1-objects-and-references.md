---
path: '/part-9/1-objects-and-references'
title: "Obyektlar va havolalar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Object (obyekt)-larni qayta ishlash uchun turli data structure (ma'lumotlar tuzilmasi)-lardan foydalana olasiz
- Object-larni argument (argument) sifatida qanday uzatish mumkinligini bilib olasiz

</text-box>

Python'dagi har bir qiymat object hisoblanadi. O'zingiz aniqlagan class (sinf) asosida yaratgan har qanday object xuddi "oddiy" Python object-i kabi ishlaydi. Masalan, object-larni list (ro'yxat)da saqlash mumkin:

```python
from datetime import date

class CompletedCourse:

    def __init__(self, course_name: str, credits: int, completion_date: date):
        self.name = course_name
        self.credits = credits
        self.completion_date = completion_date


if __name__ == "__main__":
    # Here we create some completed courses and add these to a list 
    completed = []

    maths1 = CompletedCourse("Mathematics 1", 5, date(2020, 3, 11))
    prog1 = CompletedCourse("Programming 1", 6, date(2019, 12, 17))

    completed.append(maths1)
    completed.append(prog1)

    # Let's add a couple more straight to the list
    completed.append(CompletedCourse("Physics 2", 4, date(2019, 11, 10)))
    completed.append(CompletedCourse("Programming 2", 5, date(2020, 5, 19)))

    # Go through all the completed courses, print out their names 
    # and sum up the credits received
    credits = 0
    for course in completed:
        print(course.name)
        credits += course.credits

    print("Total credits received:", credits)
```

<sample-output>

Mathematics 1
Programming 1
Physics 2
Programming 2
Total credits received: 20

</sample-output>

<programming-exercise name='Eng tez avtomobil' tmcname='part09-01_fastest_car'>

Mashq shablonida avtomobilning xususiyatlarini ikkita attribute (atribut) orqali ifodalovchi `Car` nomli class bor: `make (str)` va `top_speed (int)`.

Iltimos, argument sifatida `Car` object-lari list-ini qabul qiluvchi `fastest_car(cars: list)` nomli function (funksiya) yozing.

Function eng tez avtomobilning markasini qaytarishi kerak. Eng yuqori tezlikka ega avtomobil doimo bitta bo'ladi deb hisoblashingiz mumkin. Argument sifatida berilgan list-ni o'zgartirmang va `Car` class ta'rifiga hech qanday o'zgartirish kiritmang.

Function-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
if __name__ == "__main__":
    car1 = Car("Saab", 195)
    car2 = Car("Lada", 110)
    car3 = Car("Ferrari", 280)
    car4 = Car("Trabant", 85)

    cars = [car1, car2, car3, car4]
    print(fastest_car(cars))
```

<sample-output>

Ferrari

</sample-output>

</programming-exercise>

<programming-exercise name="O'tgan topshiriqlar" tmcname='part09-02_passing_submissions'>

Mashq shablonida `ExamSubmission` nomli class bor, u nomidan ko'rinib turibdiki, imtihon topshiruvchining imtihondagi ishini modellashtiradi. Class-da ikkita attribute aniqlangan: `examinee (str)` va `points (int)`.

Iltimos, argument sifatida imtihon ishlari list-ini va eng past o'tish balini ifodalovchi butun son (integer)ni qabul qiluvchi `passed(submissions: list, lowest_passing: int)` nomli function yozing.

Function yangi list yaratib qaytarishi kerak, unda asl list-dagi faqat o'tgan ishlar bo'lishi lozim. Iltimos, argument sifatida berilgan list-ni o'zgartirmang va `ExamSubmission` class ta'rifiga hech qanday o'zgartirish kiritmang.

Function-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
if __name__ == "__main__":
    s1 = ExamSubmission("Peter", 12)
    s2 = ExamSubmission("Pippa", 19)
    s3 = ExamSubmission("Paul", 15)
    s4 = ExamSubmission("Phoebe", 9)
    s5 = ExamSubmission("Persephone", 17)

    passes = passed([s1, s2, s3, s4, s5], 15)
    for passing in passes:
        print(passing)
```

<sample-output>

ExamSubmission (examinee: Pippa, points: 19)
ExamSubmission (examinee: Paul, points: 15)
ExamSubmission (examinee: Persephone, points: 17)

</sample-output>

</programming-exercise>

Eslayotgan bo'lsangiz, list-lar o'zlarida hech qanday object saqlamaydi. Ular _object-larga reference (havola)-lar_ni saqlaydi. Aynan bir xil object bitta list-da bir necha marta uchrashi mumkin va unga list ichida ham, tashqarisida ham bir necha marta murojaat qilish mumkin. Keling, misolni ko'rib chiqamiz:

```python
class Product:
    def __init__(self, name: str, unit: str):
        self.name = name
        self.unit = unit


if __name__ == "__main__":
    shopping_list = []
    milk = Product("Milk", "litre")

    shopping_list.append(milk)
    shopping_list.append(milk)
    shopping_list.append(Product("Cucumber", "piece"))
```

<img src="9_1_1.png">

Agar bir xil object-ga bir nechta reference bo'lsa, qaysi reference ishlatilishi farq qilmaydi:

```python
class Dog:
    def __init__(self, name):
        self.name = name

    def __str__(self):
        return self.name

dogs = []
fluffy = Dog("Fluffy")
dogs.append(fluffy)
dogs.append(fluffy)
dogs.append(Dog("Fluffy"))

print("Dogs initially:")
for dog in dogs:
    print(dog)

print("The dog at index 0 is renamed:")
dogs[0].name = "Pooch"
for dog in dogs:
    print(dog)

print("The dog at index 2 is renamed:")
dogs[2].name = "Fifi"
for dog in dogs:
    print(dog)
```

<sample-output>

Dogs initially:
Fluffy
Fluffy
Fluffy
The dog at index 0 is renamed:
Pooch
Pooch
Fluffy
The dog at index 2 is renamed:
Pooch
Pooch
Fifi

</sample-output>

List-dagi 0 va 1 indeks (index)-lardagi reference-lar bir xil object-ga ishora qiladi. Object-ga murojaat qilish uchun reference-lardan istalgan birini ishlatish mumkin. 2-indeksdagi reference esa ko'rinishdan bir xil mazmunga ega bo'lsa-da, boshqa object-ga ishora qiladi. Ushbu oxirgi object mazmunini o'zgartirish boshqasiga ta'sir qilmaydi.

`is` operator (operator) ikkita reference aynan bir xil object-ga ishora qilishini tekshirish uchun ishlatiladi, `==` operator esa object-larning mazmuni bir xilligini bildiradi. Quyidagi misol farqni oydinlashtirishiga umid qilamiz:

```python
list1 = [1, 2, 3]
list2 = [1, 2, 3]
list3 = list1

print(list1 is list2)
print(list1 is list3)
print(list2 is list3)

print()

print(list1 == list2)
print(list1 == list3)
print(list2 == list3)
```

<sample-output>

False
True
False

True
True
True

</sample-output>

Har qanday Python object-ini dictionary (lug'at)da yoki boshqa istalgan data structure-da ham saqlash mumkin. Bu o'zingiz aniqlagan class asosida yaratilgan object-larga ham tegishli.

```python
class Student:
    def __init__(self, name: str, cr: int):
        self.name = name
        self.cr = cr

if __name__ == "__main__":
    # The key in this dictionary is the student number, 
    # and the value is an object of type Student
    students = {}
    students["12345"] = Student("Saul Student", 10)
    students["54321"] = Student("Sally Student", 67)
```

[Vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#mode=edit) yuqoridagi misolni tushunishga yordam beradi:

<img src="9_1_2.png">


## Self yoki self emas?

Hozirgacha biz `self` parameter (parametr) nomidan foydalanishning faqat yuzasiga to'xtalib o'tdik. Keling, uni qachon ishlatish yoki ishlatmaslik kerakligini batafsilroq ko'rib chiqamiz.

Quyida bizga ba'zi so'zlarni o'z ichiga olgan lug'at object-ini yaratish imkonini beruvchi oddiy class keltirilgan:

```python
class Vocabulary:
    def __init__(self):
        self.words = []

    def add_word(self, word: str):
        if not word in self.words:
            self.words.append(word)

    def print_vocabulary(self):
        for word in sorted(self.words):
            print(word)

vocab = Vocabulary()
vocab.add_word("python")
vocab.add_word("object")
vocab.add_word("object-oriented programming")
vocab.add_word("object")
vocab.add_word("nerd")

vocab.print_vocabulary()
```

<sample-output>

nerd
object
object-oriented programming
python

</sample-output>

So'zlar list-i `self.words` nomli attribute-da saqlanadi. Bu holda `self` parameter nomi class-ning constructor (konstruktor) method (metod)-ida ham, shu variable (o'zgaruvchi)ga murojaat qiluvchi har qanday boshqa method-da ham majburiy. Agar `self` tushirib qoldirilsa, turli method-lar bir xil so'zlar list-iga murojaat qilmaydi.

Keling, class ta'rifimizga yangi method qo'shamiz. `longest_word(self)` method-i lug'atdagi eng uzun so'z(lar)dan birini qaytaradi.

Quyida bu vazifani bajarishning bir usuli keltirilgan, lekin tez orada bu unchalik yaxshi usul emasligini ko'ramiz:

```python
class Vocabulary:
    def __init__(self):
        self.words = []

    # ...

    def longest_word(self):
        # define two helper variables
        self.longest = ""
        self.length_of_longest = 0

        for word in self.words:
            if len(word) > self.length_of_longest:
                self.length_of_longest = len(word)
                self.longest = word

        return self.longest
```

Bu method `self` parameter nomi bilan e'lon qilingan ikkita yordamchi variable-dan foydalanadi. Esda tuting, variable nomlari funksional ma'noda ahamiyatga ega emas, shuning uchun bu variable-larni, masalan, `helper` va `helper2` kabi yanada chalkashroq nomlash ham mumkin edi. Kod biroz sirli ko'rina boshlaydi:

```python
class Vocabulary:
    def __init__(self):
        self.words = []

    # ...

    def longest_word(self):
        # define two helper variables
        self.helper = ""
        self.helper2 = 0

        for word in self.words:
            if len(word) > self.helper2:
                self.helper2 = len(word)
                self.helper = word

        return self.helper
```

Variable `self` parameter nomi bilan e'lon qilinganda, u object-ning attribute-iga aylanadi. Bu variable object mavjud bo'lgan vaqt davomida mavjud bo'lishini anglatadi. Xususan, variable uni e'lon qilgan method o'z bajarilishini tugatgandan keyin ham mavjud bo'lishda davom etadi. Yuqoridagi misolda bu mutlaqo keraksiz, chunki yordamchi variable-lar faqat `longest_word(self)` method-i ichida ishlatilishi mo'ljallangan. Demak, bu yerda yordamchi variable-larni `self` parameter nomi bilan e'lon qilish unchalik yaxshi g'oya emas.

Variable-larning "yaroqlilik muddati"dan keyin ham mavjud bo'lib qolishiga sabab bo'lishdan tashqari, kerak bo'lmagan joylarda yangi attribute-lar yaratish uchun `self`dan foydalanish kodingizda qiyin topiladigan bug (xatolik)-larga olib kelishi mumkin. Ayniqsa `self.helper` kabi umumiy nomli attribute-lar, keyin turli method-larda ishlatilganda, kutilmagan va kuzatish qiyin bo'lgan xatti-harakatlarga sabab bo'lishi mumkin.

Masalan, agar yordamchi variable attribute sifatida e'lon qilinib, constructor-da boshlang'ich qiymat berilsa, lekin keyin variable boshqa method-da aloqasiz kontekstda ishlatilsa, natijalar ko'pincha oldindan aytib bo'lmaydigan bo'ladi:

```python
class Vocabulary:
    def __init__(self):
        self.words = []
        # define helper variables
        self.helper = ""
        self.helper2 = ""
        self.helper3 = ""
        self.helper4 = ""

    # ...

    def longest_word(self):
        for word in self.words:
            # above the helper variables were all assigned string values
            # the following will not work because the type of helper2 is wrong
            if len(word) > self.helper2:
                self.helper2 = len(word)
                self.helper = word

        return self.helper
```

Siz buni attribute-larni ishlatilgan joyda, constructor-dan _tashqarida_ e'lon qilish bilan hal qilish mumkin deb o'ylashingiz mumkin, lekin bu object orqali murojaat qilish mumkin bo'lgan attribute-lar _qaysi method-lar bajarilganiga_ bog'liq bo'lib qoladigan holatga olib keladi. Oldingi qismda biz attribute-larni constructor-da e'lon qilishning afzalligi shundaki, shunda class-ning barcha instance (nusxa)-lari aynan bir xil attribute-larga ega bo'lishini ko'rdik. Agar bunday bo'lmasa, class-ning turli instance-laridan foydalanish osongina xatolarga olib kelishi mumkin.

Xulosa qilib aytganda, agar bitta method ichida foydalanish uchun yordamchi variable-lar kerak bo'lsa, buni to'g'ri qilish usuli `self`siz yozishdir. Kodingizni tushunarliroq qilish uchun, shuningdek ma'noli variable nomlaridan foydalaning:

```python
class Vocabulary:
    def __init__(self):
        self.words = []

    # ...

    def longest_word(self):
        # the correct way of declaring helper variables 
        # for use within a single method
        longest = ""
        length_of_longest = 0

        for word in self.words:
            if len(word) > length_of_longest:
                length_of_longest = len(word)
                longest = word

        return longest
```

Yuqoridagi amalga oshirishda yordamchi variable-lar faqat method bajarilayotgan vaqtda mavjud bo'ladi. Ularda saqlangan qiymatlar dasturning boshqa qismlarida muammo keltirib chiqara olmaydi.

## Object-lar function-larga argument sifatida

O'z class-larimiz asosida yaratilgan object-lar odatda mutable (o'zgaruvchan) bo'ladi. Eslayotgan bo'lsangiz, masalan Python list-lari mutable: function-larga argument sifatida uzatilganda, ularning mazmuni bajarilish natijasida o'zgarishi mumkin.

Keling, function argument sifatida `Student` turidagi object-ga reference oladigan oddiy misolni ko'rib chiqamiz. Keyin function talabaning ismini o'zgartiradi. Function ham, uni chaqiruvchi main function (asosiy funksiya) ham bir xil object-ga murojaat qiladi, shuning uchun o'zgarish main function-da ham ko'rinadi.

```python
class Student:
    def __init__(self, name: str, student_number: str):
        self.name = name
        self.student_number = student_number

    def __str__(self):
        return f"{self.name} ({self.student_number})"

# the type hint here uses the name of the class defined above
def change_name(student: Student):
    student.name = "Saul Student"

# create a Student object
steve = Student("Steve Student", "12345")

print(steve)
change_name(steve)
print(steve)
```

<sample-output>

Steve Student (12345)
Saul Student (12345)

</sample-output>

Object-larni function-lar ichida yaratish ham mumkin. Agar function yangi yaratilgan object-ga reference qaytarsa, unga main function-da ham murojaat qilish mumkin:

```python
from random import randint, choice

class Student:
    def __init__(self, name: str, student_number: str):
        self.name = name
        self.student_number = student_number

    def __str__(self):
        return f"{self.name} ({self.student_number})"

# This function creates and returns a new Student object.
# It randomly selects values for the name and the student number.
def new_student():
    first_names = ["Mark","Mindy","Mary","Mike"]
    last_names = ["Javanese", "Rusty", "Scriptor", "Pythons"]

    # randomly determine the name
    name = choice(first_names) + " " + choice(last_names)

    # randomly determine the student number
    student_number = str(randint(10000,99999))

    # Create and return a Student object
    return Student(name, student_number)

if __name__ == "__main__":
    # Call the function five times and store the results in a list
    students = []
    for i in range(5):
        students.append(new_student())

    # Print out the results
    for student in students :
        print(student)
```

Yuqoridagini bajarish quyidagi chop etilishiga olib kelishi mumkin (Eslatma: tasodifiylik ishtirok etgani uchun, agar kodni o'zingiz sinab ko'rsangiz, natijalar ehtimol boshqacha bo'ladi).

<sample-output>

Mary Rusty (78218)
Mindy Rusty (80068)
Mike Pythons (70396)
Mark Javanese (83307)
Mary Pythons (45149)

</sample-output>

## Object-lar method-larga argument sifatida

Xuddi shunday, object-lar method-larga argument vazifasini bajarishi mumkin. Keling, attraksionlar bog'idan misolni ko'rib chiqamiz:

```python
class Person:
    def __init__(self, name: str, height: int):
        self.name = name
        self.height = height

class Attraction:
    def __init__(self, name: str, min_height: int):
        self.visitors = 0
        self.name = name
        self.min_height = min_height

    def admit_visitor(self, person: Person):
        if person.height >= self.min_height:
            self.visitors += 1
            print(f"{person.name} got on board")
        else:
            print(f"{person.name} was too short :(")

    def __str__(self):
        return f"{self.name} ({self.visitors} visitors)"
```
Attraction `admit_visitor` method-ini o'z ichiga oladi, u argument sifatida `Person` turidagi object-ni qabul qiladi. Agar tashrif buyuruvchining bo'yi yetarli bo'lsa, u bortga kiritiladi va tashrif buyuruvchilar soni oshiriladi. Class-larni quyidagicha sinab ko'rish mumkin:

```python
rollercoaster = Attraction("Rollercoaster", 120)
jared = Person("Jared", 172)
alice = Person("Alice", 105)

rollercoaster.admit_visitor(jared)
rollercoaster.admit_visitor(alice)

print(rollercoaster)
```

<sample-output>

Jared got on board
Alice was too short :(
Rollercoaster (1 visitors)

</sample-output>

<programming-exercise name="Chaqaloqlar markazi" tmcname='part09-03_baby_centre'>

Mashq shablonida `Person` nomli class va `BabyCentre` class-ining dastlabki amalga oshirilishi bor. `BabyCentre` object-i `Person` object-i ustida turli amallarni bajaradi. U, masalan, shaxsni tortishi yoki ovqatlantirishi mumkin. Ushbu mashqda siz `BabyCentre` class-ining qolgan qismini amalga oshirasiz. Iltimos, `Person` class ta'rifini hech qanday tarzda o'zgartirmang.

## Shaxslarni tortish

`BabyCentre` class ta'rifida `weigh` function-i uchun reja bor:

```python
class BabyCentre:
    def weigh(self, person: Person):
        # return the weight of the person passed as an argument
        return -1
```

Method argument sifatida `Person` object-ini qabul qiladi. U shaxsning vaznini qaytarishi kerak. Shaxsning vazniga `Person` class-ida aniqlangan tegishli attribute orqali murojaat qilishingiz mumkin. Iltimos, `weigh` method-ining qolgan amalga oshirilishini to'ldiring.

Quyida `BabyCentre` ikkita alohida `Person` object-ini tortadigan main function misoli keltirilgan:

```python
baby_centre = BabyCentre()

eric = Person("Eric", 1, 110, 7)
peter = Person("Peter", 33, 176, 85)

print(f"{eric.name} weighs {baby_centre.weigh(eric)} kg")
print(f"{peter.name} weighs {baby_centre.weigh(peter)} kg")
```

<sample-output>

Eric weighs 7 kg
Peter weighs 85 kg

</sample-output>

## Ovqatlantirish

Argument sifatida uzatilgan object-ning holatini o'zgartirish mumkin. Iltimos, argument sifatida uzatilgan shaxsning vaznini bittaga oshiruvchi `feed(person: Person)` method-ini amalga oshiring.

Quyidagi misolda ikkita shaxs tortiladi, keyin ulardan biri uch marta ovqatlantiriladi. So'ngra shaxslar yana tortiladi:

```python
baby_centre = BabyCentre()

eric = Person("Eric", 1, 110, 7)
peter = Person("Peter", 33, 176, 85)

print(f"{eric.name} weighs {baby_centre.weigh(eric)} kg")
print(f"{peter.name} weighs {baby_centre.weigh(peter)} kg")
print() 

baby_centre.feed(eric)
baby_centre.feed(eric)
baby_centre.feed(eric)

print(f"{eric.name} weighs {baby_centre.weigh(eric)} kg")
print(f"{peter.name} weighs {baby_centre.weigh(peter)} kg")
```

Chop etilgan natija Erik vazni uchtaga oshganini ko'rsatishi kerak:

<sample-output>

Eric weighs 7 kg
Peter weighs 85 kg

Eric weighs 10 kg
Peter weighs 85 kg

</sample-output>

## Tortishlarni sanash

Iltimos, `BabyCentre` object-i bajargan tortishlarning umumiy sonini qaytaruvchi `weigh_ins()` method-ini amalga oshiring. Eslatma: tortishlar sonini hisobga olib borish uchun sizga yangi attribute kerak bo'ladi. Method-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
baby_centre = BabyCentre()

eric = Person("Eric", 1, 110, 7)
peter = Person("Peter", 33, 176, 85)

print(f"Total number of weigh-ins is {baby_centre.weigh_ins()}")

baby_centre.weigh(eric)
baby_centre.weigh(eric)

print(f"Total number of weigh-ins is {baby_centre.weigh_ins()}")

baby_centre.weigh(eric)
baby_centre.weigh(eric)
baby_centre.weigh(eric)
baby_centre.weigh(eric)

print(f"Total number of weigh-ins is {baby_centre.weigh_ins()}")
```

<sample-output>

Total number of weigh-ins is 0
Total number of weigh-ins is 2
Total number of weigh-ins is 6

</sample-output>

</programming-exercise>

<programming-exercise name='LunchCard va PaymentTerminal' tmcname='part09-04_lunchcard_and_paymentterminal'>

Oldingi qismda `LunchCard` class-ini amalga oshirgan [mashq](/part-8/5-more-examples-of-classes#programming-exercise-lunchcard) bor edi. Kartada oddiy va maxsus tushlik uchun alohida method-lar, shuningdek kartaga pul qo'yish method-i bor edi.

Biroq siz amalga oshirishingiz so'ralgan `LunchCard` class-ida ba'zi muammolar bor. Kartaning o'zi turli tushlik variantlarining narxlarini bilar edi va shu asosda balansdan to'g'ri summani ayirishni bilar edi. Ammo tasavvur qiling, narxlar o'zgardi yoki tizimga yangi mahsulotlar kiritildi, lekin tizimda bir nechta karta allaqachon ro'yxatdan o'tgan. Bu barcha mavjud kartalarni yangi narxlarni biladigan versiyalarga almashtirish kerakligini anglatadi.

Yaxshiroq yechim kartalarni "oddiy", turli mahsulotlar narxlaridan bexabar qilish bo'lardi. Kartaning vazifasi shunchaki mavjud balansni hisobga olib borish bo'lardi. Barcha murakkabroq imkoniyatlar boshqa class-da bo'lishi kerak: to'lov terminalida.

## Soddaroq LunchCard

Avval `LunchCard` class-ining soddaroq versiyasini amalga oshiramiz. Karta faqat joriy balansni bilish, kartaga pul qo'yish va balansdan ayirish funksionalligini o'z ichiga olishi kerak. Iltimos, mashq shablonidagi `subtract_from_balance(amount)` method-ini izohlardagi ko'rsatmalarga muvofiq to'ldiring:

```python
class LunchCard:
    def __init__(self, balance: float):
        self.balance = balance

    def deposit_money(self, amount: float):
        self.balance += amount

    def subtract_from_balance(self, amount: float):
        pass
        # The amount should be subtracted from the balance only if
        # there is enough money on the card.
        # If the payment is successful, the method returns True. 
        # Otherwise it returns False.
```

Function-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
if __name__ == "__main__":
    card = LunchCard(10)
    print("Balance", card.balance)
    result = card.subtract_from_balance(8)
    print("Payment successful:", result)
    print("Balance", card.balance)
    result = card.subtract_from_balance(4)
    print("Payment successful:", result)
    print("Balance", card.balance)
```

<sample-output>

Balance 10
Payment successful: True
Balance 2
Payment successful: False
Balance 2

</sample-output>

## To'lov terminali va naqd to'lovlar bilan ishlash

Talabalar oshxonasida naqd pul yoki LunchCard bilan to'lash mumkin. Naqd va karta orqali tranzaksiyalarni qayta ishlash uchun to'lov terminalidan foydalaniladi. Keling, naqd tranzaksiyalardan boshlaymiz.

Mana `PaymentTerminal` class-ining dastlabki amalga oshirilishi. Iltimos, method-larni izohlarda tavsiflanganidek amalga oshiring:

```python
class PaymentTerminal:
    def __init__(self):
        # Initially there is 1000 euros in cash available at the terminal
        self.funds = 1000
        self.lunches = 0
        self.specials = 0

    def eat_lunch(self, payment: float):
        # A regular lunch costs 2.50 euros.
        # Increase the value of the funds at the terminal by the 
        # price of the lunch, increase the number of lunches sold, 
        # and return the appropriate change.
        # If the payment passed as an argument is not large enough to cover
        # the price, the lunch is not sold, and the entire sum is returned.

    def eat_special(self, payment: float):
        # A special lunch costs 4.30 euros.
        # Increase the value of the funds at the terminal by the 
        # price of the lunch, increase the number of lunches sold, 
        # and return the appropriate change.
        # If the payment passed as an argument is not large enough to cover
        # the price, the lunch is not sold, and the entire sum is returned.
```

Class-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
exactum = PaymentTerminal()

change = exactum.eat_lunch(10)
print("The change returned was", change)

change = exactum.eat_lunch(5)
print("The change returned was", change)

change = exactum.eat_special(4.3)
print("The change returned was", change)

print("Funds available at the terminal:", exactum.funds)
print("Regular lunches sold:", exactum.lunches)
print("Special lunches sold:", exactum.specials)
```

<sample-output>

The change returned was 7.5
The change returned was 2.5
The change returned was 0.0
Funds available at the terminal: 1009.3
Regular lunches sold: 2
Special lunches sold: 1

</sample-output>

## Karta tranzaksiyalari bilan ishlash

Endi karta tranzaksiyalarini amalga oshiramiz. Bizga argument sifatida `LunchCard`ni qabul qiladigan va kartadagi balansni tushlik narxiga kamaytiradigan method-lar kerak. Quyida bu function-lar uchun reja keltirilgan. Iltimos, method-larni izohlarda tavsiflanganidek to'ldiring:

```python
class PaymentTerminal:
    # ...

    def eat_lunch_lunchcard(self, card: LunchCard):
        # A regular lunch costs 2.50 euros.
        # If there is enough money on the card, 
        # subtract the price of the lunch from the balance
        # and return True. If not, return False.


    def eat_special_lunchcard(self, card: LunchCard):
        # A special lunch costs 4.30 euros.
        # If there is enough money on the card, 
        # subtract the price of the lunch from the balance
        # and return True. If not, return False.
```

**Eslatma:** LunchCard bilan to'langanda terminaldagi naqd mablag' o'zgarmaydi. Biroq, kerakli balans mavjud bo'lganda tushliklar baribir sotiladi, shuning uchun sotilgan tushliklar sonini tegishli ravishda oshirishni unutmang.

Class-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
exactum = PaymentTerminal()

change = exactum.eat_lunch(10)
print("The change returned was", change)

card = LunchCard(7)

result = exactum.eat_special_lunchcard(card)
print("Payment successful:", result)
result = exactum.eat_special_lunchcard(card)
print("Payment successful:", result)
result = exactum.eat_lunch_lunchcard(card)
print("Payment successful:", result)

print("Funds available at the terminal:", exactum.funds)
print("Regular lunches sold:", exactum.lunches)
print("Special lunches sold:", exactum.specials)
```

<sample-output>

The change returned was 7.5
Payment successful: True
Payment successful: False
Payment successful: True
Funds available at the terminal: 1002.5
Regular lunches sold: 2
Special lunches sold: 1

</sample-output>

## Kartaga pul qo'yish

Nihoyat, kartaga pul qo'yish imkonini beruvchi method qo'shamiz. Karta egasi buni naqd pulda to'laydi, shuning uchun qo'yilgan summa terminaldagi mavjud mablag'ga qo'shiladi. Mana method uchun reja:

```python
def deposit_money_on_card(self, card: LunchCard, amount: float):
    pass
```

Method-ingizni sinash uchun quyidagi koddan foydalanishingiz mumkin:

```python
exactum = PaymentTerminal()

card = LunchCard(2)
print(f"Card balance is {card.balance} euros")

result = exactum.eat_special_lunchcard(card)
print("Payment successful:", result)

exactum.deposit_money_on_card(card, 100)
print(f"Card balance is {card.balance} euros")

result = exactum.eat_special_lunchcard(card)
print("Payment successful:", result)
print(f"Card balance is {card.balance} euros")

print("Funds available at the terminal:", exactum.funds)
print("Regular lunches sold:", exactum.lunches)
print("Special lunches sold:", exactum.specials)
```

<sample-output>

Card balance is 2 euros
Payment successful: False
Card balance is 102 euros
Payment successful: True
Card balance is 97.7 euros
Funds available at the terminal: 1100
Regular lunches sold: 0
Special lunches sold: 1

</sample-output>

</programming-exercise>

## Bir xil class-ning instance-i method-ga argument sifatida

Quyida `Person` class-ining yana bir versiyasi keltirilgan:

```python
class Person:
    def __init__(self, name: str, year_of_birth: int):
        self.name = name
        self.year_of_birth = year_of_birth
```

Aytaylik, Person turidagi object-larning yoshini solishtiradigan dastur yozmoqchimiz. Buning uchun alohida function yozishimiz mumkin:

```python
def older_than(person1: Person, person2: Person):
    if person1.year_of_birth < person2.year_of_birth:
        return True
    else:
        return False

muhammad = Person("Muhammad ibn Musa al-Khwarizmi", 780)
pascal = Person("Blaise Pascal", 1623)
grace = Person("Grace Hopper", 1906)

if older_than(muhammad, pascal):
    print(f"{muhammad.name} is older than {pascal.name}")
else:
    print(f"{muhammad.name} is not older than {pascal.name}")

if older_than(grace, pascal):
    print(f"{grace.name} is older than {pascal.name}")
else:
    print(f"{grace.name} is not older than {pascal.name}")
```

<sample-output>

Muhammad ibn Musa al-Khwarizmi is older than Blaise Pascal
Grace Hopper is not older than Blaise Pascal

</sample-output>

Object oriented programming (obyektga yo'naltirilgan dasturlash) tamoyillaridan biri muayyan turdagi object-larni qayta ishlaydigan har qanday funksionallikni class ta'rifiga method sifatida kiritishdir. Shunday qilib, function o'rniga Person object-ining yoshini _boshqa_ Person object-i bilan solishtirish imkonini beruvchi _method_ yozishimiz mumkin:

```python
class Person:
    def __init__(self, name: str, year_of_birth: int):
        self.name = name
        self.year_of_birth = year_of_birth

    # NB: type hints must be enclosed in quotation marks if the parameter
    # is of the same type as the class itself!
    def older_than(self, another: "Person"):
        if self.year_of_birth < another.year_of_birth:
            return True
        else:
            return False
```

Bu yerda method chaqirilayotgan object `self` deb ataladi, boshqa Person object-i esa `another`.

Esda tuting, method chaqirish function chaqirishdan farq qiladi. Method object-ga nuqta notation (belgilash) yordamida bog'lanadi:

```python
muhammad = Person("Muhammad ibn Musa al-Khwarizmi", 780)
pascal = Person("Blaise Pascal", 1623)
grace = Person("Grace Hopper", 1906)

if muhammad.older_than(pascal):
    print(f"{muhammad.name} is older than {pascal.name}")
else:
    print(f"{muhammad.name} is not older than {pascal.name}")

if grace.older_than(pascal):
    print(f"{grace.name} is older than {pascal.name}")
else:
    print(f"{grace.name} is not older than {pascal.name}")
```

Nuqtaning chap tomonida object-ning o'zi turadi, u method ta'rifi ichida `self` deb ataladi. Qavs ichida method-ga argument turadi, bu `another` deb ataladigan object.

Dasturning chop etgan natijasi yuqoridagi function amalga oshirilishidagi bilan aynan bir xil.

Tugatish uchun ancha kosmetik bir jihat: `older_than` method-idagi `if...else` tuzilmasi umuman olganda keraksiz. Shart (condition)dagi mantiqiy (Boolean) ifoda (expression)ning qiymati allaqachon aynan qaytariladigan haqiqiylik qiymatining o'zi. Demak, method-ni soddalashtirish mumkin:

```python
class Person:
    def __init__(self, name: str, year_of_birth: int):
        self.name = name
        self.year_of_birth = year_of_birth

    # NB: type hints must be enclosed in quotation marks if the parameter 
    # is of the same type as the class itself!
    def older_than(self, another: "Person"):
        return self.year_of_birth < another.year_of_birth
```

Yuqoridagi misollardagi izohlarda aytilganidek, agar method ta'rifidagi parameter class bilan bir xil turda bo'lsa, type hint (tur ko'rsatmasi) tirnoq ichiga olinishi kerak. Tirnoqni tushirib qoldirish xatoga olib keladi, buni quyidagini sinab ko'rsangiz ko'rasiz:

```python
class Person:
    # ...

    # this would cause an error, as Person must be enclosed in quotation marks
    def older_than(self, another: Person):
        return self.year_of_birth < another.year_of_birth:
```

<programming-exercise name='Mulklarni solishtirish' tmcname='part09-05_comparing_properties'>

Ko'chmas mulk agentligining ma'lumotlar bazasi mavjud mulklar yozuvlarini quyidagi class bilan aniqlangan object-lar orqali yuritadi:

```python
class RealProperty:
    def __init__(self, rooms: int, square_metres: int, price_per_sqm: int):
        self.rooms = rooms
        self.square_metres = square_metres
        self.price_per_sqm = price_per_sqm
```

Sizning vazifangiz mavjud mulklarni solishtirish imkonini beruvchi method-larni amalga oshirishdir.

## U kattaroqmi?

Iltimos, `RealProperty` object-ning o'zi solishtirilayotganidan kattaroq bo'lsa `True` qaytaruvchi `bigger(self, compared_to)` nomli method yozing.

Function qanday ishlashi kerakligiga misol:

```python
central_studio = RealProperty(1, 16, 5500)
downtown_two_bedroom = RealProperty(2, 38, 4200)
suburbs_three_bedroom = RealProperty(3, 78, 2500)

print(central_studio.bigger(downtown_two_bedroom))
print(suburbs_three_bedroom.bigger(downtown_two_bedroom))
```

<sample-output>

False
True

</sample-output>

## Narx farqi

Iltimos, `RealProperty` object-ning o'zi va u solishtirilayotgan object o'rtasidagi narx farqini qaytaruvchi `price_difference(self, compared_to)` nomli method yozing. Narx farqi ikki mulkning umumiy narxlari ayirmasining absolyut qiymatidir. Mulkning umumiy narxi uning kvadrat metr uchun narxining mulkdagi kvadrat metrlar soniga ko'paytmasiga teng.

Function qanday ishlashi kerakligiga misol:

```python
central_studio = RealProperty(1, 16, 5500)
downtown_two_bedroom = RealProperty(2, 38, 4200)
suburbs_three_bedroom = RealProperty(3, 78, 2500)

print(central_studio.price_difference(downtown_two_bedroom))
print(suburbs_three_bedroom.price_difference(downtown_two_bedroom))
```

<sample-output>

71600
35400

</sample-output>

## U qimmatroqmi?

Iltimos, `RealProperty` object-ning o'zi solishtirilayotganidan qimmatroq bo'lsa `True` qaytaruvchi `more_expensive(self, compared_to)` nomli method yozing.

Function qanday ishlashi kerakligiga misol:

```python
central_studio = RealProperty(1, 16, 5500)
downtown_two_bedroom = RealProperty(2, 38, 4200)
suburbs_three_bedroom = RealProperty(3, 78, 2500)

print(central_studio.more_expensive(downtown_two_bedroom))
print(suburbs_three_bedroom.more_expensive(downtown_two_bedroom))
```

<sample-output>

False
True

</sample-output>

</programming-exercise>
