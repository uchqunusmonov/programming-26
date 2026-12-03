---
path: '/part-12/1-functions-as-arguments'
title: "Funksiyalar argument sifatida"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz ro'yxatlarni (list) turli mezonlar bo'yicha saralay olasiz
- Siz lambda ifodasi (lambda expression) nima ekanini bilib olasiz
- Siz lambda ifodasidan boshqa Python funksiyalari bilan birga foydalana olasiz
- Siz funksiya (function) boshqa funksiyaga argument sifatida qanday uzatilishini bilib olasiz

</text-box>

Biz ro'yxatlarni tabiiy tartibida saralash uchun ishlatiladigan `sort` metodi (method) va `sorted` funksiyasi bilan allaqachon tanishmiz. Sonlar va satrlar (string) uchun bu odatda yaxshi ishlaydi. Biroq bundan murakkabroq narsalar uchun Python elementlarning tabiiy tartibi deb hisoblaydigan narsa har doim ham biz dasturchilar nazarda tutgan narsa bo'lavermaydi.

Masalan, tuple (kortej) lar ro'yxati odatiy bo'yicha har bir kortejning birinchi elementiga qarab saralanadi:

```python
products = [("banana", 5.95), ("apple", 3.95), ("orange", 4.50), ("watermelon", 4.95)]

products.sort()

for product in products:
    print(product)
```

<sample-output>

('apple', 3.95)
('banana', 5.95)
('orange', 4.5)
('watermelon', 4.95)

</sample-output>

Lekin agar ro'yxatni narx bo'yicha saralamoqchi bo'lsak-chi?

## Funksiyalar argument sifatida

Saralash metodi yoki funksiyasi odatda ixtiyoriy ikkinchi argumentni (argument) qabul qiladi, u odatiy saralash mezonlarini chetlab o'tishga imkon beradi. Bu ikkinchi argument ro'yxatdagi har bir elementning qiymati qanday aniqlanishini belgilovchi funksiyadir. Ro'yxat saralanayotganda, Python elementlarni bir-biri bilan solishtirganda shu funksiyani chaqiradi.

Keling, bir misolni ko'rib chiqaylik:

```python
def order_by_price(item: tuple):
    # Return the price, which is the second item within the tuple
    return item[1]

if __name__ == "__main__":
    products = [("banana", 5.95), ("apple", 3.95), ("orange", 4.50), ("watermelon", 4.95)]

    # Use the function order_by_price for sorting
    products.sort(key=order_by_price)

    for product in products:
        print(product)
```

<sample-output>

('apple', 3.95)
('orange', 4.5)
('watermelon', 4.95)
('banana', 5.95)

</sample-output>

Endi ro'yxat elementlarning narxlari bo'yicha saralandi, lekin dasturda aslida nima sodir bo'ladi?

`order_by_price` funksiyasi aslida ancha oddiy. U bitta elementni argument sifatida qabul qiladi va shu element uchun qiymat qaytaradi. Aniqroq aytganda, u kortejdagi ikkinchi elementni, ya'ni narxni qaytaradi. Lekin keyin bizda `sort` metodi chaqiriladigan mana bu kod qatori bor:

`products.sort(key=order_by_price)`

Bu yerda `sort` metodi funksiya bilan argument sifatida chaqirilmoqda. Bu funksiyaning qaytariladigan qiymatiga (return value) havola emas, balki _funksiyaning o'ziga_ havola (reference). `sort` metodi bu funksiyani bir necha marta chaqiradi, har safar ro'yxatdagi navbatdagi elementni argument sifatida ishlatadi.

Agar `order_by_price` funksiya ta'rifiga qo'shimcha print operatorini (statement) kiritsak, funksiya haqiqatan ham ro'yxatdagi har bir element uchun bir martadan chaqirilishini tekshirib ko'rishimiz mumkin:

```python
def order_by_price(item: tuple):
    # Print the item
    print(f"Function call: order_by_price({item})")

    # Return the price, which is the second item within the tuple
    return item[1]


products = [("banana", 5.95), ("apple", 3.95), ("orange", 4.50), ("watermelon", 4.95)]

# Use the function order_by_price for sorting
products.sort(key=order_by_price)

for product in products:
    print(product)
```

