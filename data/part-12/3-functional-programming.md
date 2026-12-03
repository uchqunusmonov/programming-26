---
path: '/part-12/3-functional-programming'
title: "Funksional dasturlash"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz funksional dasturlash (functional programming) nimani anglatishini bilib olasiz
- Siz `map`, `reduce` va `filter` funksiyalaridan (function) o'z dasturlaringizda foydalana olasiz

</text-box>

Funksional dasturlash _dasturlash paradigmasi_ (programming paradigm) bo'lib, u dastur holatidagi o'zgarishlardan iloji boricha qochadi. O'zgaruvchilardan (variable) odatda qochiladi. Buning o'rniga dasturning asosini funksiya chaqiruvlari zanjirlari tashkil qiladi.

Lambda ifodalari (lambda expression) va turli xil comprehension-lar funksional dasturlash uslubida keng tarqalgan texnikalar hisoblanadi, chunki ular ma'lumotlarni o'zgaruvchilarda saqlamasdan qayta ishlashga imkon beradi, shunda dastur holati o'zgarmaydi. Masalan, lambda ifodasi barcha maqsadlarda funksiyaning o'zi, lekin biz unga nomlangan havolani biror joyda saqlashimiz shart emas.

Yuqorida aytilganidek, funksional dasturlash dasturlash paradigmasi, ya'ni dasturlash uslubidir. Turli dasturlash paradigmalari ko'p, va ularning ba'zilariga biz allaqachon duch kelganmiz:

* imperativ dasturlash (imperative programming), bunda dastur tartib bilan bajariladigan buyruqlar ketma-ketligidan iborat
* protsedurali dasturlash (procedural programming), bunda dastur protseduralar yoki quyi dasturlarga guruhlanadi
* obyektga yo'naltirilgan dasturlash (object-oriented programming), bunda dastur va uning holati sinflarda (class) ta'riflangan obyektlarda (object) saqlanadi.

Turli paradigmalar orasidagi chegaralar haqida turlicha fikrlar bor, masalan, ba'zilar imperativ va protsedurali dasturlash bir xil narsani anglatadi deb hisoblasa, boshqalar imperativ dasturlashni protsedurali va obyektga yo'naltirilgan dasturlashni qamrab oladigan umumiy atama deb biladi. Atamalar va bo'linishlar unchalik muhim emas, shuningdek, qat'iy ravishda bir paradigmaga yopishib olish ham muhim emas, lekin bunday turli yondashuvlar mavjudligini tushunish muhim, chunki ular dasturchilar qiladigan tanlovlarga ta'sir qiladi.

Ko'plab dasturlash tillari u yoki bu dasturlash paradigmasini hisobga olib yaratilgan, lekin Python ancha ko'p qirrali dasturlash tili bo'lib, hatto bitta dastur ichida ham bir nechta turli dasturlash paradigmalariga amal qilishga imkon beradi. Bu bizga har bir muammoni hal qilish uchun eng samarali va tushunarli usulni tanlash imkonini beradi.

Keling, Python taqdim etadigan ba'zi funksional dasturlash vositalarini ko'rib chiqaylik.

## map

`map` funksiyasi iteratsiya qilinadigan ketma-ketlikdagi har bir element ustida qandaydir amalni bajaradi. Bu comprehension-ning ta'siriga juda o'xshab eshitiladi, lekin sintaksis boshqacha.

Faraz qilaylik, bizda satrlar (string) ro'yxati (list) bor va uni butun sonlar (integer) ro'yxatiga aylantirmoqchimiz:

```python
str_list = ["123","-10", "23", "98", "0", "-110"]

integers = map(lambda x : int(x), str_list)

print(integers) # this tells us the type of object we're dealing with

for number in integers:
    print(number)
```

<sample-output>

<map object at 0x0000021A4BFA9A90>
123
-10
23
98
0
-110

</sample-output>

