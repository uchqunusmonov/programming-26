---
path: '/part-11/1-list-comprehensions'
title: "List comprehension-lar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz list comprehension-lar (ro'yxat comprehension-lari) nima ekanini bilib olasiz
- Siz list comprehension-lardan yangi ro'yxatlar yaratish uchun foydalana olasiz

</text-box>

Dasturlash eng kuchli bo'ladigan holatlardan biri bu elementlar va hodisalar ketma-ketligini qayta ishlashdir. Kompyuterlar narsalarni takrorlashda juda yaxshi. Masalan, ushbu materialning oldingi qismlarida biz satr (string), ro'yxat (list) va lug'at (dictionary)lar ustida turli usullar bilan iteratsiya qilgan edik.

Faraz qilaylik, bizda butun sonlar (integer) ro'yxati bor va bizga xuddi shu elementlar satr formatida kerak. Bu vazifani bajarishning an'anaviy usuli quyidagicha ko'rinishi mumkin:

```python
numbers = [1, 2, 3, 6, 5, 4, 7]

strings = []
for number in numbers:
    strings.append(str(number))
```

## List comprehension-lar

Mavjud ro'yxatlardan yangi ro'yxatlar yaratishning yanada "pythonic" usuli ham bor. Ular _list comprehension_ (ro'yxat comprehension-i) deb ataladi.

G'oya shundan iboratki, ro'yxatning har bir elementiga nima qilish kerakligi tavsifi ham, natijani yangi ro'yxatga o'zlashtirish ham bitta qatorga sig'adi.

Yuqoridagi misolda ro'yxatning har bir elementi ustida bajarilgan amal juda oddiy edi: har bir butun son satrga aylantirildi. Keling, buni list comprehension yordamida amalga oshirilganda qanday ko'rinishini ko'raylik:

```python
numbers = [1, 2, 3, 6, 5, 4, 7]
strings = [str(number) for number in numbers]
```

Yuqoridagi ikkinchi qator an'anaviy iterativ yondashuvdagi ko'plab elementlarni o'z ichiga oladi, ammo sintaksis boshqacha. List comprehension operatorini umumlashtirishning bir usuli quyidagicha bo'lishi mumkin

`[<expression> for <item> in <series>]`

List comprehension atrofidagi kvadrat qavslar Python-ga natija yangi ro'yxat bo'lishi kerakligini bildiradi. Asl ro'yxatning har bir elementi birma-bir qayta ishlanadi va natija yangi ro'yxatda saqlanadi, xuddi yuqoridagi iterativ yondashuvdagi kabi. Natijada bizda asl ro'yxatdagi elementlar soniga aynan teng elementli yangi ro'yxat hosil bo'ladi va barcha elementlar bir xil tarzda qayta ishlangan bo'ladi.

(Eslatma: ushbu qismdagi rasmlarning asl nusxalari vaqtincha yo'qolgan, shu sababli ushbu qismdagi illyustratsiyalarda finlandcha so'zlar uchraydi. Biz buni tuzatish ustida ishlamoqdamiz.)

<img src="11_1_2.png">

List comprehension-lar ancha murakkab amallarni ham bajara oladi. Biz hisob-kitoblarni bajarishimiz mumkin, masalan, asl elementlarni o'nga ko'paytirish:

```python
numbers = list(range(1,10))
print(numbers)

numbers_multiplied = [number * 10 for number in numbers]
print(numbers_multiplied)
```

<sample-output>

[1, 2, 3, 4, 5, 6, 7, 8, 9]
[10, 20, 30, 40, 50, 60, 70, 80, 90]

</sample-output>

Aslida, list comprehension ichidagi expression (ifoda) istalgan Python ifodasi bo'lishi mumkin. Hatto o'zingiz yozgan funksiyalarni ham chaqirishingiz mumkin:

```python
def factorial(n: int):
    """ The function calculates the factorial n! for integers above zero """
    k = 1
    while n >= 2:
        k *= n
        n -= 1
    return k

if __name__ == "__main__":
    numbers = [5, 2, 4, 3, 0]
    factorials = [factorial(number) for number in numbers]
    print(factorials)
```

<sample-output>

[120, 2, 24, 6, 1]

</sample-output>

Tanish bo'lgan `for` loop (sikl) bilan xuddi shu jarayon quyidagicha ifodalanishi mumkin:

```python
def factorial(n: int):
    """ The function calculates the factorial n! for integers above zero """
    k = 1
    while n >= 2:
        k *= n
        n -= 1
    return k

if __name__ == "__main__":
    numbers = [5, 2, 4, 3, 0]
    factorials = []
    for number in numbers:
        factorials.append(factorial(number))
    print(factorials)
```

List comprehension-lar bir xil funksionallikni ixchamroq ifodalashga imkon beradi, odatda o'qilishi osonligini yo'qotmagan holda.

Biz list comprehension ifodasini funksiyadan to'g'ridan-to'g'ri qaytarishimiz ham mumkin. Agar sonlar ro'yxatlari uchun faktoriallar hosil qiluvchi funksiya kerak bo'lsa, buni juda ixcham tarzda amalga oshirish mumkin:

```python
def factorials(numbers: list):
    return [factorial(number) for number in numbers]
```

<programming-exercise name='Kvadrat ildizlar' tmcname='part11-01_square_roots'>

Iltimos, butun sonlar ro'yxatini argument sifatida qabul qiladigan `square_roots(numbers: list)` nomli funksiya yozing. Funksiya asl butun sonlarning kvadrat ildizlaridan iborat yangi ro'yxatni qaytarishi kerak. 

Python standart kutubxonasidagi [math](https://docs.python.org/3/library/math.html) moduli kvadrat ildizni hisoblash uchun mos funksiyani o'z ichiga oladi.

Funksiya list comprehension-dan foydalanishi kerak. Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Funksiya quyidagicha ishlashi kerak:

```python
lines = square_roots([1,2,3,4])
for line in lines:
    print(line)
```

<sample-output>

1.0
1.4142135623730951
1.7320508075688772
2.0

</sample-output>

</programming-exercise>

<programming-exercise name='Yulduzchalar qatorlari' tmcname='part11-02_rows_of_stars'>

Iltimos, butun sonlar ro'yxatini argument sifatida qabul qiladigan `rows_of_stars(numbers: list)` nomli funksiya yozing. Funksiya yulduzchalar qatorlaridan iborat yangi ro'yxatni qaytarishi kerak. Har bir qatorning uzunligi asl ro'yxatda xuddi shu indeksdagi butun songa mos kelishi kerak. Buning uchun funksiya list comprehension-dan foydalanishi kerak.

Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Funksiya quyidagicha ishlashi kerak:

```python
rows = rows_of_stars([1,2,3,4])
for row in rows:
    print(row)

print()

rows = rows_of_stars([4, 3, 2, 1, 10])
for row in rows:
    print(row)
```

<sample-output>

<pre>
*
**
***
****

****
***
**
*
**********
</pre>

</sample-output>

</programming-exercise>

<programming-exercise name='Eng yaxshi imtihon natijasi' tmcname='part11-03_best_exam_result'>

Mashq shablonida `ExamResult` sinf (class) ta'rifi mavjud. Sinfning quyidagi ochiq (public) atributlari bor:

* name
* grade1
* grade2
* grade3

Iltimos, ExamResult obyektlari (object) ro'yxatini argument sifatida qabul qiladigan `best_results(results: list)` nomli funksiya yozing.

Funksiya har bir ExamResult obyektidan faqat eng yaxshi natijani o'z ichiga olgan yangi ro'yxatni qaytarishi kerak. Funksiya buning uchun list comprehension-dan foydalanishi kerak.

Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Funksiya quyidagicha ishlashi kerak:

```python
result1 = ExamResult("Peter",5,3,4)
result2 = ExamResult("Pippa",3,4,1)
result3 = ExamResult("Paul",2,1,3)
results = [result1, result2, result3]
print(best_results(results))
```

<sample-output>

[5, 4, 3]

</sample-output>

</programming-exercise>

<programming-exercise name='Uzunliklar' tmcname='part11-04_lengths'>

Iltimos, butun sonlar ro'yxatlaridan iborat ro'yxatni argument sifatida qabul qiladigan `lengths(lists: list)` nomli funksiya yozing. Funksiya argument ro'yxati ichidagi ro'yxatlarning uzunliklarini o'z ichiga olgan yangi ro'yxatni qaytarishi kerak.

Funksiya buning uchun list comprehension-dan foydalanishi kerak. Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Funksiya quyidagicha ishlashi kerak:

```python
lists = [[1,2,3,4,5], [324, -1, 31, 7],[]]
print(lengths(lists))
```

<sample-output>

[5, 4, 0]

</sample-output>

</programming-exercise>

## Elementlarni filtrlash

Yuqoridagi misollarda barcha ro'yxatlarimiz list comprehension amalidan oldin ham, keyin ham bir xil uzunlikda qoldi. Har bir holatda asl ro'yxatdagi barcha elementlar yangi ro'yxat uchun asos bo'ldi. Ammo ba'zida bizga asl elementlarning faqat _ba'zilari_ kerak bo'ladi. Buni qanday amalga oshirish mumkin?

List comprehension ifodasi shartni (condition) ham qo'llab-quvvatlaydi, shunda biz elementlarni shartga qarshi tekshirib, faqat mos keladiganlarini tanlashimiz mumkin. Umumiy sintaksis quyidagicha:

`[<expression> for <item> in <series> if <Boolean expression>]`

Yuqoridagi ifoda bo'lim boshida keltirilgan umumiy shaklga o'xshaydi, faqat endi oxirida if operatori bor. Asl ro'yxatdan faqat Boolean ifodasi true bo'lgan elementlargina yangi ro'yxat uchun asos qilib olinadi.

Quyidagi misolda biz asl ro'yxatdagi barcha juft elementlarni yangi ro'yxat uchun tanlaymiz. Aslida, bu elementlar boshqa hech qanday qayta ishlanmaydi, ular yangi ro'yxatga o'z holicha o'zlashtiriladi:

```python
numbers = [1, 1, 2, 3, 4, 6, 4, 5, 7, 10, 12, 3]

even_items = [item for item in numbers if item % 2 == 0]
print(even_items)
```

<sample-output>

[2, 4, 6, 4, 10, 12]

</sample-output>

Yuqoridagi list comprehension ifodasidagi expression shunchaki `item`, ya'ni ro'yxatdagi elementlar ustida hech qanday amal bajarilmaydi. Ifoda avvalgi misollardagi kabi istalgan Python ifodasi bo'lishi mumkin. Masalan, quyidagi list comprehension ro'yxatdagi barcha juft elementlarni oladi, har birini o'nga ko'paytiradi va natijani yangi ro'yxatda saqlaydi:

```python
numbers = [1, 1, 2, 3, 4, 6, 4, 5, 7, 10, 12, 3]

even_items = [item * 10 for item in numbers if item % 2 == 0]
print(even_items)
```

<sample-output>

[20, 40, 60, 40, 100, 120]

</sample-output>

Tobora murakkabroq list comprehension-larga duch kelganingizda, avval shartni o'qib ko'rish foydali bo'lishi mumkin. Axir elementlar faqat tekshiruvdan o'tgandagina qayta ishlanadi, shuning uchun avval qaysi elementlar filtrlash bosqichidan o'tishini aniqlash ko'pincha mantiqan to'g'ri. Ba'zan list comprehension ifodasi asl ro'yxatdagi barcha elementlar uchun hatto mumkin ham bo'lmaydi.

Masalan, faktorial amali faqat manfiy bo'lmagan butun sonlar uchun aniqlangan. Agar ro'yxatda faqat nol yoki undan katta qiymatlar borligiga ishonch hosil qila olmasak, mazmunni avval yaratgan faktorial funksiyamizga uzatishdan oldin filtrlash kerak:

```python
def factorial(n: int):
    """ The function calculates the factorial n! for integers above zero """
    k = 1
    while n >= 2:
        k *= n
        n -= 1
    return k

if __name__ == "__main__":
    numbers = [-2, 3, -1, 4, -10, 5, 1]
    factorials = [factorial(number) for number in numbers if number >= 0]
    print(factorials)
```

<sample-output>

[6, 24, 120, 1]

</sample-output>

Eng birinchi list comprehension misolimizda, ya'ni butun sonlar satrlarga aylantirilganda ko'rganimizdek, yangi ro'yxatdagi elementlar asl ro'yxatdagi elementlar bilan bir xil turda bo'lishi shart emas. Yuqoridagi faktorial misolini davom ettirib, har bir asl elementdan va uning qayta ishlangan juftidan tuple (kortej) yaratib, ularni ro'yxatda saqlashimiz mumkin. Shu tariqa hozirgacha o'rganganlarimizning hammasi bitta list comprehension ifodasida birlashadi:

```python
def factorial(n: int):
    """ The function calculates the factorial n! for integers above zero """
    k = 1
    while n >= 2:
        k *= n
        n -= 1
    return k

if __name__ == "__main__":
    numbers = [-2, 3, 2, 1, 4, -10, 5, 1, 6]
    # the variable name abbreviated here so that this would be easier to read
    factorials = [(n, factorial(n)) for n in numbers if n > 0 and n % 2 == 0]
    print(factorials)
```

<sample-output>

[(2, 2), (4, 24), (6, 720)]

</sample-output>

Yuqoridagi misolni tahlil qilsak, bizda `n > 0 and n % 2 == 0` Boolean ifodasi bor. Bu asl ro'yxatdan keyingi qayta ishlash uchun faqat ham musbat, ham ikkiga bo'linadigan elementlar qabul qilinishini bildiradi. 

Keyin bu musbat juft sonlarning har biri navbat bilan `(n, factorial(n))` formatiga qayta ishlanadi. Bu tuple bo'lib, uning birinchi elementi sonning o'zi, ikkinchisi esa faktorial funksiyasi qaytargan natijadir.

<programming-exercise name='Kichiklarini olib tashlash' tmcname='part11-05_remove_smaller_than'>

Iltimos, butun sonlar ro'yxatini va chegara qiymatni (u ham butun son formatida) argument sifatida qabul qiladigan `remove_smaller_than(numbers: list, limit: int)` nomli funksiya yozing.

Funksiya list comprehension-dan foydalanib, chegara qiymatdan kichik qiymatlarsiz yangi ro'yxat hosil qilishi kerak.

Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Funksiyadan foydalanishga misol:

```python
numbers = [1,65, 32, -6, 9, 11]
print(remove_smaller_than(numbers, 10))

print(remove_smaller_than([-4, 7, 8, -100], 0))
```

<sample-output>

[65, 32, 11]
[7, 8]

</sample-output>

</programming-exercise>

<programming-exercise name='Unli harf bilan boshlanuvchilar' tmcname='part11-06_begin_with_vowel'>

Iltimos, satrlar ro'yxatini argument sifatida qabul qiladigan `begin_with_vowel(words: list)` nomli funksiya yozing.

Funksiya list comprehension texnikasidan foydalanib, asl ro'yxatdagi faqat unli harf (a, e, i, o, u) bilan boshlanadigan so'zlarni o'z ichiga olgan yangi ro'yxat yaratib, uni qaytarishi kerak. Kichik va katta harflarning ikkalasi ham qabul qilinishi kerak.

Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Funksiyadan foydalanishga misol:

```python
word_list = ["automobile","motorbike","Animal","cat","Dog","APPLE","orange"]
for vowelled in begin_with_vowel(word_list):
    print(vowelled)
```

<sample-output>

automobile
Animal
APPLE
orange

</sample-output>

</programming-exercise>

## List comprehension-lar bilan muqobil bajarilish

Ko'pincha shartli operator (conditional statement) bo'lganda biz `else` tarmog'ini ham qo'shamiz. List comprehension-larda shartlardan foydalanish mumkin bo'lgani uchun, else tarmog'i ham list comprehension-lar bilan mavjud. List comprehension-lar bilan ishlatiladigan shartning umumiy sintaksisi quyidagicha ko'rinadi:

`<expression 1> if <condition> else <expression 2>`

Biz bunday bir qatorli shartlar yoki ternary operator-larga (ternar operatorlar) [7-qismda](/part-7/6-more-features) allaqachon duch kelgan edik. Yuqoridagi ifoda shart true yoki false ekaniga qarab `expression 1` yoki `expression 2` ga baholanadi.

Mavzuni eslatish uchun, agar ikki sondan kattasini chop etish kerak bo'lsa va faqat bitta print operatoridan foydalanmoqchi bo'lsak, hammasini bir qatorga sig'dirishimiz mumkin:

```python
number1 = int(input("Type in number 1:"))
number2 = int(input("Type in number 2:"))
print (number1 if number1 > number2 else number2)
```

Ternary operator sintaksisini list comprehension ifodasi bilan birlashtirsak, quyidagi umumiy tuzilma hosil bo'ladi:

`[<expression 1> if <condition> else <expression 2> for <item> in <series>]`

Bu biroz chalkash ko'rinishi mumkin, chunki shartli tuzilma endi haqiqiy list comprehension qismidan oldin keladi. Sintaksis hozircha shunday belgilangan. Agar `else` tarmog'i ham bo'lsa, shart birinchi keladi. Agar faqat `if` bo'lsa, u oxirga qo'yiladi. Ularni almashtirib ko'rib, nima bo'lishini sinab ko'rishingiz mumkin.

else operatorini qo'shish asl ro'yxatdagi har bir elementni yana qayta ishlashimizni bildiradi. Shart true yoki false ekaniga qarab, ro'yxatdagi har bir element ustida `expression 1` yoki `expression 2` bajariladi.

Quyidagi misol ro'yxatdagi elementlar nol yoki undan katta ekanini tekshiradi. Bunday elementlar o'z holicha qabul qilinadi, lekin barcha manfiy elementlar ishorasi manfiydan musbatga o'zgarishi uchun teskari ishoraga almashtiriladi. Natijada asl ro'yxatdagi elementlarning absolyut qiymatlaridan iborat ro'yxat hosil bo'ladi.

```python
numbers = [1, -3, 45, -110, 2, 9, -11]
abs_vals = [number if number >= 0 else -number for number in numbers]
print(abs_vals)
```

<sample-output>

[1, 3, 45, 110, 2, 9, 11]

</sample-output>

Yuqorida nima bo'layotganini takrorlasak: agar `number >= 0` sharti true bo'lsa, element `number` ifodasidan o'tadi va natija elementning o'zi bo'ladi. Agar shart false bo'lsa, element `-number` ifodasidan o'tadi va qiymati musbat bo'lib qoladi.

Quyidagi misolda bizda `string_lengths` funksiyasi bor. U ro'yxatni argument sifatida qabul qiladi va asl ro'yxatdagi barcha satrlarning uzunliklaridan iborat boshqa ro'yxatni qaytaradi. Biroq bu funksiya har qanday turdagi ro'yxat elementlari bilan ishlay oladi. Agar element satr bo'lsa, uning uzunligini hisoblaydi. Agar element boshqa narsa bo'lsa, qaytariladigan ro'yxatga -1 qo'shadi.

```python
def string_lengths(my_list: list):
    """ The function returns the lengths of strings in a new list """
    return [len(item) if type(item) == str else -1 for item in my_list]

if __name__ == "__main__":
    test_list = ["hi", 3, True, "there", -123.344, "toodlepip", 2, False]
    lengths = string_lengths(test_list)
    print(lengths)
```

<sample-output>

[2, -1, -1, 5, -1, 9, -1, -1]

</sample-output>


<programming-exercise name='Lotereya raqamlari' tmcname='part11-07_lottery_numbers'>

## LotteryNumbers moslashtirildi

Iltimos, konstruktor (constructor) argumentlari sifatida hafta raqamini (butun son) va yettita butun sondan iborat ro'yxatni qabul qiladigan `LotteryNumbers` nomli sinf yozing. Ro'yxat berilgan hafta uchun to'g'ri lotereya raqamlarini o'z ichiga olishi kerak. 

Shuningdek, butun sonlar ro'yxatini argument sifatida qabul qiladigan `number_of_hits(numbers: list)` nomli metod (method) yozing. Metod parametr ro'yxatidagi to'g'ri qiymatlar sonini qaytaradi.

Metod buning uchun list comprehension-dan foydalanishi kerak. Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Sinf va funksiyadan qanday foydalanilishiga misol:

```python
week5 = LotteryNumbers(5, [1,2,3,4,5,6,7])
my_numbers = [1,4,7,11,13,19,24]

print(week5.number_of_hits(my_numbers))
```

<sample-output>

3

</sample-output>

## LotteryNumbers joyida moslashtirildi

Iltimos, yettita butun sondan iborat ro'yxatni argument sifatida qabul qilib, yettita butun sondan iborat yangi ro'yxatni qaytaradigan `hits_in_place(numbers)` nomli metod yozing. Yangi ro'yxat faqat asl ro'yxatdagi haftaning to'g'ri raqamlariga mos keladigan elementlarni o'z ichiga oladi. Ular asl ro'yxatdagi indekslarida (index) qolishi kerak. Qolgan indekslar `-1` qiymati bilan to'ldirilishi kerak.

Metod buning uchun list comprehension-dan foydalanishi kerak. Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Iltimos, quyidagi misolga e'tibor bering:

```python
week8 = LotteryNumbers(8, [1,2,3,10,20,30,33])
my_numbers = [1,4,7,10,11,20,30]

print(week8.hits_in_place(my_numbers))
```

<sample-output>

[1, -1, -1, 10, -1, 20, 30]

</sample-output>

</programming-exercise>