<sample-output>

Function call: order_by_price(('banana', 5.95))
Function call: order_by_price(('apple', 3.95))
Function call: order_by_price(('orange', 4.5))
Function call: order_by_price(('watermelon', 4.95))
('apple', 3.95)
('orange', 4.5)
('watermelon', 4.95)
('banana', 5.95)

</sample-output>

Tartibni boshqa kalit so'z argumenti bilan _teskari qilish_ mumkin; `reverse` argumenti `sort` metodi va `sorted` funksiyasining ikkalasida ham mavjud:

```python
products.sort(key=order_by_price, reverse=True)

t2 = sorted(products, key=order_by_price, reverse=True)
```

## Funksiya ta'rifi ichidagi funksiya ta'rifi

Biz yaratgan narxga asoslangan yangi saralash funksionalligi uchun nomlangan funksiya ham qo'shishimiz mumkin. `sort_by_price` nomli funksiya qo'shaylik:

```python
def order_by_price(item: tuple):
    return item[1]

def sort_by_price(items: list):
    # use the order_by_price function here
    return sorted(items, key=order_by_price)

products = [("banana", 5.95), ("apple", 3.95), ("orange", 4.50), ("watermelon", 4.95)]

for product in sort_by_price(products):
    print(product)
```

Agar yordamchi `order_by_price` funksiyasi `sort_by_price` funksiyasidan tashqarida hech qayerda ishlatilmasligini bilsak, birinchi funksiya ta'rifini ikkinchisining ichiga joylashtirishimiz mumkin:

```python
def sort_by_price(items: list):
    # helper function defined within the function
    def order_by_price(item: tuple):
        return item[1]

    return sorted(items, key=order_by_price)
```

<programming-exercise name="Qolgan zaxira bo'yicha saralash" tmcname='part12-01_remaining_stock'>

Iltimos, `sort_by_remaining_stock(items: list)` nomli funksiya yozing. Funksiya kortejlar ro'yxatini argument sifatida qabul qiladi. Kortejlar mahsulotning nomi, narxi va qolgan zaxirasidan iborat. Funksiya elementlari qolgan zaxira bo'yicha, eng kichik qiymatdan boshlab saralangan yangi ro'yxatni qaytarishi kerak. Asl ro'yxat o'zgartirilmasligi kerak.

Funksiya quyidagicha ishlashi kerak:

```python
products = [("banana", 5.95, 12), ("apple", 3.95, 3), ("orange", 4.50, 2), ("watermelon", 4.95, 22)]

for product in sort_by_remaining_stock(products):
    print(f"{product[0]} {product[2]} pcs")
```

<sample-output>
orange 2 pcs
apple 3 pcs
banana 12 pcs
watermelon 22 pcs
</sample-output>

</programming-exercise>

<programming-exercise name="Fasllar soni bo'yicha saralash" tmcname='part12-02_seasons'>

Iltimos, lug'atlar (dictionary) ro'yxatini argument sifatida qabul qiladigan `sort_by_seasons(items: list)` nomli funksiya yozing. Har bir lug'at bitta teleserial haqidagi ma'lumotni o'z ichiga oladi. Funksiya bu ro'yxatni har bir serialdagi fasllar soni bo'yicha o'sish tartibida saralashi kerak. Funksiya asl ro'yxatni o'zgartirmasligi, buning o'rniga yangi ro'yxatni qaytarishi kerak.

Funksiya quyidagicha ishlashi kerak:

```python
shows = [{ "name": "Dexter", "rating" : 8.6, "seasons":9 }, { "name": "Friends", "rating" : 8.9, "seasons":10 },  { "name": "Simpsons", "rating" : 8.7, "seasons":32 }  ]

for show in sort_by_seasons(shows):
    print(f"{show['name']} {show['seasons']} seasons")
```

<sample-output>
Dexter 9 seasons
Friends 10 seasons
Simpsons 32 seasons
</sample-output>

</programming-exercise>

<programming-exercise name="Reytinglar bo'yicha saralash" tmcname='part12-03_ratings'>