`map` funksiyasining umumiy sintaksisi

`map(<function>, <series>)`

bu yerda `function` biz `series` dagi har bir element ustida bajarmoqchi bo'lgan amal.

`map` funksiyasi `map` turidagi obyektni qaytaradi, u iteratsiya qilinadigan va ro'yxatga aylantirilishi mumkin:

```python
def capitalize(my_string: str):
    first = my_string[0]
    first = first.upper()
    return first + my_string[1:]

test_list = ["first", "second", "third", "fourth"]

capitalized = map(capitalize, test_list)

capitalized_list = list(capitalized)
print(capitalized_list)
```

<sample-output>

['First', 'Second', 'Third', 'Fourth']

</sample-output>

Yuqoridagi misollardan ko'rinib turibdiki, `map` funksiyasi ham anonim lambda funksiyasini, ham `def` kalit so'zi bilan ta'riflangan nomlangan funksiyani qabul qiladi.

Xuddi shu natijaga list comprehension bilan ham erishishimiz mumkin edi:

```python
def capitalize(my_string: str):
    first = my_string[0]
    first = first.upper()
    return first + my_string[1:]

test_list = ["first", "second", "third", "fourth"]

capitalized_list = [capitalize(item) for item in test_list]
print(capitalized_list)
```

...yoki asl ro'yxat bo'ylab `for` loop (sikl) bilan o'tib, qayta ishlangan elementlarni `append` metodi (method) bilan yangi ro'yxatda saqlashimiz mumkin edi. Odatda dasturlashda har bir muammoning ko'plab turli yechimlari bor. Mutlaqo to'g'ri yoki noto'g'ri javoblar kamdan-kam bo'ladi. Ko'plab turli yondashuvlarni bilish har bir vaziyat uchun eng mosini yoki o'z didingizga eng ko'p mos keladiganini tanlashga yordam beradi.

Shuni ta'kidlash joizki, `map` funksiyasi ro'yxatni emas, balki map turidagi _iterator_ obyektini qaytaradi. Iterator ko'p jihatdan ro'yxatga o'xshab ishlaydi, lekin istisnolar bor, buni quyidagi misolda ko'rish mumkin:

```python
def capitalize(my_string: str):
    first = my_string[0]
    first = first.upper()
    return first + my_string[1:]

test_list = ["first", "second", "third", "fourth"]

# store the return value from the map function
capitalized = map(capitalize, test_list)

for word in capitalized:
  print(word)

print("print the same again:")
for word in capitalized:
  print(word)
```

Bu quyidagini chop etadi:

<sample-output>

First
Second
Third
Fourth
print the same again:

</sample-output>

Yuqorida biz `map` iterator-ining mazmunini ikki marta chop etishga urindik, lekin ikkinchi urinish hech narsa chop etmadi. Sababi shuki, `map` iterator, uni `for` siklida bir marta o'tib chiqish uni "tugatadi", xuddi generator maksimal qiymatiga yetgandan keyin tugagani kabi. Iterator-dagi elementlar `for` sikli bilan aylanib chiqilgandan keyin, o'tish uchun hech narsa qolmaydi.

Agar `map` iterator-ining mazmunini bir martadan ko'proq aylanib chiqish kerak bo'lsa, masalan, map-ni ro'yxatga aylantirishingiz mumkin:

```python
test_list = ["first", "second", "third", "fourth"]

# convert the return value of the map function into a list
capitalized = list(map(capitalize, test_list))

for word in capitalized:
  print(word)

print("print the same again:")
for word in capitalized:
  print(word)
```

<sample-output>

First
Second
Third
Fourth
print the same again:
First
Second
Third
Fourth

</sample-output>

## map funksiyasi va o'z sinflaringiz

Tabiiyki, o'z sinflaringiz nusxalarini (instance) ham `map` funksiyasi bilan qayta ishlashingiz mumkin. Hech qanday maxsus hiyla yo'q, buni quyidagi misolda ko'rishingiz mumkin:

