---
path: '/part-2/1-programming-terminology'
title: 'Dasturlash terminologiyasi'
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz dasturlashdagi ba'zi muhim terminologiya bilan tanishasiz
- Siz statement (operator) va expression (ifoda) o'rtasidagi farqni bilib olasiz
- Siz hisoblangan ifodaning data type (ma'lumot turi)ni aniqlay olasiz
- Siz kodingizdagi xatolarni topish uchun debugging (xatolarni tuzatish) usullaridan foydalanishni o'rganasiz

</text-box>

Ushbu kursning birinchi qismida biz terminologiyaga unchalik e'tibor bermadik, shuning uchun keling, dasturlashdagi ba'zi markaziy tushunchalarni ko'rib chiqamiz.

## Statement (operator)

_Statement_ (operator) dasturning nimanidir bajaradigan qismidir. U ko'pincha, lekin har doim emas, bitta buyruqni bildiradi.

Masalan, `print("Hi!")` bir qator matnni chop etadigan statement-dir. Xuddi shunday, `number = 2` variable (o'zgaruvchi)ga qiymat beradigan statement-dir.

Statement murakkabroq ham bo'lishi mumkin. U, masalan, boshqa statement-larni o'z ichiga olishi mumkin. Quyidagi statement uch qatorga cho'zilgan:

```python
if name == "Anna":
    print("Hi!")
    number = 2
```

Yuqoridagi holatda shartli operator (conditional statement) ichida ikkita statement bor (chop etish statement-i va qiymat berish statement-i).

## Blok

_Blok_ (block) dastur tuzilishida bir xil darajada turgan ketma-ket statement-lar guruhidir. Masalan, shartli operator bloki faqat shart rost bo'lgandagina bajariladigan statement-larni o'z ichiga oladi.

```python
if age > 17:
    # beginning of the conditional block
    print("You are of age!")
    age = age + 1
    print("You are now one year older...")
    # end of the conditional block

print("This here belongs to another block")
```

Python-da blok-lar blokdagi barcha kodni bir xil miqdordagi bo'sh joy bilan chekintirish orqali ifodalanadi.

Eslatma: Python dasturining asosiy bloki doim fayl (file)ning eng chap chetida, chekinishsiz bo'lishi kerak:

```python
# this program will not work because it is not written at the leftmost egde of the file
  print("hello world")
  print("this program is not very good...")
```

## Expression (ifoda)

_Expression_ (ifoda) aniq ma'lumot turiga olib keladigan kod parchasidir. Dastur bajarilganda ifoda hisoblanadi va uning qiymati bo'ladi, keyin bu qiymatdan dasturda foydalanish mumkin.

Mana ifodalarga bir nechta misol:

| Ifoda      | Qiymat | Tur     | Python ma'lumot turi |
|------------|--------|---------|------------------|
|`2 + 4 + 3` | `9`    | butun son | `int` |
|`"abc" + "de"` | `"abcde"` | satr | `str`|
|`11 / 2`    | `5.5`  | haqiqiy son | `float` |
|`2 * 5 > 9` | `True` | mantiqiy qiymat | `bool`|

Barcha expression-larning turi bo'lgani uchun ularni variable-larga berish mumkin:

```python
# the variable x is assigned the value of the expression 1 + 2
x = 1 + 2
```

Oddiy expression-larni, masalan arifmetik amallar yordamida, birlashtirib murakkabroq expression-lar hosil qilish mumkin:

```python
# the variable y is assigned the value of the expression '3 times x plus x squared'
y = 3 * x + x**2
```

## Function (funksiya)

_Function_ (funksiya) qandaydir vazifani bajaradi. Function-lar bir yoki bir nechta _argument_ (argument)ni ham qabul qilishi mumkin, bular function-ga berilib, u tomonidan qayta ishlanadigan ma'lumotlardir. Argument-lar ba'zan _parameter_ (parametr)lar deb ham ataladi. Argument va parameter o'rtasida texnik farq bor, lekin bu so'zlar ko'pincha bir-birining o'rnida ishlatiladi. Hozircha ikkala termin ham function-ga uzatiladigan qandaydir ma'lumot g'oyasiga ishora qilishini eslab qolish yetarli.

Function _chaqirilganda_ bajariladi. Ya'ni, function (va uning argument-lari, agar bor bo'lsa) kodda tilga olinganda. Quyidagi statement `print` function-ini `"this is an argument"` argument-i bilan chaqiradi:

```python
print("this is an argument")
```

Siz allaqachon ko'p ishlatgan yana bir function `input` function-idir, u foydalanuvchidan kiritish (input) so'raydi. Bu function-ning argument-i foydalanuvchiga ko'rsatiladigan xabardir:

```python
name = input("Please type in your name: ")
```

Bu holatda function qiymatni ham _qaytaradi_ (return). Function bajarilgandan keyin, u chaqirilgan kod qismi u qaytargan qiymat bilan almashtiriladi, bu endi hisoblangan yana bir expression-dir. `input` function-i foydalanuvchi so'rovda nima terib kiritgan bo'lsa, shuni o'z ichiga olgan string (satr) qiymatini qaytaradi. Function qaytargan qiymat (return value, qaytariladigan qiymat) ko'pincha keyinroq dasturda foydalanish uchun variable-da saqlanadi.

## Data type (ma'lumot turi)

_Data type_ (ma'lumot turi) dasturdagi har qanday qiymatning xususiyatlarini bildiradi. Quyidagi kod parchasida `name` variable-ining data type-i string yoki `str`, `result` variable-ining data type-i integer (butun son) yoki `int`:

```python
name = "Anna"
result = 100
```

Har qanday expression-ning data type-ini aniqlash uchun `type` function-idan foydalanishingiz mumkin. Undan foydalanishga misol:

```python
print(type("Anna"))
print(type(100))
```

<sample-output>

<class 'str'>
<class 'int'>

</sample-output>

## Syntax (sintaksis)

Tabiiy tillarga o'xshab, dasturlash tilining _syntax_ (sintaksis)i dastur kodi qanday yozilishi kerakligini belgilaydi. Har bir dasturlash tilining o'ziga xos sintaksisi bor.

Python sintaksisi, boshqa narsalar qatori, `if` statement-ining birinchi qatori ikki nuqta belgisi bilan tugashi va statement bloki chekintirilishi kerakligini belgilaydi:

```python
if name == "Anna":
    print("Hi!")
```

Agar dasturlash tilining sintaktik qoidalariga rioya qilinmasa, xato (error) yuzaga keladi:

```python
if name == "Anna"
    print("Hi!")
```

<sample-output>

<pre>
  File "test.py", line 1
    if name == "Anna"
                    ^
SyntaxError: invalid syntax
</pre>


</sample-output>

## Debugging (xatolarni tuzatish) {#debugging}

Agar dastur sintaksisi to'g'ri bo'lsa-yu, dastur baribir mo'ljallanganidek ishlamasa, dasturda _bug_ (xatolik) bor.

Bug-lar turlicha namoyon bo'ladi. Ba'zi bug-lar bajarilish vaqtida xatoga sabab bo'ladi. Masalan, quyidagi dastur

```python
x = 10
y = 0
result = x / y

print(f"{x} divided by {y} is {result}")
```

mana bu xatoga sabab bo'ladi:

<sample-output>

<pre>
ZeroDivisionError: integer division or modulo by zero on line 3
</pre>

</sample-output>

Bu yerdagi muammo matematik xususiyatga ega: nolga bo'lish mumkin emas va bu dastur bajarilishini to'xtatadi.

Bajarilish vaqtidagi xatolarni tuzatish odatda ancha oson, chunki xato xabarida xatoga sabab bo'lgan kod qatori ko'rsatiladi. Albatta, bug-ning haqiqiy sababi xatoga sabab bo'lgan kod qatoridan ancha boshqa joyda bo'lishi mumkin.

Ba'zan dasturdagi bug kod hosil qilgan natija noto'g'ri bo'lgani uchun aniqlanadi. Bunday turdagi bug-ni topish va joylashuvini aniqlash qiyin bo'lishi mumkin. Ushbu kursdagi dasturlash mashqlarida testlar odatda aynan shunday bug-larni aniqlash uchun mo'ljallangan. Bug-ni tuzatishdan oldin uning sababi topilishi kerak.

Dasturlash jargonida bug sabablarini topish _debugging_ (xatolarni tuzatish) deb ataladi. Bu har qanday dasturchining asboblar to'plamidagi nihoyatda muhim ko'nikmadir. Professional dasturchilar ko'pincha yangi kod yozishdan ko'ra ko'proq vaqtni debugging-ga sarflaydi.

Dasturni debug qilishning oddiy, lekin samarali usuli kodingizga debugging print statement-larini qo'shishdir. Kodingiz natijalarini `print` buyruqlari bilan tekshirish kod siz xohlagandek ishlayotganini tez tasdiqlaydi.

Quyidagi [oldingi bo'lim](/part-1/5-conditional-statements)dagi mashqlardan birini yechishga urinishdir:

```python
hourly_wage = float(input("Hourly wage: "))
hours = int(input("Hours worked: "))
day = input("Day of the week: ")

daily_wages = hourly_wage * hours
if day == "sunday":
    daily_wages * 2

print(f"Daily wages: {daily_wages} euros")
```

Dastur to'liq to'g'ri ishlamaydi. Testlarni bajarish quyidagini chop etadi:

<sample-output>

<pre>
FAIL: PythonEditorTest: test_sunday_1

With input 20.0,6,Sunday correct wage 240.0 is not found in output Daily wages: 120.0 euros
</pre>

</sample-output>

Ushbu kursdagi mashqlarni debug qilishda birinchi qadam ko'pincha dastur muvaffaqiyatsiz bo'lgan testda ko'rsatilgan kiritish bilan o'zini qanday tutishini tekshirishdir. Haqiqatan ham natija kutilgandek emas:

<sample-output>

Daily wages: 120.0 euros

</sample-output>

Debugging odatda dasturni bir necha marta ishga tushirishni anglatadi. Har safar foydalanuvchidan kiritish so'rash o'rniga muammoli kiritishni vaqtincha "qattiq kodlash" (hard-code) qo'l kelishi mumkin. Bu holatda qattiq kodlash mana bunday ko'rinishi mumkin:

```python
# hourly_wage = float(input("Hourly wage: "))
# hours = int(input("Hours worked: "))
# day = input("Day of the week: ")
hourly_wage = 20.0
hours = 6
day = "Sunday"

daily_wages = hourly_wage * hours
if day == "sunday":
    daily_wages * 2

print(f"Daily wages: {daily_wages} euros")
```

Keyingi qadam _debugging print statement_-larni qo'shish bo'lishi mumkin. Kodning muammoli qismi yakshanba kunlari bilan ishlaydigan qismda, shuning uchun yakshanba kunlari kunlik ish haqini ikki baravar qilishi kerak bo'lgan qatordan oldin va keyin `print` buyruqlarini qo'shamiz:

```python
# ...

daily_wages = hourly_wage * hours
if day == "sunday":
    print("wages before:", daily_wages)
    daily_wages * 2
    print("wages after doubling:", daily_wages)

print(f"Daily wages: {daily_wages} euros")
```

Kodni endi ishga tushirish hech narsani ko'rsatmaydi - debugging print statement-lar umuman chop etilmaydi. Ko'rinishidan, `if` blokining mazmuni hech qachon bajarilmaydi, demak shartli operator-da muammo bor. Keling, Boolean expression (mantiqiy ifoda) qiymatini chop etib ko'ramiz:

```python
# ...

daily_wages = hourly_wage * hours
print("condition:", day == "sunday")
if day == "sunday":
    print("wages before:", daily_wages)
    daily_wages * 2
    print("wages after doubling:", daily_wages)

print(f"Daily wages: {daily_wages} euros")
```

Haqiqatan ham, qiymat `False`, shuning uchun if blokining mazmuni hech qachon bajarilmaydi:

<sample-output>

condition:  False
Daily wages: 120.0 euros

</sample-output>

Demak, muammo `if` statement-ining shartida bo'lishi kerak. Dasturlashdagi ko'plab vaziyatlardagi kabi, taqqoslashlarda ham harflar registri muhim. E'tibor bering, Boolean expression-dagi "sunday" bosh harf bilan yozilmagan, lekin kiritishda bosh harf bilan yozilgan. Keling, buni tuzatamiz (`print` buyrug'ida ham, `if` statement-ida ham):

```python
# ...

daily_wages = hourly_wage * hours
print("condition:", day == "Sunday")
if day == "Sunday":
    print("wages before:", daily_wages)
    daily_wages * 2
    print("wages after doubling:", daily_wages)

print(f"Daily wages: {daily_wages} euros")
```

Buni ishga tushirish quyidagini chop etadi:

<sample-output>

condition: True
wages before: 120
wages after doubling: 120
Daily wages: 120.0 euros

</sample-output>

Ko'rinishidan, `daily_wages`da saqlangan qiymat dastlab to'g'ri: `hourly_wage = 20.0` va `hours = 6`, 20.0 * 6 = 120.0. Biroq, sonni ikki baravar qilishi kerak bo'lgan buyruq buni qilmayapti, demak buyruqda muammo bor. Va haqiqatan ham, mana bu buyruq

```python
daily_wages * 2
```

qiymatni ikki baravar qiladi, lekin yangi qiymatni hech qayerda saqlamaydi. Keling, uni yangi qiymatni ham saqlaydigan qilib o'zgartiramiz:

```python
daily_wages *= 2
```

Dasturni yana ishga tushirish oxirgi chop etilgan natija ham endi to'g'ri ekanini ko'rsatadi:

<sample-output>

condition: True
wages before: 120
wages after doubling: 240
Daily wages: 240.0 euros

</sample-output>

Dastur tuzatilgandan keyin, barcha debugging print statement-larni va debugging maqsadida qo'shilgan boshqa kodni olib tashlashni unutmang.

Bu misol ancha oddiy edi va bunday qisqa dasturda bug-larni, ehtimol, kodni diqqat bilan o'qishning o'zi bilan aniqlash mumkin. Biroq, debugging print statement-lardan foydalanish muammo qayerda bo'lishi mumkinligi haqida tasavvur olishning tez usuli bo'lishi ko'p. Print statement-lar yordamida dasturning qaysi qismlari to'g'ri ishlayotgandek ko'rinishini aniqlash mumkin, shunda bug-ni izlash harakatlari eng ko'p gumon qilinadigan kod qismlariga qaratiladi.

Debugging print statement-lar dasturlarni debug qilishning faqat bitta vositasidir. Bu mavzuga kursning keyingi qismida yana qaytamiz. Hozirdan boshlab kodingizdagi xatolarni izlash uchun debugging print statement-lardan foydalanish odatini shakllantirishingiz kerak. Dasturlash mutaxassislari ularsiz ishlay olmaydi, shuning uchun bu yangi boshlovchilar uchun ham juda foydali vositadir.

<in-browser-programming-exercise name="Sintaksisni tuzating" tmcname="part02-01_fix_syntax" height="400px">

Quyidagi dastur bir nechta _sintaktik xato_ni o'z ichiga oladi. Iltimos, sintaksis tartibga kelishi va dastur quyidagi misollarda ko'rsatilganidek ishlashi uchun dasturni tuzating.

```python
  number = input("Please type in a number: ")
  if number>100
    print("The number was greater than one hundred")
    number - 100
    print("Now its value has decreased by one hundred)
     print("Its value is now"+ number)
 print(number + " must be my lucky number!")
 print("Have a nice day!)
```

<sample-output>

Please type in a number: **13**
13 must be my lucky number!
Have a nice day!

</sample-output>

<sample-output>

Please type in a number: **101**
The number was greater than one hundred
Now its value has decreased by one hundred
Its value is now 1
1 must be my lucky number!
Have a nice day!

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Belgilar soni" tmcname="part02-02_number_of_characters">

`len` function-i, boshqa narsalar qatori, string uzunligini aniqlash uchun ishlatilishi mumkin. Function string-dagi belgilar sonini qaytaradi.

Bu qanday ishlashiga ba'zi misollar:

```python
word = "abcd"
print(len(word))

print(len("hi there"))

word2 = "howdydoody"
length = len(word2)
print(length)

empty_string = ""
length = len(empty_string)
print(length)
```

<sample-output>

4
8
10
0

</sample-output>

Iltimos, foydalanuvchidan so'z so'raydigan va agar bittadan ko'p belgi kiritilgan bo'lsa, belgilar sonini chop etadigan dastur yozing.

Kutilgan xatti-harakatga misollar:

<sample-output>

Please type in a word: **hey**
There are 3 letters in the word hey
Thank you!

</sample-output>

<sample-output>

Please type in a word: **banana**
There are 6 letters in the word banana
Thank you!

</sample-output>

<sample-output>

Please type in a word: **b**
Thank you!

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Turni o'zgartirish" tmcname="part02-03_typecasting">

Python-da dasturlashda ko'pincha qiymatning ma'lumot turini o'zgartirish kerak bo'ladi. Masalan, floating point number (haqiqiy son)ni `int` function-i bilan integer-ga aylantirish mumkin:

```python

temperature = float(input("Please type in a temperature: "))

print("The temperature is", temperature)

print("...and rounded down it is", int(temperature))

```

<sample-output>

Please type in a temperature: **5.15**
The temperature is 5.15
...and rounded down it is 5

</sample-output>

E'tibor bering, function har doim pastga yaxlitlaydi, matematikadagi yaxlitlash qoidalariga ko'ra emas. Bu _floor function_ (butun qism funksiyasi)ga misoldir.

<sample-output>

Please type in a temperature: **8.99**
The temperature is 8.99
...and rounded down it is 8

</sample-output>

Iltimos, foydalanuvchidan floating point number so'raydigan va keyin butun qismi va o'nli qismini alohida chop etadigan dastur yozing. Python-ning `int` function-idan foydalaning.

Foydalanuvchi bergan son har doim noldan katta deb hisoblashingiz mumkin.

Kutilgan xatti-harakatga misol:

<sample-output>

Please type in a number: **1.34**
Integer part: 1
Decimal part: 0.34

</sample-output>

</in-browser-programming-exercise>

<!--

A quiz to review the contents of this section:

<quiz id="eb4b41d3-b83b-5815-a1d5-ae9b377aa274"></quiz>


-->