Iltimos, lug'atlar ro'yxatini argument sifatida qabul qiladigan `sort_by_ratings(items: list)` nomli funksiya yozing. Lug'atlarning tuzilishi oldingi mashqdagi bilan bir xil. Bu funksiya lug'atlarni _serial reytinglari bo'yicha kamayish tartibida_ saralashi kerak. Funksiya asl ro'yxatni o'zgartirmasligi, buning o'rniga yangi ro'yxatni qaytarishi kerak.

```python
shows = [{ "name": "Dexter", "rating" : 8.6, "seasons":9 }, { "name": "Friends", "rating" : 8.9, "seasons":10 },  { "name": "Simpsons", "rating" : 8.7, "seasons":32 }  ]

print("Rating according to IMDB")
for show in sort_by_ratings(shows):
    print(f"{show['name']}  {show['rating']}")
```

<sample-output>

Rating according to IMDB
Friends 8.9
Simpsons 8.7
Dexter 8.6

</sample-output>

</programming-exercise>

## O'z obyektlaringiz to'plamlarini saralash

Xuddi shu tamoyildan foydalanib, o'z `Student` sinfimiz (class) obyektlari (object) ro'yxatini ikki xil usulda saralaydigan dastur yozaylik:

```python
class Student:
    """ The class models a single student """
    def __init__(self, name: str, id: str, credits: int):
        self.name = name
        self.id = id
        self.credits = credits

    def __str__(self):
        return f"{self.name} ({self.id}), {self.credits} cr."


def by_id(item: Student):
    return item.id

def by_credits(item: Student):
    return item.credits


if __name__ == "__main__":
    o1 = Student("Archie", "a123", 220)
    o2 = Student("Marvin", "m321", 210)
    o3 = Student("Anna", "a999", 131)

    students = [o1, o2, o3]

    print("Sort by id:")
    for student in sorted(students, key=by_id):
        print(student)

    print()

    print("Sort by credits:")
    for student in sorted(students, key=by_credits):
        print(student)
```

<sample-output>

Sort by id:
Archie (a123), 220 cr.
Anna (a999), 131 cr.
Marvin (m321), 210 cr.

Sort by credits:
Anna (a999), 131 cr.
Marvin (m321), 210 cr.
Archie (a123), 220 cr.

</sample-output>

Yuqorida ko'rganingizdek, turli mezonlar bo'yicha saralash aynan mo'ljallanganidek ishlaydi. Agar `by_id` va `by_credits` funksiyalari boshqa joyda kerak bo'lmasa, amalga oshirishni soddalashtirish usullari bor. Biz bu mavzuga ushbu mashqlardan keyin qaytamiz.

<programming-exercise name='ClimbingRoute' tmcname='part12-04_climbing_route'>

Mashq shablonida `ClimbingRoute` sinfining ta'rifi bor. U quyidagicha ishlaydi:

```python
route1 = ClimbingRoute("Edge", 38, "6A+")
route2 = ClimbingRoute("Smooth operator", 11, "7A")
route3 = ClimbingRoute("Synchro", 14, "8C+")


print(route1)
print(route2)
print(route3.name, route3.length, route3.grade)
```

<sample-output>

Edge, length 38 metres, grade 6A+
Smooth operator, length 11 metres, grade 7A
Synchro 14 8C+

</sample-output>

## Uzunlik bo'yicha saralash

Iltimos, marshrutlarning eng uzunidan eng qisqasigacha uzunlik bo'yicha saralangan yangi ro'yxatini qaytaradigan `sort_by_length(routes: list)` nomli funksiya yozing.

Funksiya quyidagicha ishlashi kerak:

```python
r1 = ClimbingRoute("Edge", 38, "6A+")
r2 = ClimbingRoute("Smooth operator", 11, "7A")
r3 = ClimbingRoute("Synchro", 14, "8C+")
r4 = ClimbingRoute("Small steps", 12, "6A+")

routes = [r1, r2, r3, r4]

for route in sort_by_length(routes):
    print(route)
```

<sample-output>