```python
class BankAccount:
    def __init__(self, account_number: str, name: str, balance: float):
        self.__account_number = account_number
        self.name = name
        self.__balance = balance

    def deposit(self, amount: float):
        if amount > 0:
            self.__balance += amount

    def get_balance(self):
        return self.__balance

a1 = BankAccount("123456", "Randy Riches", 5000)
a2 = BankAccount("12321", "Paul Pauper", 1)
a3 = BankAccount("223344", "Mary Millionaire ", 1000000)

accounts = [a1, a2, a3]

clients = map(lambda t: t.name, accounts)
for name in clients:
  print(name)

balances = map(lambda t: t.get_balance(), accounts)
for balance in balances:
  print(balance)
```

<sample-output>

Randy Riches
Paul Pauper
Mary Millionaire
5000
1
1000000

</sample-output>

Bu yerda avval hisob egalarining ismlarini `map` funksiyasi bilan to'playmiz. Har bir BankAccount obyektidan `name` atributining (attribute) qiymatini olish uchun anonim lambda funksiyasidan foydalaniladi:

```python
clients = map(lambda t: t.name, accounts)
```

Xuddi shunday, har bir BankAccount balansi ham to'planadi. Lambda funksiyasi biroz boshqacha ko'rinadi, chunki balans to'g'ridan-to'g'ri atributdan emas, metod chaqiruvi orqali olinadi:

```python
balances = map(lambda t: t.get_balance(), accounts)
```

<programming-exercise name="Urinilgan kurslar" tmcname='part12-11_attempted_courses'>

Mashq shablonida `CourseAttempt` sinfining ta'rifi bor. U quyidagicha ishlaydi:

```python
attempt = CourseAttempt("Peter Python", "Introduction to Programming", 5)
print(attempt.student_name)
print(attempt.course_name)
print(attempt.grade)
print(attempt)
```

<sample-output>

Peter Python
Introduction to Programming
5
Peter Python, grade for the course Introduction to Programming 5

</sample-output>

## Talabalar ismlari

Iltimos, CourseAttempt obyektlari ro'yxatini argument sifatida qabul qiladigan `names_of_students(attempts: list)` nomli funksiya yozing. Funksiya kursga urinib ko'rgan talabalarning ismlaridan iborat yangi ro'yxatni qaytarishi kerak.

```python
s1 = CourseAttempt("Peter Python", "Introduction to Programming", 3)
s2 = CourseAttempt("Olivia C. Objective", "Introduction to Programming", 5)
s3 = CourseAttempt("Peter Python", "Advanced Course in Programming", 2)

for name in names_of_students([s1, s2, s3]):
    print(name)
```

<sample-output>

Peter Python
Olivia C. Objective
Peter Python

</sample-output>

Iltimos, funksiyani `map` funksiyasi yordamida amalga oshiring.

## Kurslar

Iltimos, CourseAttempt obyektlari ro'yxatini argument sifatida qabul qiladigan `course_names(attempts: list)` nomli funksiya yozing. Funksiya asl ro'yxatdagi kurs nomlarini alifbo tartibida o'z ichiga olgan yangi ro'yxatni qaytarishi kerak. Har bir kurs nomi ro'yxatda faqat bir marta uchrashi kerak.

```python
s1 = CourseAttempt("Peter Python", "Introduction to Programming", 3)
s2 = CourseAttempt("Olivia C. Objective", "Introduction to Programming", 5)
s3 = CourseAttempt("Peter Python", "Advanced Course in Programming", 2)

for name in course_names([s1, s2, s3]):
    print(name)
```
<sample-output>

Advanced Course in Programming
Introduction to Programming

</sample-output>

Iltimos, funksiyani `map` funksiyasi yordamida amalga oshiring. Biroq buning o'zi, ehtimol, yetarli bo'lmaydi. Kurs nomlari noyob bo'lishini ta'minlash uchun sizga yana boshqa narsa ham kerak bo'ladi.

