---
path: '/part-7/6-more-features'
title: "Python'ning qo'shimcha imkoniyatlari"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz Python'ning yana ba'zi imkoniyatlari bilan tanish bo'lasiz

</text-box>

Ushbu kursni yakunlash uchun bu yerda turli foydali Python imkoniyatlarini topasiz.

## Bir qatorli shartlar

Quyidagi ikkita statement (operator) aynan bir xil natija beradi:

```python
if x%2 == 0:
    print("even")
else:
    print("odd")
```

```python
print("even" if x%2 == 0 else "odd")
```

Ikkinchi misolda bizda bir qatorli conditional expression (shartli ifoda) bor: `a if [condition] else b`. Bu ifodaning qiymati shart rost bo'lsa `a` ga, yolg'on bo'lsa `b` ga teng bo'ladi. Bu tuzilma ba'zan _ternary operator_ (uchlik operator) deb ataladi.

Shartli ifodalar biror narsani _shartli_ ravishda tayinlash kerak bo'lganda juda foydali bo'lishi mumkin. Masalan, sizda `x` va `y` variable (o'zgaruvchi)lari bo'lsa va `x` ning juft-toqligiga qarab `y` qiymatini oshirmoqchi yoki o'rnatmoqchi bo'lsangiz, buni oddiy `if else` operatori bilan quyidagicha yozishingiz mumkin:

```python
if x%2 == 0:
    y += 1
else:
    y = 0
```

Xuddi shuni chiroyli bir qatorli yozuv bilan ham bajarish mumkin:

```python
y = y + 1 if x%2 == 0 else 0
```

## "Bo'sh" blok

Oldingi qismdan eslayotgan bo'lishingiz mumkin, Python dasturida bo'sh blokka ruxsat yo'q. Agar hech narsa qilmaydigan kod blokiga ehtiyoj bo'lsa, masalan, boshqa funksionallikni testlashda, `pass` buyrug'i buni qilish imkonini beradi. Masalan, hech narsa qilmaydigan funksiya yozishingiz mumkin:

```python
def testing():
    pass
```

Bu function darhol qaytadi. `pass` buyrug'ini tushirib qoldirish, ya'ni butunlay bo'sh blokka ega bo'lish, error (xato) beradi.

```python
def testing():  # this causes an error!
```

## else bloklari bilan sikllar

Python'da loop (sikl)larda ham `else` bloklari bo'lishi mumkin. Kodning bu qismi sikl odatdagidek tugagan taqdirda bajariladi.

Masalan, quyidagi misolda biz sonlar ro'yxatini ko'rib chiqamiz. Agar ro'yxatda juft son bo'lsa, dastur xabar chiqaradi va sikl uziladi. Agar juft sonlar bo'lmasa, sikl odatdagidek tugaydi, ammo keyin boshqa xabar chiqariladi.

```python
my_list = [3,5,2,8,1]
for x in my_list:
    if x%2 == 0:
        print("found an even number", x)
        break
else:
    print("there were no even numbers")
```

Buni amalga oshirishning an'anaviyroq usuli kerakli element topilgan-topilmaganini eslab qolish uchun yordamchi o'zgaruvchidan foydalanishdir:

```python
my_list = [3,5,2,8,1]
found = False
for x in my_list:
    if x%2 == 0:
        print("found an even number", x)
        found = True
        break
if not found:
    print("there were no even numbers")
```

`for else` operatoridan foydalanish alohida o'zgaruvchi yozish zahmatidan qutqaradi.

## Standart parametr qiymati

Python funksiyasi default parameter value (standart parametr qiymati)ga ega bo'lishi mumkin. U funksiyaga hech qanday argument berilmaganda ishlatiladi. Quyidagi misolga qarang:

```python
def say_hello(name="Emily"):
    print("Hi there,", name)

say_hello()
say_hello("Eric")
say_hello("Matthew")
say_hello("")
```

<sample-output>

Hi there, Emily
Hi there, Eric
Hi there, Matthew
Hi there,

</sample-output>

Eslatma: bo'sh satr ham baribir satr hisoblanadi, shuning uchun funksiyaga bo'sh satr berilsa, standart parametr ishlatilmaydi.

## O'zgaruvchan sondagi parametrlar

Parametr nomi oldiga yulduzcha qo'yish orqali o'zgaruvchan sondagi parametrlarga ega funksiyani ham aniqlashingiz mumkin. Funksiyaga berilgan barcha qolgan argumentlar tuple (kortej) ichida saqlanadi va nomlangan parametr orqali murojaat qilish mumkin.

Quyidagi funksiya o'z argumentlarining sonini va yig'indisini hisoblaydi:

```python
def testing(*my_args):
    print("You passed", len(my_args), "arguments")
    print("The sum of the arguments is", sum(my_args))

testing(1, 2, 3, 4, 5)
```

<sample-output>

You passed 5 arguments
The sum of the arguments is 15

</sample-output>

<programming-exercise name='Your own programming language' tmcname='part07-18_own_programming_language'>

Ushbu mashqda siz o'z dasturlash tilingiz ijrochisini yozasiz. Shu kursda hozirgacha o'rgangan barcha usul va ko'nikmalardan foydalanishingiz mumkin.

Dasturlar qatorlardan iborat bo'ladi va har bir qator quyidagi formatlardan birida bo'ladi:

* `PRINT [value]`: qiymatni chiqaradi
* `MOV [variable] [value]`: qiymatni o'zgaruvchiga tayinlaydi
* `ADD [variable] [value]`: qiymatni o'zgaruvchiga qo'shadi
* `SUB [variable] [value]`: qiymatni o'zgaruvchidan ayiradi
* `MUL [variable] [value]`: o'zgaruvchini qiymatga ko'paytiradi
* `[location]:`: kod qatoriga nom beradi, shunda unga boshqa joydan sakrash mumkin bo'ladi
* `JUMP [location]`: ko'rsatilgan joyga sakraydi
* `IF [condition] JUMP [location]`: agar shart rost bo'lsa, ko'rsatilgan joyga sakraydi
* `END`: bajarilishni tugatadi

Yuqoridagi kvadrat qavslar operandlarni bildirish uchun belgilash xolos. Foydalanish misollarini quyida ko'ring.

Dastur birinchi qatordan boshlab qatorma-qator bajariladi. Bajarilish ijrochi `END` buyrug'iga duch kelganda yoki bajariladigan qatorlar qolmaganda tugaydi.

Har bir dasturda `A` dan `Z` gacha nomlangan 26 ta oldindan aniqlangan o'zgaruvchi bor. Dastur boshlanganda har bir o'zgaruvchi 0 qiymatiga ega. `[variable]` belgisi shu 26 ta o'zgaruvchidan biriga ishora qiladi.

Dastur qayta ishlaydigan barcha qiymatlar butun sonlardir. `[value]` belgisi o'zgaruvchida saqlangan qiymatga yoki to'g'ridan-to'g'ri yozilgan butun songa ishora qiladi.

`[location]` belgisi `a` dan `z` gacha kichik harflar va/yoki `0` dan `9` gacha raqamlardan iborat har qanday joy nomiga ishora qiladi. Ikki xil joy bir xil nomga ega bo'lishi mumkin emas.

`[condition]` belgisi `[value] [comparison] [value]` formatidagi har qanday ifodaga ishora qiladi, bunda `[comparison]` quyidagi operatorlardan biri: `==`, `!=`, `<`, `<=`, `>` va `>=`.

Iltimos, argument sifatida dastur buyruqlarini o'z ichiga olgan ro'yxatni qabul qiladigan `run(program)` nomli function yozing. Ro'yxatdagi har bir element dasturdagi bitta kod qatoridir. Funksiya dastur ishlashi davomida bajarilgan `PRINT` buyruqlarining natijalarini o'z ichiga olgan yangi ro'yxatni qaytarishi kerak.

Funksiyaga faqat butunlay to'g'ri formatdagi dasturlar beriladi deb hisoblashingiz mumkin. Kiritishni tekshirish yoki xatolarni qayta ishlashni amalga oshirish shart emas.

Ushbu mashq ikki ball turadi. `PRINT`, `MOV`, `ADD`, `SUB`, `MUL` va `END` buyruqlari to'g'ri ishlasa, bir ball olasiz. Sikllarni amalga oshirish uchun ishlatiladigan qolgan buyruqlar ham ishlasa, yana bir ball olasiz.

Quyida ba'zi misollar keltirilgan, ulardan testlash uchun ham foydalanishingiz mumkin. 1-misol:

```python
program1 = []
program1.append("MOV A 1")
program1.append("MOV B 2")
program1.append("PRINT A")
program1.append("PRINT B")
program1.append("ADD A B")
program1.append("PRINT A")
program1.append("END")
result = run(program1)
print(result)
```

<sample-output>

[1, 2, 3]

</sample-output>

2-misol:

```python
program2 = []
program2.append("MOV A 1")
program2.append("MOV B 10")
program2.append("begin:")
program2.append("IF A >= B JUMP quit")
program2.append("PRINT A")
program2.append("PRINT B")
program2.append("ADD A 1")
program2.append("SUB B 1")
program2.append("JUMP begin")
program2.append("quit:")
program2.append("END")
result = run(program2)
print(result)
```

<sample-output>

[1, 10, 2, 9, 3, 8, 4, 7, 5, 6]

</sample-output>

3-misol (faktorial):

```python
program3 = []
program3.append("MOV A 1")
program3.append("MOV B 1")
program3.append("begin:")
program3.append("PRINT A")
program3.append("ADD B 1")
program3.append("MUL A B")
program3.append("IF B <= 10 JUMP begin")
program3.append("END")
result = run(program3)
print(result)
```

<sample-output>

[1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800]

</sample-output>

4-misol (tub sonlar):

```python
program4 = []
program4.append("MOV N 50")
program4.append("PRINT 2")
program4.append("MOV A 3")
program4.append("begin:")
program4.append("MOV B 2")
program4.append("MOV Z 0")
program4.append("test:")
program4.append("MOV C B")
program4.append("new:")
program4.append("IF C == A JUMP error")
program4.append("IF C > A JUMP over")
program4.append("ADD C B")
program4.append("JUMP new")
program4.append("error:")
program4.append("MOV Z 1")
program4.append("JUMP over2")
program4.append("over:")
program4.append("ADD B 1")
program4.append("IF B < A JUMP test")
program4.append("over2:")
program4.append("IF Z == 1 JUMP over3")
program4.append("PRINT A")
program4.append("over3:")
program4.append("ADD A 1")
program4.append("IF A <= N JUMP begin")
result = run(program4)
print(result)
```

<sample-output>

[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]

</sample-output>

</programming-exercise>

Iltimos, kurs bo'yicha fikr-mulohaza so'rovnomasiga javob bering. So'rovnoma natijalari kursni yaxshilashga yordam beradi.

<quiz id="8675c2f0-2d0d-54b2-9ce2-7ba7692e95f0"></quiz>