Edge, length 38 metres, grade 6A+
Synchro, length 14 metres, grade 8C+
Small steps, length 12 metres, grade 6A+
Smooth operator, length 11 metres, grade 7A

</sample-output>

## Qiyinlik bo'yicha saralash

Iltimos, marshrutlarning qiyinlik, ya'ni daraja bo'yicha eng qiyinidan eng osonigacha saralangan yangi ro'yxatini qaytaradigan `sort_by_difficulty(routes: list)` nomli funksiya yozing. Darajasi bir xil marshrutlar uchun uzunrog'i qiyinroq hisoblanadi. Toqqa chiqish marshrutlari darajalari shkalasi _4, 4+, 5, 5+, 6A, 6A+, ..._ bo'lib, amalda bu satrlar uchun alifbo tartibiga to'g'ri keladi.

Funksiya quyidagicha ishlashi kerak:

```python
r1 = ClimbingRoute("Edge", 38, "6A+")
r2 = ClimbingRoute("Smooth operator", 11, "7A")
r3 = ClimbingRoute("Synchro", 14, "8C+")
r4 = ClimbingRoute("Small steps", 12, "6A+")

routes = [r1, r2, r3, r4]
for route in sort_by_difficulty(routes):
    print(route)
```

<sample-output>

Synchro, length 14 metres, grade 8C+
Smooth operator, length 11 metres, grade 7A
Edge, length 38 metres, grade 6A+
Small steps, length 12 metres, grade 6A+

</sample-output>

**Maslahat:** agar tartib ro'yxat yoki kortejga asoslangan bo'lsa, Python odatiy bo'yicha elementlarni avval birinchi elementga, keyin ikkinchi elementga va hokazo tartibda qarab saralaydi:

```python
my_list = [("a", 4),("a", 2),("b", 30), ("b", 0) ]
print(sorted(my_list))
```

<sample-output>

[('a', 2), ('a', 4), ('b', 0), ('b', 30)]

</sample-output>

</programming-exercise>

<programming-exercise name="Toqqa chiqish hududlari" tmcname='part12-05_climbing_areas'>

Oldingi mashqdagi `ClimbingRoute` dan tashqari, mashq shablonida `ClimbingArea` sinfining ta'rifi ham bor.

```python
ca1 = ClimbingArea("Olhava")
ca1.add_route(ClimbingRoute("Edge", 38, "6A+"))
ca1.add_route(ClimbingRoute("Great cut", 36, "6B"))
ca1.add_route(ClimbingRoute("Swedish route", 42, "5+"))

ca2 = ClimbingArea("Nummi")
ca2.add_route(ClimbingRoute("Synchro", 14, "8C+"))

ca3 = ClimbingArea("Nalkkila slab")
ca3.add_route(ClimbingRoute("Small steps", 12, "6A+"))
ca3.add_route(ClimbingRoute("Smooth operator", 11, "7A"))
ca3.add_route(ClimbingRoute("Piggy not likey", 12 , "6B+"))
ca3.add_route(ClimbingRoute("Orchard", 8, "6A"))

print(ca1)
print(ca3.name, ca3.routes())
print(ca3.hardest_route())
```

<sample-output>

Olhava, 3 routes, hardest 6B
Nalkkila slab 4
Smooth operator, length 9 metres, grade 7A

</sample-output>

## Marshrutlar soni bo'yicha saralash

Iltimos, toqqa chiqish hududlarini ularning har birida mavjud marshrutlar soni bo'yicha o'sish tartibida saralaydigan `sort_by_number_of_routes` nomli funksiya yozing.

```python
# ca1, ca2 and ca3 declared as above
areas = [ca1, ca2, ca3]
for area in sort_by_number_of_routes(areas):
    print(area)

```

<sample-output>

Nummi, 1 routes, hardest 8C+
Olhava, 3 routes, hardest 6B
Nalkkila slab, 4 routes, hardest 7A

</sample-output>

## Eng qiyin marshrut bo'yicha saralash

Iltimos, toqqa chiqish hududlarini har bir hududdagi eng qiyin marshrut bo'yicha _kamayish_ tartibida saralaydigan `sort_by_most_difficult` nomli funksiya yozing.