</programming-exercise>

## filter

Python-ning o'rnatilgan `filter` funksiyasi `map` funksiyasiga o'xshaydi, lekin nomidan ko'rinib turibdiki, u manbadagi barcha elementlarni olmaydi. Buning o'rniga u elementlarni argument sifatida uzatilgan mezon funksiyasi bilan filtrlaydi. Agar mezon funksiyasi `True` qaytarsa, element tanlanadi.

Keling, `filter` ishlatilgan misolni ko'raylik:

```python
integers = [1, 2, 3, 5, 6, 4, 9, 10, 14, 15]

even_numbers = filter(lambda number: number % 2 == 0, integers)

for number in even_numbers:
    print(number)
```

<sample-output>

2
6
4
10
14

</sample-output>

Agar buning o'rniga nomlangan funksiyadan foydalansak, yuqoridagi misol biroz tushunarliroq bo'lishi mumkin:

```python
def is_it_even(number: int):
    if number % 2 == 0:
        return True
    return False

integers = [1, 2, 3, 5, 6, 4, 9, 10, 14, 15]

even_numbers = filter(is_it_even, integers)

for number in even_numbers:
    print(number)
```

Bu ikkala dastur funksional jihatdan mutlaqo bir xil. Qaysi birini yaxshiroq yondashuv deb hisoblash ko'proq fikr masalasi.

Keling, filtrlashning yana bir misolini ko'raylik. Bu dastur baliqlarni modellashtiradi va faqat kamida 1000 gramm og'irlikdagilarini tanlaydi:

```python
class Fish:
    """ The class models a fish of a certain species and weight """
    def __init__(self, species: str, weight: int):
        self.species = species
        self.weight = weight

    def __repr__(self):
        return f"{self.species} ({self.weight} g.)"

if __name__ == "__main__":
    f1 = Fish("Pike", 1870)
    f2 = Fish("Perch", 763)
    f3 = Fish("Pike", 3410)
    f4 = Fish("Cod", 2449)
    f5 = Fish("Roach", 210)

    fishes = [f1, f2, f3, f4, f5]

    over_a_kilo = filter(lambda fish : fish.weight >= 1000, fishes)

    for fish in over_a_kilo:
        print(fish)
```

<sample-output>

Pike (1870 g.)
Pike (3410 g.)
Cod (2449 g.)

</sample-output>

Xuddi shunday list comprehension-dan foydalanib, bir xil natijaga erishishimiz mumkin edi:

```python
over_a_kilo = [fish for fish in fishes if fish.weight >= 1000]
```

## filter-ning qaytariladigan qiymati iterator hisoblanadi {#the-return-value-of-filter-is-an-iterator}

`filter` funksiyasi `map` funksiyasiga _iterator_ qaytarishi bilan ham o'xshaydi. `filter` bilan ayniqsa ehtiyot bo'lish kerak bo'lgan holatlar bor, chunki iterator-larni faqat bir marta aylanib chiqish mumkin. Shunday ekan, katta baliqlar to'plamini ikki marta chop etishga urinish siz o'ylagandek oddiy ishlamaydi:

```python
f1 = Fish("Pike", 1870)
f2 = Fish("Perch", 763)
f3 = Fish("Pike", 3410)
f4 = Fish("Cod", 2449)
f5 = Fish("Roach", 210)

fishes = [f1, f2, f3, f4, f5]

over_a_kilo = filter(lambda fish : fish.weight >= 1000, fishes)

for fish in over_a_kilo:
    print(fish)

print("print the same again:")

for Fish in over_a_kilo:
    print(Fish)
```

Bu quyidagini chop etadi:

<sample-output>

Pike (1870 g.)
Pike (3410 g.)
Cod (2449 g.)
print the same again:

</sample-output>

