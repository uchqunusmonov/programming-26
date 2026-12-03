---
path: '/part-11/4-more-recursion-examples'
title: "Rekursiya misollari haqida yana"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz binary tree-lar (ikkilik daraxtlar) va ularni qayta ishlash uchun ishlatiladigan ba'zi rekursiv algoritmlar (algorithm) bilan tanish bo'lasiz

</text-box>

Rekursiyaning haqiqiy afzalliklari iterativ yechimlarni yozish qiyin bo'lgan muammolarga duch kelganimizda namoyon bo'ladi. Masalan, _binary tree-larni_ ko'rib chiqaylik. Binary tree bu tarmoqlangan tuzilma bo'lib, unda tugunlar (node) bor va har bir tugunda tuzilma ko'pi bilan ikkita, o'z tugunlariga ega bola tarmoqqa bo'linadi. Binary tree shunday ko'rinishi mumkin (kompyuter fanlari ko'pincha tabiiy fanlarning bir tarmog'i deb hisoblanadi, lekin daraxtlar haqidagi tushunchamiz biroz teskari, buni o'zingiz sezasiz):

<img src="11_4_1_2.png">

Binary tree-larni hech bo'lmaganda nazariy jihatdan rekursiv tarzda qayta ishlash oson bo'lishi kerak: agar daraxtdagi har bir tugun ustida qandaydir amalni bajarmoqchi bo'lsak, algoritmimiz shunchaki quyidagilarni bajarishi kerak

1. Joriy tugunni qayta ishlash
2. Chap bola tugun uchun o'zini o'zi chaqirish 
3. O'ng bola tugun uchun o'zini o'zi chaqirish

<img src="11_4_2_2e.png">

Yuqoridagi rasmdan ko'rinib turibdiki, chap va o'ng "kichik daraxtlar" ikkalasi ham to'laqonli binary tree-lardir va rekursiv chaqiruvlardan tashqarida qoladigan yagona tugun ota tugundir, u 1-qadamda, funksiyani rekursiv chaqirishdan oldin qayta ishlanadi. Shunday qilib, funksiya bajarilishi tugaganda har bir tugunga aynan bir marta tashrif buyurilganiga ishonch hosil qilishimiz mumkin. 

Binary tree-ni aylanib chiqishning iterativ versiyasi ancha murakkabroq bo'lardi, chunki biz allaqachon tashrif buyurgan barcha tugunlarni qandaydir tarzda kuzatib borishimiz kerak bo'lardi. Xuddi shu tamoyillar faqat binary emas, barcha hisoblash daraxt tuzilmalari uchun to'g'ri.

Binary tree-ni Python kodida ham osongina modellashtirish mumkin. Bizga faqat bitta tugun uchun sinf (class) ta'rifini yozish kerak. Unda qiymat atributi (attribute) hamda chap va o'ng bola tugunlar uchun atributlar bor:

```python

class Node:
    """ The class represents a single node in a binary tree """
    def __init__(self, value, left_child:'Node' = None, right_child:'Node' = None):
        self.value = value
        self.left_child = left_child
        self.right_child = right_child
```

Endi quyidagi daraxtni modellashtirmoqchimiz deylik:

<img src="11_4_3.png">

Buni quyidagi kod bilan amalga oshirishimiz mumkin:

```python
if __name__ == "__main__":
    tree = Node(2)

    tree.left_child = Node(3)
    tree.left_child.left_child = Node(5)
    tree.left_child.right_child = Node(8)

    tree.right_child = Node(4)
    tree.right_child.right_child = Node(11)
```

## Rekursiv binary tree algoritmlari

Avval binary tree-dagi barcha tugunlarni birma-bir chop etadigan algoritmni ko'rib chiqaylik. Quyidagi misollarda biz yuqorida ta'riflangan binary tree bilan ishlaymiz.

Chop etish funksiyasiga argument binary tree-ning ildiz tuguni (root) hisoblanadi. Bu yuqoridagi rasmimizda eng tepada turgan tugun. Qolgan barcha tugunlar shu tugunning _bolalari_ hisoblanadi:

```python

def print_nodes(root: Node):
    print(root.value)

    if root.left_child is not None:
        print_nodes(root.left_child)

    if root.right_child is not None:
        print_nodes(root.right_child)

```

Funksiya argument sifatida uzatilgan tugunning qiymatini chop etadi, so'ngra tugunlar aniqlangan bo'lsa, chap va o'ng bola tugunlar uchun o'zini o'zi chaqiradi. Bu juda oddiy algoritm, lekin u daraxt hajmidan qat'i nazar, daraxtdagi barcha tugunlarni samarali va ishonchli aylanib chiqadi. Eng muhimi, hech bir tugunga ikki marta tashrif buyurilmaydi. Har bir qiymat faqat bir marta chop etiladi.

Agar yuqorida tasvirlangan binary tree-ning ildiz tuguni `tree` ni funksiyaga argument sifatida uzatsak, u quyidagini chop etadi

<sample-output>

2
3
5
8
4
11

</sample-output>

Chop etilgan tugunlar tartibidan ko'rinib turibdiki, algoritm avval daraxtning "chap oyog'i" bo'ylab eng pastgacha tushadi va u yerdan boshqa tugunlarni tartib bilan aylanib chiqadi.

Xuddi shunday, daraxt tugunlarida saqlangan barcha qiymatlar yig'indisini hisoblash uchun algoritm yozishimiz mumkin:

```python
def sum_of_nodes(root: Node):
    node_sum = root.value

    if root.left_child is not None:
        node_sum += sum_of_nodes(root.left_child)

    if root.right_child is not None:
        node_sum += sum_of_nodes(root.right_child)

    return node_sum
```

`node_sum` o'zgaruvchisi (variable) joriy tugunning qiymatiga teng qilib boshlang'ich qiymat oladi. So'ngra o'zgaruvchidagi qiymat chap va o'ng bola daraxtlarning tugun yig'indilariga rekursiv chaqiruvlar bilan oshiriladi (albatta, avval ularning mavjudligiga ishonch hosil qilinadi). Keyin bu natija qaytariladi

<programming-exercise name='Eng katta tugun' tmcname='part11-16_greatest_node'>

Iltimos, binary tree-ning ildiz tugunini argument sifatida qabul qiladigan `greatest_node(root: Node)` nomli funksiya yozing.

Funksiya daraxt ichidagi eng katta qiymatga ega tugunning qiymatini qaytarishi kerak. Daraxt rekursiv tarzda aylanib chiqilishi kerak.

Maslahat: yuqoridagi misoldagi `sum_of_nodes` funksiyasi qo'l kelishi mumkin.

Funksiya qanday ishlashi kerakligiga misol:

```python
if __name__ == "__main__":
    tree = Node(2)

    tree.left_child = Node(3)
    tree.left_child.left_child = Node(5)
    tree.left_child.right_child = Node(8)

    tree.right_child = Node(4)
    tree.right_child.right_child = Node(11)

    print(greatest_node(tree))
```

<sample-output>

11

</sample-output>

</programming-exercise>

## Saralangan binary tree

Binary tree tugunlar ma'lum bir tarzda saralangan bo'lganda ayniqsa foydali. Bu daraxtdagi tugunlarni topishni tez va samarali qiladi.

Quyidagicha saralangan daraxtni ko'rib chiqaylik: har bir tugunning chap bolasi tugunning o'zidan kichik, o'ng bolasi esa mos ravishda katta.

<img src="11_4_1_2.png">

Endi tugunlarni qidirish uchun rekursiv algoritm yozishimiz mumkin. G'oya oldingi bo'limdagi binary search-ga juda o'xshash: agar joriy tugun biz qidirayotgan tugun bo'lsa, `True` qaytaramiz. Aks holda chap yoki o'ng bola daraxt bilan rekursiv davom etamiz. Agar tugun aniqlanmagan bo'lsa, `False` qaytaramiz.

```python
def find_node(root: Node, value):
    if root is None:
        return False

    if value == root.value:
        return True

    if value > root.value:
        return find_node(root.right_child, value)

    return find_node(root.left_child, value)
```

<programming-exercise name="Boshliqlar va bo'ysunuvchilar" tmcname='part11-17_bosses_and_subordinates'>

`Employee` sinfi kompaniya xodimini modellashtiradi:

```python
class Employee:
    def __init__(self, name: str):
        self.name = name
        self.subordinates = []

    def add_subordinate(self, employee: 'Employee'):
        self.subordinates.append(employee)
```

Iltimos, har bir xodimning bo'ysunuvchilari sonini rekursiv tarzda sanaydigan `count_subordinates(employee: Employee)` nomli funksiya yozing.

Funksiyaning ishlashiga misol:

```python
if __name__ == "__main__":
    t1 = Employee("Sally")
    t2 = Employee("Eric")
    t3 = Employee("Matthew")
    t4 = Employee("Emily")
    t5 = Employee("Adele")
    t6 = Employee("Claire")
    t1.add_subordinate(t4)
    t1.add_subordinate(t6)
    t4.add_subordinate(t2)
    t4.add_subordinate(t3)
    t4.add_subordinate(t5)
    print(count_subordinates(t1))
    print(count_subordinates(t4))
    print(count_subordinates(t5))
```

<sample-output>

5
3
0

</sample-output>

</programming-exercise>

## Rekursiyadan oldingi davrlarga qaytish

Materialning ushbu qismini obyektga yo'naltirilgan dasturlash tamoyillariga qaratilgan sal kattaroq mashq bilan yakunlaymiz. Biz ushbu mashqlar turkumida rekursiyadan foydalanishni tavsiya etmaymiz, ammo list comprehension texnikalari qo'l keladi.

<programming-exercise name='OrderBook' tmcname='part11-18_order_book'>

Ushbu mashqda siz ikkita turli sinf yozasiz, ular o'z navbatida keyingi mashqning, ya'ni interaktiv ilova yozadigan mashqning asosini tashkil qiladi.

## Task

Iltimos, dasturiy ta'minot kompaniyasining vazifalar ro'yxatidagi bitta vazifani modellashtiradigan `Task` nomli sinf yozing. Vazifalarda quyidagilar bor
- tavsif
- vazifani bajarish uchun zarur soatlar baholanishi
- vazifaga tayinlangan dasturchining ismi
- vazifa tugallangani yoki tugallanmaganini kuzatish uchun maydon
- noyob identifikator

Sinf quyidagicha ishlatiladi:

```python
t1 = Task("program hello world", "Eric", 3)
print(t1.id, t1.description, t1.programmer, t1.workload)
print(t1)
print(t1.is_finished())
t1.mark_finished()
print(t1)
print(t1.is_finished())
t2 = Task("program webstore", "Adele", 10)
t3 = Task("program mobile app for workload accounting", "Eric", 25)
print(t2)
print(t3)
```

<sample-output>

1 program hello world Eric 3
1: program hello world (3 hours), programmer Eric NOT FINISHED
False
1: program hello world (3 hours), programmer Eric FINISHED
True
2: program webstore (10 hours), programmer Adele NOT FINISHED
3: program mobile app for workload accounting (25 hours), programmer Eric NOT FINISHED

</sample-output>

Ba'zi izohlar:
- vazifa holatini (tugallangan yoki hali tugallanmagan) mantiqiy qiymat (boolean) qaytaradigan `is_finished(self)` funksiyasi bilan tekshirish mumkin
- vazifa yaratilganda u tugallanmagan bo'ladi
- vazifa `mark_finished(self)` metodini (method) chaqirish orqali tugallangan deb belgilanadi
- vazifaning id-si 1 dan boshlanadigan tartib raqami. Birinchi vazifaning id-si 1, ikkinchisiniki 2 va hokazo.

**Maslahat**: `id` ni [sinf o'zgaruvchisi](/part-9/5-class-attributes#class-variables) sifatida amalga oshirish mumkin.

## OrderBook

Iltimos, dasturiy ta'minot kompaniyasiga buyurtma qilingan barcha vazifalarni yig'adigan `OrderBook` nomli sinf yozing. Vazifalar siz hozirgina yozgan `Task` sinfi bilan modellashtirilishi kerak.

OrderBook-ning asosiy versiyasi quyidagicha ishlatiladi:

```python
orders = OrderBook()
orders.add_order("program webstore", "Adele", 10)
orders.add_order("program mobile app for workload accounting", "Eric", 25)
orders.add_order("program app for practising mathematics", "Adele", 100)

for order in orders.all_orders():
    print(order)

print()

for programmer in orders.programmers():
    print(programmer)
```

<sample-output>

1: program webstore (10 hours), programmer Adele NOT FINISHED
2: program mobile app for workload accounting (25 hours), programmer Eric NOT FINISHED
3: program app for practising mathematics (100 hours), programmer Adele NOT FINISHED

Adele
Eric

</sample-output>

Ushbu bosqichda sizning `OrderBook` sinfingiz uchta metod taqdim etishi kerak:
- `add_order(self, description, programmer, workload)` OrderBook-ga yangi buyurtma qo'shadi. OrderBook buyurtmalarni ichki tarzda `Task` obyektlari (object) sifatida saqlaydi. Eslatma: metod aynan ko'rsatilgan argumentlarni qabul qilishi kerak, aks holda avtomatik testlar to'g'ri ishlamaydi.
- `all_orders(self)` OrderBook-da saqlangan barcha vazifalar ro'yxatini (list) qaytaradi
- `programmers(self)` OrderBook-da vazifalari saqlangan barcha dasturchilarning ismlari ro'yxatini qaytaradi. Ro'yxat har bir dasturchini faqat bir marta o'z ichiga olishi kerak

**Maslahat:** takrorlanishlarni olib tashlashning oson usuli ro'yxatni dastlab [to'plam (set)](https://docs.python.org/3.8/library/stdtypes.html#set) sifatida qayta ishlashdir. To'plam bu har bir noyob element faqat bir marta uchraydigan elementlar majmuasi. `set` keyin yana ro'yxatga aylantirilishi mumkin va shunda har bir element endi noyob ekaniga ishonch hosil qilamiz:

```python
my_list = [1,1,3,6,4,1,3]
my_list2 = list(set(my_list))
print(my_list)
print(my_list2)
```

<sample-output>

[1, 1, 3, 6, 4, 1, 3]
[1, 3, 4, 6]

</sample-output>

## OrderBook uchun yana bir nechta imkoniyat

Iltimos, `OrderBook` sinfingizga yana uchta metod yozing.

`mark_finished(self, id: int)` metodi vazifaning id-sini argument sifatida qabul qiladi va tegishli vazifani tugallangan deb belgilaydi:

```python
orders = OrderBook()
orders.add_order("program webstore", "Adele", 10)
orders.add_order("program mobile app for workload accounting", "Eric", 25)
orders.add_order("program app for practising mathematics", "Adele", 100)

orders.mark_finished(1)
orders.mark_finished(2)

for order in orders.all_orders():
    print(order)
```

<sample-output>

1: program webstore (10 hours), programmer Adele FINISHED
2: program mobile app for workload accounting (25 hours), programmer Eric FINISHED
3: program app for practising mathematics (100 hours), programmer Adele NOT FINISHED

</sample-output>

Agar berilgan id-ga ega vazifa bo'lmasa, metod `ValueError` exception (istisno) ko'tarishi kerak. Istisnolarni ko'tarish haqida eslatma kerak bo'lsa, iltimos, [6-qismga](/part-6/3-errors#raising-exceptions) qarang.

`finished_orders(self)` va `unfinished_orders(self)` metodlari kutilganidek ishlaydi: ikkalasi ham OrderBook-dan tegishli vazifalarni o'z ichiga olgan ro'yxatni qaytaradi.

## OrderBook uchun yakuniy ishlov

Iltimos, `OrderBook` sinfingizga oxirgi metodni yozing: `status_of_programmer(self, programmer: str)` _tuple_ (kortej) qaytaradi. Kortej dasturchiga tayinlangan tugallangan va tugallanmagan vazifalar sonini, shuningdek ikkala toifadagi taxminiy soatlarni o'z ichiga olishi kerak.

```python
orders = OrderBook()
orders.add_order("program webstore", "Adele", 10)
orders.add_order("program mobile app for workload accounting", "Adele", 25)
orders.add_order("program app for practising mathematics", "Adele", 100)
orders.add_order("program the next facebook", "Eric", 1000)

orders.mark_finished(1)
orders.mark_finished(2)

status = orders.status_of_programmer("Adele")
print(status)
```

<sample-output>

(2, 1, 35, 100)

</sample-output>

Kortejdagi birinchi element _tugallangan_ vazifalar soni, ikkinchi element esa _tugallanmagan_ vazifalar soni. Uchinchi va to'rtinchi elementlar mos ravishda tugallangan va tugallanmagan vazifalar uchun ish hajmi baholarining yig'indilari.

Agar berilgan ismli dasturchi bo'lmasa, metod `ValueError` exception ko'tarishi kerak.

</programming-exercise>

<programming-exercise name='Buyurtmalar kitobi ilovasi' tmcname='part11-19_order_book_application'>

Ushbu mashqda siz dasturiy ta'minot kompaniyasiga buyurtma qilingan vazifalarni boshqarish uchun interaktiv ilova yaratasiz. Amalga oshirish butunlay sizning ixtiyoringizda, lekin ilovangizda oldingi mashqdagi qurilish bloklaridan foydalanishingiz mumkin. [10-qismning oxirgi bo'limidagi](/part-10/4-application-development) misollar ham foydali bo'lishi mumkin.

## Xatolarni qayta ishlamasdan

Ilova _aynan_ quyidagicha ishlashi kerak:

<sample-output>

commands:
0 exit
1 add order
2 list finished tasks
3 list unfinished tasks
4 mark task as finished
5 programmers
6 status of programmer

command: **1**
description: **program the next facebook**
programmer and workload estimate: **jonah 1000**
added!

command: **1**
description: **program mobile app for workload accounting**
programmer and workload estimate: **eric 25**
added!

command: **1**
description: **program an app for music theory revision**
programmer and workload estimate: **nina 12**
added!

command: **1**
description: **program the next twitter**
programmer and workload estimate: **jonah 55**
added!

command: **2**
no finished tasks

command: **3**
1: program the next facebook (1000 hours), programmer jonah NOT FINISHED
2: program mobile app for workload accounting (25 hours), programmer eric NOT FINISHED
3: program an app for music theory revision (12 hours), programmer nina NOT FINISHED
4: program the next twitter (55 hours), programmer jonah NOT FINISHED

command: **4**
id: **2**
marked as finished

command: **4**
id: **4**
marked as finished

command: **2**
2: program mobile app for workload accounting (25 hours), programmer eric FINISHED
4: program the next twitter (55 hours), programmer jonah FINISHED

command: **3**
1: program the next facebook (1000 hours), programmer jonah NOT FINISHED
3: program an app for music theory revision (12 hours), programmer nina NOT FINISHED

command: **5**
jonah
eric
nina

command: **6**
programmer: **jonah**
tasks: finished 1 not finished 1, hours: done 55 scheduled 1000

</sample-output>

Birinchi mashq balli barcha foydalanuvchi kiritishlari (input) to'g'ri bo'lganda ishlaydigan ilova uchun beriladi.

## Foydalanuvchi kiritishidagi xatolarni qayta ishlash

Ushbu mashq uchun ikkinchi mashq ballini olish uchun ilovangiz noto'g'ri foydalanuvchi kiritishidan tiklana olishi kutiladi. Belgilangan formatga mos kelmaydigan har qanday kiritish _erroneous input_ xato xabarini chiqarishi va yangi buyruq so'raydigan siklning yana bir takrorlanishiga olib kelishi kerak:

<sample-output>

command: **1**
description: **program mobile app for workload accounting**
programmer and workload estimate: **eric xxx**
erroneous input

command: **1**
description: **program mobile app for workload accounting**
programmer and workload estimate: **eric**
erroneous input

command: **4**
id: **1000000**
erroneous input

command: **4**
id: **XXXX**
erroneous input

command: **6**
programmer: **unknownprogrammer**
erroneous input

</sample-output>

</programming-exercise>

Iltimos, kursning ushbu qismi bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="6f999303-e9b3-5aa1-b91f-72283853834b"></quiz>