```python
# ca1, ca2 and ca3 declared as above
areas = [ca1, ca2, ca3]
for area in sort_by_most_difficult(areas):
    print(area)
```

<sample-output>

Nummi, 1 routes, hardest 8C+
Nalkkila slab, 4 routes, hardest 7A
Olhava, 3 routes, hardest 6B

</sample-output>

</programming-exercise>

## Lambda ifodalari

Biz funksiyalar bilan asosan modullik nuqtai nazaridan ishladik. Funksiyalar dasturlaringiz murakkabligini boshqarishda va kod takrorlanishining oldini olishda muhim rol o'ynashi rost. Funksiyalar odatda ko'p marta ishlatilishi uchun yoziladi.

Lekin ba'zan sizga faqat bir marta ishlatadigan funksiyaga o'xshash narsa kerak bo'ladi. Lambda ifodalari kodda kerak bo'lganda yaratiladigan (va tashlab yuboriladigan) kichik, anonim funksiyalar yaratishga imkon beradi. Umumiy sintaksis quyidagicha:

`lambda <parameters> : <expression>`

Kortejlar ro'yxatini har bir kortejdagi ikkinchi element bo'yicha saralash lambda ifodasi bilan amalga oshirilsa, quyidagicha ko'rinadi:

```python
products = [("banana", 5.95), ("apple", 3.95), ("orange", 4.50), ("watermelon", 4.95)]

# Function is created "on the fly" with a lambda expression:
products.sort(key=lambda item: item[1])

for product in products:
    print(product)
```

<sample-output>

('apple', 3.95)
('orange', 4.5)
('watermelon', 4.95)
('banana', 5.95)

</sample-output>

Ushbu ifoda

`lambda item: item[1]`

quyidagi funksiya ta'rifiga ekvivalent

```python
def price(item):
    return item[1]
```

faqat lambda funksiyaning nomi yo'qligi bundan mustasno. Shuning uchun lambda funksiyalar anonim funksiyalar deb ataladi.

Boshqa barcha jihatlardan lambda funksiya boshqa har qanday funksiyadan farq qilmaydi va ular teng keladigan nomlangan funksiya ishlatiladigan barcha kontekstlarda ishlatilishi mumkin. Masalan, quyidagi dastur satrlar ro'yxatini har bir satrning _oxirgi_ belgisi bo'yicha alifbo tartibida saralaydi:

```python
strings = ["Mickey", "Mack", "Marvin", "Minnie", "Merl"]

for word in sorted(strings, key=lambda word: word[-1]):
    print(word)
```

<sample-output>

Minnie
Mack
Merl
Marvin
Mickey

</sample-output>