Agar `filter` iterator-ining mazmunini bir martadan ko'proq aylanib chiqish kerak bo'lsa, natijani ro'yxatga aylantirishingiz mumkin:

```python
fishes = [f1, f2, f3, f4, f5]

# convert the return value of the filter function into a list
over_a_kilo = list(filter(lambda fish : fish.weight >= 1000, fishes))
```

<programming-exercise name='Urinishlarni filtrlash' tmcname='part12-12_filtering_attempts'>

Ushbu mashqda biz `CourseAttempt` sinfi bilan davom etamiz.

## Qabul qilingan urinishlar

Iltimos, CourseAttempt obyektlari ro'yxatini argument sifatida qabul qiladigan `accepted(attempts: list)` nomli funksiya yozing. Funksiya asl ro'yxatdan faqat bahosi kamida 1 bo'lgan elementlarni o'z ichiga olgan CourseAttempt obyektlarining yangi ro'yxatini qaytarishi kerak.

```python
s1 = CourseAttempt("Peter Python", "Introduction to Programming", 3)
s2 = CourseAttempt("Olivia C. Objective", "Introduction to Programming", 5)
s3 = CourseAttempt("Peter Python", "Advanced Course in Programming", 0)

for attempt in accepted([s1, s2, s3]):
    print(attempt)
```

<sample-output>

Peter Python, grade for the course Introduction to Programming 3
Olivia C. Objective grade for the course Introduction to Programming 5

</sample-output>

Iltimos, funksiyani `filter` funksiyasi yordamida amalga oshiring.

## Baho bo'yicha urinishlar

Iltimos, CourseAttempt obyektlari ro'yxatini va butun sonni argument sifatida qabul qiladigan `attempts_with_grade(attempts: list, grade: int)` nomli funksiya yozing. Funksiya asl ro'yxatdan faqat bahosi ikkinchi argumentga mos keladigan CourseAttempt obyektlarini o'z ichiga olgan yangi ro'yxatni qaytarishi kerak.

```python
s1 = CourseAttempt("Peter Python", "Introduction to Programming", 3)
s2 = CourseAttempt("Olivia C. Objective", "Introduction to Programming", 5)
s3 = CourseAttempt("Peter Python", "Introduction to AI", 3)
s4 = CourseAttempt("Olivia C. Objective", "Data Structures and Algorithms", 3)

for attempt in attempts_with_grade([s1, s2, s3, s4], 3):
    print(attempt)
```

<sample-output>

Peter Python, grade for the course Introduction to Programming 3
Peter Python, grade for the course Introduction to AI 3
Olivia C. Objective, grade for the course Data Structures and Algorithms 3

</sample-output>

Iltimos, funksiyani `filter` funksiyasi yordamida amalga oshiring.

## Kursdan o'tgan talabalar

Iltimos, CourseAttempt obyektlari ro'yxatini va kurs nomini argument sifatida qabul qiladigan `passed_students(attempts: list, course: str)` nomli funksiya yozing. Funksiya kursdan o'tgan, ya'ni berilgan kurs bo'yicha bahosi 0 dan yuqori bo'lgan talabalarning ismlaridan iborat _alifbo tartibida saralangan_ ro'yxatni qaytarishi kerak.

```python
s1 = CourseAttempt("Peter Python", "Introduction to Programming", 3)
s2 = CourseAttempt("Olivia C. Objective", "Introduction to AI", 5)
s3 = CourseAttempt("Peter Python", "Introduction to AI", 0)
s4 = CourseAttempt("Jack Java", "Introduction to AI", 3)

for attempt in passed_students([s1, s2, s3, s4], "Introduction to AI"):
    print(attempt)
```

<sample-output>

Jack Java
Olivia C. Objective

</sample-output>

Iltimos, funksiyani `filter` va `map` funksiyalari yordamida amalga oshiring.

</programming-exercise>

## reduce