Biz list comprehension-lar (ro'yxat comprehension-lari), `join` metodi va lambda ifodalarini ham birlashtirishimiz mumkin. Masalan, satrlarni boshqa barcha belgilarni e'tiborsiz qoldirib, faqat ulardagi unli harflar bo'yicha saralashimiz mumkin:

```python
strings = ["Mickey", "Mack", "Marvin", "Minnie", "Merl"]

for word in sorted(strings, key=lambda word: "".join([c for c in word if c in "aeiou"])):
    print(word)
```

<sample-output>

Mack
Marvin
Merl
Mickey
Minnie

</sample-output>

Anonim funksiyalar faqat saralash uchun ishlatiladiganlar bilan cheklanmay, Python-ning boshqa o'rnatilgan funksiyalari bilan ham ishlatilishi mumkin. Masalan, `min` va `max` funksiyalari ham `key` nomli kalit so'z argumentini qabul qiladi. U eng kichik yoki eng katta qiymatni tanlashda elementlarni solishtirish mezoni sifatida ishlatiladi.

Quyidagi misolda biz audio yozuvlar bilan ishlaymiz. Avval eng eski yozuvni, keyin eng uzunini tanlaymiz:

```python

class Recording:
    """ The class models a single audio recording """
    def __init__(self, name: str, performer: str, year: int, runtime: int):
        self.name = name
        self.performer = performer
        self.year = year
        self.runtime = runtime


    def __str__(self):
        return f"{self.name} ({self.performer}), {self.year}. {self.runtime} min."

if __name__ == "__main__":
    r1 = Recording("Nevermind", "Nirvana", 1991, 43)
    r2 = Recording("Let It Be", "Beatles", 1969, 35)
    r3 = Recording("Joshua Tree", "U2", 1986, 50)

    recordings = [r1, r2, r3]


    print("The oldest recording:")
    print(min(recordings, key=lambda rec: rec.year))

    print("The longest recording:")
    print(max(recordings, key=lambda rec: rec.runtime))
```

<sample-output>

The oldest recording:
Let It Be (Beatles), 1969. 35 min.
The longest recording:
U2 (Joshua Tree), 1986. 50 min.

</sample-output>

<programming-exercise name="To'pchi o'yinchilar" tmcname='part12-06_ballplayers'>

Mashq shablonida `BallPlayer` nomli sinf ta'rifi bor. Uning quyidagi ochiq (public) atributlari (attribute) bor:

* name
* futbolka raqami `number`
* urilgan gollar `goals`
* bajarilgan assistlar `assists`
* o'ynalgan daqiqalar `minutes`

Iltimos, quyidagi funksiyalarni amalga oshiring. Eslatma: har bir funksiya turli xil turdagi qaytariladigan qiymatga ega.

## Eng ko'p gollar

Iltimos, to'pchi o'yinchilar ro'yxatini argument sifatida qabul qiladigan `most_goals` nomli funksiya yozing.

Funksiya eng ko'p gol urgan o'yinchining ismini satr formatida qaytarishi kerak.

## Eng ko'p ochkolar

Iltimos, to'pchi o'yinchilar ro'yxatini argument sifatida qabul qiladigan `most_points` nomli funksiya yozing.

Funksiya eng ko'p ochko to'plagan o'yinchining ismi va futbolka raqamini o'z ichiga olgan kortejni qaytarishi kerak. Ochkolarning umumiy soni gollar soni va assistlar sonining yig'indisidir.

## Eng kam daqiqalar

Iltimos, to'pchi o'yinchilar ro'yxatini argument sifatida qabul qiladigan `least_minutes` nomli funksiya yozing.

Funksiya o'ynalgan daqiqalar qiymati eng kichik bo'lgan `BallPlayer` obyektini qaytarishi kerak.

Funksiyalaringizni quyidagi dastur bilan sinab ko'rishingiz mumkin:

```python
if __name__ == "__main__":
    player1 = BallPlayer("Archie Bonkers", 13, 5, 12, 46)
    player2 = BallPlayer("Speedy Tickets", 7, 2, 26, 55)
    player3 = BallPlayer("Cruella De Hill", 9, 1, 32, 26)
    player4 = BallPlayer("Devilled Tasmanian", 12, 1, 11, 41)
    player5 = BallPlayer("Donald Quack", 4, 3, 9, 12)
    
    team = [player1, player2, player3, player4, player5]
    print(most_goals(team))
    print(most_points(team))
    print(least_minutes(team))
```

Bu quyidagini chop etishi kerak:

<sample-output>

Archie Bonkers
('Cruella De Hill', 9)
BallPlayer(name=Donald Quack, number=4, goals=3, passes=9, minutes=12)

</sample-output>

</programming-exercise>

## O'z funksiyalaringizda argument sifatida funksiyalar

Yuqorida funksiyaga havolani boshqa funksiyaga argument sifatida uzatish mumkinligini aniqladik. Ushbu bo'limni yakunlash uchun argument sifatida funksiya qabul qiladigan o'zimizning funksiyamizni yozaylik.

```python
# the type hint "callable" refers to a function
def perform_operation(operation: callable):
    # Call the function which was passed as an argument
    return operation(10, 5)

def my_sum(a: int, b: int):
    return a + b

def my_product(a: int, b: int):
    return a * b


if __name__ == "__main__":
    print(perform_operation(my_sum))
    print(perform_operation(my_product))
    print(perform_operation(lambda x,y: x - y))

```

<sample-output>

15
50
5

</sample-output>

`perform_operation` funksiyasi qaytaradigan qiymat argument sifatida qaysi funksiya uzatilganiga bog'liq. Ikkita argument qabul qiladigan har qanday funksiya mos keladi, u anonim yoki nomlangan bo'lishidan qat'i nazar.

Funksiyalarga havolalarni boshqa funksiyalarga argument sifatida uzatish dasturchilik faoliyatingizda har kuni qiladigan ish bo'lmasligi mumkin, lekin bu foydali texnika bo'lishi mumkin. Quyidagi dastur bir fayldan (file) ba'zi qatorlarni tanlab, ularni boshqa faylga yozadi. Qatorlar qanday tanlanishi faqat qatorlarni nusxalash kerak bo'lgandagina `True` qaytaradigan funksiya bilan belgilanadi:

```python
def copy_lines(source_file: str, target_file: str, criterion= lambda x: True):
    with open(source_file) as source, open(target_file, "w") as target:
        for line in source:
            # Remove any whitespace from beginning and end of line
            line = line.strip()

            if criterion(line):
                target.write(line + "\n")

# Some examples
if __name__ == "__main__":
    # If the third parameter is not given, copy all lines
    copy_lines("first.txt", "second.txt")

    # Copy all non-empty lines
    copy_lines("first.txt", "second.txt", lambda line: len(line) > 0)

    # Copy all lines which contain the word "Python"
    copy_lines("first.txt", "second.txt", lambda line: "Python" in line)

    # Copy all lines which do not end in a full stop
    copy_lines("first.txt", "second.txt", lambda line: line[-1] != ".")
```

Funksiya ta'rifi `criterion` kalit so'z parametri (parameter) uchun standart qiymatni o'z ichiga oladi: `lambda x: True`. Bu anonim funksiya kiritishdan qat'i nazar, doimo `True` qaytaradi. Demak, odatiy xatti-harakat barcha qatorlarni nusxalashdir. Odatdagidek, agar standart qiymatga ega parametr uchun qiymat berilsa, yangi qiymat standart qiymat o'rnini egallaydi.

<programming-exercise name='Mahsulot qidirish' tmcname='part12-07_product_search'>

Ushbu mashq kortejlarda saqlanadigan mahsulotlar bilan ishlaydi. Barcha misollar `products` nomli o'zgaruvchi (variable) quyidagi qiymatga ega deb faraz qiladi:

```python
products = [("banana", 5.95, 12), ("apple", 3.95, 3), ("orange", 4.50, 2), ("watermelon", 4.95, 22), ("kale", 0.99, 1)]
```

Har bir kortej uchta elementni o'z ichiga oladi: nom, narx va miqdor.

Iltimos, `search(products: list, criterion: callable)` nomli funksiya yozing. Funksiyaning ikkinchi argumenti o'zi ham funksiya bo'lib, u yuqorida ta'riflangan kortejni qayta ishlay olishi va mantiqiy qiymat (boolean) qaytarishi kerak. search funksiyasi asl ro'yxatdan mezonga javob beradigan kortejlarni o'z ichiga olgan yangi ro'yxatni qaytarishi kerak.

Agar faqat narxi 4 yevrodan past mahsulotlarni kiritmoqchi bo'lsak, quyidagi mezon funksiyasidan foydalanishimiz mumkin:

```python
def price_under_4_euros(product):
    return product[1] < 4
```

Funksiya kortejdagi ikkinchi element qiymati to'rtdan kichik bo'lsa `True` qaytaradi.

`search` funksiyasidan foydalanishga misol:

```python
for product in search(products, price_under_4_euros):
    print(product)
```

<sample-output>

('apple', 3.95, 3)
('kale', 0.99, 1)

</sample-output>

Mezon funksiyasi lambda funksiya ham bo'lishi mumkin. Agar faqat miqdori kamida 11 bo'lgan mahsulotlarni qidirmoqchi bo'lsak, quyidagini yozishimiz mumkin:

```python
for product in search(products, lambda t: t[2]>10):
    print(product)
```

<sample-output>

('banana', 5.95, 12)
('watermelon', 4.95, 22)

</sample-output>

</programming-exercise>