Funksional dasturlash tamoyillari bilan ushbu tanishuvdagi uchinchi asosiy funksiya `functools` modulidagi (module) `reduce` funksiyasidir. Nomidan ko'rinib turibdiki, uning maqsadi ketma-ketlikdagi elementlarni bitta qiymatga _kamaytirish_ (reduce) dir.

`reduce` funksiyasi amal va boshlang'ich qiymatdan boshlanadi. U berilgan amalni ketma-ketlikdagi har bir element ustida navbat bilan bajaradi, shunda qiymat har bir qadamda o'zgaradi. Barcha elementlar qayta ishlangandan so'ng, hosil bo'lgan qiymat qaytariladi.

Biz butun sonlar ro'yxatlarini yig'ishni avval turli usullar bilan bajarganmiz, lekin bu yerda `reduce` funksiyasi yordamidagi misol bor. `import` operatoriga (statement) e'tibor bering; Python 3 va undan yuqori versiyalarda `reduce` funksiyasiga kirish uchun bu zarur. Eski Python versiyalarida `import` operatori kerak emas edi, shuning uchun internetda uning o'rnisiz misollarga duch kelishingiz mumkin.

```python
from functools import reduce

my_list = [2, 3, 1, 5]

sum_of_numbers = reduce(lambda reduced_sum, item: reduced_sum + item, my_list, 0)

print(sum_of_numbers)
```

<sample-output>

11

</sample-output>

Keling, bu yerda nima sodir bo'layotganini batafsilroq ko'rib chiqaylik. `reduce` funksiyasi uchta argument qabul qiladi: funksiya, elementlar ketma-ketligi va boshlang'ich qiymat. Bu holda ketma-ketlik butun sonlar ro'yxati, va biz yig'indini hisoblayotganimiz uchun mos boshlang'ich qiymat nol.

Birinchi argument funksiya bo'lib, u har bir element ustida bajarmoqchi bo'lgan amalimizni ifodalaydi. Bu yerda funksiya anonim lambda funksiyasi:

```python
lambda reduced_sum, item: reduced_sum + item
```

Bu funksiya ikkita argument qabul qiladi: joriy kamaytirilgan qiymat va qayta ishlanish navbati kelgan element. Ular kamaytirilgan qiymat uchun yangi qiymatni hisoblashda ishlatiladi. Bu holda yangi qiymat eski qiymat va joriy elementning yig'indisi.

Agar lambda funksiyasi o'rniga oddiy nomlangan funksiyadan foydalansak, `reduce` funksiyasi aslida nima qilayotganini tushunish osonroq bo'lishi mumkin. Shunday qilib, foydali chop etishlarni ham qo'shishimiz mumkin:

```python
from functools import reduce

my_list = [2, 3, 1, 5]

# a helper function for reduce, adds one value to the current reduced sum
def sum_helper(reduced_sum, item):
  print(f"the reduced sum is now {reduced_sum}, next item is {item}")
  # the new reduced sum is the old sum + the next item
  return reduced_sum + item

sum_of_numbers = reduce(sum_helper, my_list, 0)

print(sum_of_numbers)
```

Dastur quyidagini chop etadi:

<sample-output>

the reduced sum is now 0, next item is 2
the reduced sum is now 2, next item is 3
the reduced sum is now 5, next item is 1
the reduced sum is now 6, next item is 5
11

</sample-output>

Avval funksiya qiymati 2 bo'lgan elementni qayta ishlaydi. Boshida kamaytirilgan yig'indi 0, bu `reduce` funksiyasiga uzatilgan boshlang'ich qiymat. Funksiya bu ikkalasining yig'indisini hisoblab qaytaradi: `0 + 2 = 2`.

Bu `reduce` funksiyasi ro'yxatdagi qiymati 3 bo'lgan keyingi elementni qayta ishlaganda `reduced_sum` da saqlanadigan qiymat. Funksiya bu ikkalasining yig'indisini hisoblab qaytaradi: `2 + 3 = 5`. Keyin bu natija navbatdagi elementni qayta ishlashda ishlatiladi va hokazo, va hokazo.

Yig'ish oddiy, chunki bu maqsad uchun hatto o'rnatilgan `sum` funksiyasi ham bor. Lekin ko'paytirish-chi? Kamaytirilgan ko'paytma yaratish uchun faqat kichik o'zgarishlar kerak:

```python
from functools import reduce

my_list = [2, 2, 4, 3, 5, 2]

product_of_list = reduce(lambda product, item: product * item, my_list, 1)

print(product_of_list)
```

<sample-output>

480

</sample-output>

Biz ko'paytirish bilan ishlayotganimiz uchun boshlang'ich qiymat nol emas. Buning o'rniga 1 dan foydalanamiz. Agar boshlang'ich qiymat sifatida 0 dan foydalansak nima bo'lardi?

Yuqorida biz asosan butun sonlar bilan ishladik, lekin `map`, `filter` va `reduce` ning hammasi har qanday turdagi obyektlar to'plamini qayta ishlay oladi.

Misol tariqasida, `reduce` yordamida bankdagi barcha hisoblar balanslarining umumiy yig'indisini hosil qilaylik:

```python
class BankAccount:
    def __init__(self, account_number: str, name: str, balance: float):
        self.__account_number = account_number
        self.name = name
        self.__balance = balance

    def deposit(self, amount: float):
        if amount > 0:
            self.__balance += amount

    def get_balance(self):
        return self.__balance

a1 = BankAccount("123456", "Randy Riches", 5000)
a2 = BankAccount("12321", "Paul Pauper", 1)
a3 = BankAccount("223344", "Mary Millionaire ", 1000000)

accounts = [a1, a2, a3]

from functools import reduce

def balance_sum_helper(balance_sum, account):
  return balance_sum + account.get_balance()

balances_total = reduce(balance_sum_helper, accounts, 0)

print("The total of the bank's balances:")
print(balances_total)
```

Bu dastur quyidagini chop etadi:

<sample-output>

The total of the bank's balances:
1005001

</sample-output>

`balance_sum_helper` funksiyasi har bir bank hisobining balansini `BankAccount` sinf ta'rifidagi shu maqsadga bag'ishlangan metod yordamida oladi:

```python
def balance_sum_helper(balance_sum, account):
  return balance_sum + account.get_balance()
```

<text-box variant='hint' name="Boshlang'ich qiymatsiz reduce">

`reduce` funksiyasiga har doim ham uchinchi argument uzatish shart emas. Masalan, yig'ish boshlang'ich qiymatsiz _ham_ xuddi shunday yaxshi ishlaydi:

```python
my_list = [2, 3, 1, 5]

sum_of_numbers = reduce(lambda reduced_sum, item: reduced_sum + item, my_list)

print(sum_of_numbers)
```

Agar boshlang'ich qiymat qoldirilsa, `reduce` ro'yxatdagi birinchi elementni boshlang'ich qiymat sifatida oladi va kamaytirishni ikkinchi elementdan boshlab davom ettiradi.

</text-box>

**Eslatma:** agar ketma-ketlikdagi elementlar mo'ljallangan kamaytirilgan natijadan boshqa turda bo'lsa, uchinchi argument majburiy. Bank hisoblari misoli boshlang'ich qiymatsiz ishlamaydi. Ya'ni, buni sinab ko'rish

```python
balances_total = reduce(balance_sum_helper, accounts)
```

xatoga (error) olib keladi:

```python
TypeError: unsupported operand type(s) for +: 'BankAccount' and 'int'
```

Yuqoridagi holatda `reduce` `balance_sum_helper` funksiyasini birinchi marta bajarishga urinayotganda, u ishlatadigan argumentlar _ro'yxatdagi dastlabki ikkita element_ bo'ladi, ularning ikkalasi ham BankAccount turida. Xususan, `balance_sum` parametriga (parameter) berilgan qiymat ro'yxatdagi birinchi element. `balance_sum_helper` funksiyasi unga butun son qiymatini qo'shishga urinadi, lekin BankAccount obyektiga to'g'ridan-to'g'ri butun son qo'shish qo'llab-quvvatlanmaydigan amal.

<programming-exercise name="O'quv kreditlari" tmcname='part12-13_credits'>

Ushbu mashqda biz `CourseAttempt` sinfining biroz o'zgartirilgan versiyasi bilan ishlaymiz. Talabaning ismi tushirib qoldirilgan, lekin kreditlar soni qo'shilgan. Sinf quyidagicha ishlaydi:

```python
attempt = CourseAttempt("Data Structures and Algorithms", 3, 10)
print(attempt)
print(attempt.course_name)
print(attempt.credits)
print(attempt.grade)
```

<sample-output>

Data Structures and Algorithms (10 cr) grade 3
Data Structures and Algorithms
10
3

</sample-output>

## Barcha kreditlar yig'indisi

Iltimos, kurs urinishlari ro'yxatini argument sifatida qabul qiladigan `sum_of_all_credits` nomli funksiyani amalga oshiring. Funksiya kurslar qamrab oladigan o'quv kreditlarining umumiy sonini yig'adi. U quyidagicha ishlashi kerak:

```python
s1 = CourseAttempt("Introduction to Programming", 5, 5)
s2 = CourseAttempt("Advanced Course in Programming", 4, 5)
s3 = CourseAttempt("Data Structures and Algorithms", 3, 10)
credit_sum = sum_of_all_credits([s1, s2, s3])
print(credit_sum)
```

<sample-output>

20

</sample-output>

Iltimos, funksiyani `reduce` funksiyasi yordamida amalga oshiring.

## O'tilgan kreditlar yig'indisi

Iltimos, kurs urinishlari ro'yxatini argument sifatida qabul qiladigan `sum_of_passed_credits` nomli funksiyani amalga oshiring. Funksiya bahosi 1 yoki undan yuqori bo'lgan kurs urinishlari uchun kreditlarni yig'adi. U quyidagicha ishlashi kerak:

```python
s1 = CourseAttempt("Introduction to Programming", 5, 5)
s2 = CourseAttempt("Advanced Course in Programming", 0, 4)
s3 = CourseAttempt("Data Structures and Algorithms", 3, 10)
credit_sum = sum_of_passed_credits([s1, s2, s3])
print(credit_sum)
```

<sample-output>

15

</sample-output>

Iltimos, funksiyani `reduce` va `filter` funksiyalari yordamida amalga oshiring.

## O'tilgan kurslar bo'yicha o'rtacha baho

Iltimos, kurs urinishlari ro'yxatini argument sifatida qabul qiladigan `average` nomli funksiyani amalga oshiring. Funksiya bahosi 1 yoki undan yuqori bo'lgan kurs urinishlari uchun o'rtacha bahoni hisoblaydi. U quyidagicha ishlashi kerak:

```python
s1 = CourseAttempt("Introduction to Programming", 5, 5)
s2 = CourseAttempt("Advanced Course in Programming", 0, 4)
s3 = CourseAttempt("Data Structures and Algorithms", 3, 10)
ag = average([s1, s2, s3])
print(ag)
```

<sample-output>

4.0

</sample-output>

Iltimos, funksiyani `reduce` va `filter` funksiyalari yordamida amalga oshiring. Eslatma: mashqda oddiy o'rtacha qiymat so'ralmoqda, o'rtacha vaznli qiymat emas.

Ushbu mashq ustida ishlayotganda [filter-ning qaytariladigan qiymati iterator ekani](/part-12/3-functional-programming#the-return-value-of-filter-is-an-iterator) esda tutishga arziydi.

</programming-exercise>
