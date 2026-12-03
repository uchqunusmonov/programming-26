---
path: '/part-2/4-simple-loops'
title: 'Oddiy sikllar'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz dasturlashda loop (sikl) nimani anglatishini bilib olasiz
- Siz dasturlaringizda `while True` loop-idan foydalana olasiz
- Siz loop-dan chiqish uchun `break` buyrug'idan qanday foydalanishni bilib olasiz

</text-box>

Biz endi shartli tuzilmalarni ancha batafsil ko'rib chiqdik. Dasturlashdagi yana bir markaziy usul bu takrorlash yoki _iteratsiya_dir. Birgalikda bular har bir dasturchi o'zlashtirishi kerak bo'lgan asosiy boshqaruv tuzilmalarini tashkil qiladi. Ular boshqaruv tuzilmalari deb ataladi, chunki aslida ular qaysi kod qatorlari qachon bajarilishini boshqarishga imkon beradi. Shartli tuzilmalar kod bo'limlari orasidan _tanlash_ imkonini bersa, iteratsiya tuzilmalari kod bo'limlarini _takrorlash_ imkonini beradi. Ular ko'pincha _loop_ (sikl)lar deb ataladi, chunki dasturga avval bajarilgan qatorga "qaytish" imkonini beradi. Loop-ning bitta takrorini bajarish jarayoni loop-ning iteratsiyasi deb ham ataladi.

Ushbu bo'limda oddiy `while` loop-i bilan tanishtiriladi. Uning tuzilishi biz allaqachon ko'rib chiqqan shartli operator (conditional statement)larga o'xshaydi. Keyingi qismda biz ancha murakkabroq misollarni chuqurroq ko'rib chiqamiz.

Keling, foydalanuvchidan son kiritishni so'raydigan va keyin sonning kvadratini chop etadigan dasturni ko'rib chiqamiz. Bu foydalanuvchi -1 kiritgunga qadar davom etadi.

```python
while True:
    number = int(input("Please type in a number, -1 to quit: "))

    if number == -1:
        break

    print(number ** 2)

print("Thanks and bye!")
```

Dasturni ishga tushirish mana bunday ko'rinishi mumkin:

<sample-output>

Please type in a number, -1 to quit: **2**
4
Please type in a number, -1 to quit: **4**
16
Please type in a number, -1 to quit: **10**
100
Please type in a number, -1 to quit: **-1**
Thanks and bye!

</sample-output>

Yuqorida ko'rganingizdek, dasturdagi `while` operator-i tufayli dastur bir nechta son so'raydi. Foydalanuvchi -1 kiritganda `break` buyrug'i bajariladi, u loop-dan chiqadi va bajarilish `while` blokidan keyingi birinchi qatordan davom etadi.

Loop-larda kodning qaysidir joyida loop-dan chiqish yo'li doim bo'lishi juda muhim, aks holda takrorlash abadiy davom etishi mumkin. Buni ko'rsatish uchun yuqoridagi misolni biroz o'zgartiramiz:

```python
number = int(input("Please type in a number, -1 to quit: "))
while True:
    if number == -1:
        break

    print(number ** 2)

print("Thanks and bye!")
```

Bu versiyada dastur foydalanuvchidan son kiritishni _loop-dan tashqarida_ so'raydi. Agar foydalanuvchi -1 dan boshqa har qanday son kiritsa, loop-dan hech qachon chiqilmaydi. Bu _cheksiz loop_ (infinite loop)ni hosil qiladi, ya'ni loop ichidagi kod bloki cheksiz takrorlanadi:

<sample-output>

Please type in a number, -1 to quit: **2**
4
4
4
4
4
4
4
4
(continued ad infinitum...)

</sample-output>

Quyidagi dastur cheksiz loop-dan oldingi misolga o'xshash tuzilishga ega, lekin foydalanuvchi tajribasi ancha boshqacha. Bu dastur foydalanuvchiga faqat to'g'ri PIN _1234_ ni kiritgandagina davom etishga ruxsat beradi:

```python
while True:
    code = input("Please type in your PIN: ")
    if code == "1234":
        break
    print("Incorrect...try again")

print("Correct PIN entered!")
```

<sample-output>

Please type in your PIN: **0000**
Incorrect...try again
Please type in your PIN: **9999**
Incorrect...try again
Please type in your PIN: **1234**
Correct PIN entered!

</sample-output>

<in-browser-programming-exercise name="Davom etamizmi?" tmcname="part02-15_shall_we_continue">

Keling, yuqoridagi misolga o'xshash dastur yaratamiz. Bu dastur "hi" xabarini chop etishi va keyin foydalanuvchi "no" kiritgunga qadar "Shall we continue?" deb so'rashi kerak. Keyin dastur "okay then" chop etib, tugashi kerak. Iltimos, quyidagi misolni ko'rib chiqing.

<sample-output>

hi
Shall we continue? **yes**
hi
Shall we continue? **oui**
hi
Shall we continue? **jawohl**
hi
Shall we continue? **no**
okay then

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Kiritilgan ma'lumotni tekshirish" tmcname="part02-16_input_validation">

Iltimos, foydalanuvchidan butun sonlarni so'raydigan dastur yozing.

Agar son noldan kichik bo'lsa, dastur "Invalid number" xabarini chop etishi kerak.

Agar son noldan katta bo'lsa, dastur Python-ning `sqrt` funksiyasi yordamida sonning kvadrat ildizini chop etishi kerak.

Har ikki holatda ham dastur keyin yana bir son so'rashi kerak.

Agar foydalanuvchi nol sonini kiritsa, dastur son so'rashni to'xtatib, loop-dan chiqishi kerak.

Quyida `sqrt` funksiyasi qanday ishlatilishi haqida eslatma bor. Uni dastur boshida `import` qilishni unutmang.

```python
# sqrt function will not work without this line in the beginning of the program
from math import sqrt

print(sqrt(9))
```

<sample-output>

3.0

</sample-output>

Dasturingizning kutilgan xatti-harakatiga misol:

<sample-output>

Please type in a number: **16**
4.0
Please type in a number: **4**
2.0
Please type in a number: **-3**
Invalid number
Please type in a number: **1**
1.0
Please type in a number: **0**
Exiting...

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Kodni tuzating: Teskari sanash" tmcname="part02-17_countdown">

Bu dastur teskari sanashni chop etishi kerak. Kod quyidagicha:

```python
number = 5
print("Countdown!")
while True:
  print(number)
  number = number - 1
  if number > 0:
    break

print("Now!")
```

Bu quyidagini chop etishi kerak

<sample-output>

Countdown!
5
4
3
2
1
Now!

</sample-output>

Biroq, dastur to'liq ishlamaydi. Iltimos, uni tuzating.

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Parolni takrorlang" tmcname="part02-18_repeat_password">

Iltimos, foydalanuvchidan parol so'raydigan dastur yozing. Keyin dastur foydalanuvchidan parolni yana bir bor kiritishni so'rashi kerak. Agar foydalanuvchi birinchi paroldan boshqa narsa kiritsa, dastur foydalanuvchi birinchi parolni yana to'g'ri kiritgunga qadar so'rashda davom etishi kerak.

Quyidagi kutilgan xatti-harakatni ko'rib chiqing:

<sample-output>

Password: **sekred**
Repeat password: **secret**
They do not match!
Repeat password: **cantremember**
They do not match!
Repeat password: **sekred**
User account created!

</sample-output>

</in-browser-programming-exercise>

## Loop-lar va yordamchi o'zgaruvchilar

Keling, PIN-ni tekshirish misolini biroz haqiqiyroq qilamiz. Bu versiya foydalanuvchiga PIN kiritish uchun faqat uchta urinish beradi.

Dastur ikkita yordamchi variable (o'zgaruvchi)dan foydalanadi. `attempts` variable-i foydalanuvchi necha marta PIN kiritganini kuzatib boradi. `success` variable-i foydalanuvchi tizimga muvaffaqiyatli kirganiga qarab `True` yoki `False` ga o'rnatiladi.

```python
attempts = 0

while True:
    code = input("Please type in your PIN: ")
    attempts += 1

    if code == "1234":
        success = True
        break

    if attempts == 3:
        success = False
        break

    # this is printed if the code was incorrect AND there have been less than three attempts
    print("Incorrect...try again")

if success:
    print("Correct PIN entered!")
else:
    print("Too many attempts...")
```

<sample-output>

Please type in your PIN: **0000**
Incorrect...try again
Please type in your PIN: **1234**
Correct PIN entered!

</sample-output>

<sample-output>

Please type in your PIN: **0000**
Incorrect...try again
Please type in your PIN: **9999**
Incorrect...try again
Please type in your PIN: **4321**
Too many attempts...

</sample-output>

Loop-dan _yo_ foydalanuvchi to'g'ri PIN kiritganda, _yo_ urinishlar juda ko'p bo'lganda chiqiladi. Loop-dan keyingi `if` operator-i `success` variable-ining qiymatini tekshiradi va unga mos xabar chop etadi.

## Loop-lardagi debugging print operatorlari

Dasturlarga loop-lar qo'shish bug (xatolik)larning mumkin bo'lgan manbalarini ham ko'paytiradi. [Ushbu qismning birinchi bo'limida](/part-2/1-programming-terminology) kiritilgan debugging (xatolarni tuzatish) print statement-laridan foydalanishni o'zlashtirish yanada muhimroq bo'ladi.

Keling, oldingi misolga deyarli bir xil, lekin bitta muhim farqi bor dasturni ko'rib chiqamiz:

```python
attempts = 0

while True:
    code = input("Please type in your PIN: ")
    attempts += 1

    if attempts == 3:
        success = False
        break

    if code == "1234":
        success = True
        break

    print("Incorrect...try again")

if success:
    print("Correct PIN entered!")
else:
    print("Too many attempts...")
```

Bu versiya foydalanuvchi to'g'ri kodni uchinchi urinishda kiritganda g'alati o'zini tutadi:

<sample-output>

Please type in your PIN: **0000**
Incorrect...try again
Please type in your PIN: **9999**
Incorrect...try again
Please type in your PIN: **1234**
Too many attempts...

</sample-output>

Xo'sh, keling, loop ichiga bir nechta strategik debugging print statement qo'shib, sababini topishga harakat qilamiz:

```python
while True:
    print("beginning of the while block:")
    code = input("Please type in your PIN: ")
    attempts += 1

    print("attempts:", attempts)
    print("condition1:", attempts == 3)
    if attempts == 3:
        success = False
        break

    print("code:", code)
    print("condition2:", code == "1234")
    if code == "1234":
        success = True
        break

    print("Incorrect...try again")
```

<sample-output>

beginning of the while block:
Please type in your PIN: **2233**
attempts: 1
condition1: False
code: 2233
condition2: False
Incorrect...try again
beginning of the while block:
Please type in your PIN: **4545**
attempts: 2
condition1: False
code: 4545
condition2: False
Incorrect...try again
beginning of the while block:
Please type in your PIN: **1234**
attempts: 3
condition1: True
Too many attempts...

</sample-output>

Yuqoridagi chop etilgan natijalardan ko'rinib turibdiki, loop-ning uchinchi iteratsiyasida birinchi `if` operator-ining sharti `True` bo'ladi va loop-dan chiqiladi. Bu iteratsiya kod to'g'ri kiritilganini tekshiradigan ikkinchi `if` operator-iga hech qachon yetib bormaydi:

```python
  while True:
    # ....

    # this block is executed too early
    if attempts == 3:
        success = False
        break

    # the third iteration never gets this far
    if code == "1234":
        success = True
        break
```

Shartli operator-larning yoki shartli operator ichidagi turli tarmoqlarning tartibi, ayniqsa loop-larda, bug-lar uchun keng tarqalgan sababdir. Debugging print statement-lar ko'pincha ularning sababini topishning eng oddiy usulidir.

<in-browser-programming-exercise name="PIN va urinishlar soni" tmcname="part02-19_pin_and_number_of_attempts">

Iltimos, foydalanuvchi to'g'ri PIN kodni, ya'ni _4321_ ni kiritgunga qadar uni so'rashda davom etadigan dastur yozing. Keyin dastur foydalanuvchi necha marta turli kodlarni sinab ko'rganini chop etishi kerak.

<sample-output>

PIN: **3245**
Wrong
PIN: **1234**
Wrong
PIN: **0000**
Wrong
PIN: **4321**
Correct! It took you 4 attempts

</sample-output>

Agar foydalanuvchi birinchi urinishda topsa, dastur biroz boshqacha narsa chop etishi kerak:

<sample-output>

PIN: **4321**
Correct! It only took you one single attempt!

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Keyingi kabisa yili" tmcname="part02-20_next_leap_year">

Iltimos, foydalanuvchidan yilni so'raydigan va keyingi kabisa yilini chop etadigan dastur yozing.

<sample-output>

Year: **2023**
The next leap year after 2023 is 2024

</sample-output>

Agar foydalanuvchi kabisa yili bo'lgan yilni kiritsa (masalan, 2024), dastur keyingi kabisa yilini chop etishi kerak:

<sample-output>

Year: **2024**
The next leap year after 2024 is 2028

</sample-output>

</in-browser-programming-exercise>

## String-larni + operatori bilan birlashtirish

PIN-ni tekshirishning yuqoridagi misolida foydalanuvchi necha marta kod kiritishga urinib ko'rganini kuzatish uchun `attempts` yordamchi variable-idan foydalanilgan edi:

```python
attempts = 0

while True:
    code = input("Please type in your PIN: ")
    attempts += 1
    # ...
```

Variable loop-dan tashqarida nolga o'rnatiladi va har bir iteratsiya uning qiymatini birga oshiradi.

Shunga o'xshash oshirish g'oyasi string (satr) variable-lari bilan ham ishlaydi. Dastur, masalan, foydalanuvchi kiritgan barcha PIN kodlarni kuzatib borishi mumkin:

```python

codes = ""
attempts = 0

while True:
    code = input("Please type in your PIN: ")
    attempts += 1
    codes += code + ", "
    # ...
```

Yordamchi variable _bo'sh string_ga, ya'ni ichida hech qanday belgi bo'lmagan string-ga o'rnatiladi:

```python
codes = ""
```

Har bir iteratsiyada foydalanuvchi kiritgan kod vergul bilan birga qo'shilgani sari string uzunlashadi:

```python
    code = input("Please type in your PIN: ")
    codes += code + ", "
```

Agar foydalanuvchi _1111 2222 1234_ kodlarini kiritsa, dastur bajarilishi oxirida `codes` qiymati quyidagicha bo'ladi

<sample-output>

1111, 2222, 1234,

</sample-output>


<in-browser-programming-exercise name="Hikoya" tmcname="part02-21_story">

### 1-qism

Iltimos, foydalanuvchidan so'zlarni so'rashda davom etadigan dastur yozing. Agar foydalanuvchi `end` kiritsa, dastur so'zlardan hosil bo'lgan hikoyani chop etib, tugashi kerak.

<sample-output>

Please type in a word: **Once**
Please type in a word: **upon**
Please type in a word: **a**
Please type in a word: **time**
Please type in a word: **there**
Please type in a word: **was**
Please type in a word: **a**
Please type in a word: **girl**
Please type in a word: **end**
Once upon a time there was a girl

</sample-output>

### 2-qism

Dasturni shunday o'zgartiringki, foydalanuvchi ketma-ket ikki marta bir xil so'z kiritsa ham loop tugasin.

<sample-output>

Please type in a word: **It**
Please type in a word: **was**
Please type in a word: **a**
Please type in a word: **dark**
Please type in a word: **and**
Please type in a word: **stormy**
Please type in a word: **night**
Please type in a word: **night**
It was a dark and stormy night

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Sonlar bilan ishlash" tmcname="part02-22_working_with_numbers">

### Dastlabki topshiriq

Iltimos, foydalanuvchidan butun sonlarni so'raydigan dastur yozing. Dastur foydalanuvchi nol kiritgunga qadar son so'rashda davom etishi kerak.

<sample-output>

Please type in integer numbers. Type in 0 to finish.
Number: **5**
Number: **22**
Number: **9**
Number: **-2**
Number: **0**

</sample-output>

### 1-qism: Sanash

Sonlarni o'qigandan keyin dastur nechta son kiritilganini chop etishi kerak. Oxiridagi nol hisobga kiritilmasligi kerak.

Bu yerda kiritilgan sonlarni kuzatish uchun sizga yangi variable kerak bo'ladi.

<sample-output>

... the program asks for numbers
Numbers typed in 4

</sample-output>

### 2-qism: Yig'indi

Dastur kiritilgan barcha sonlarning yig'indisini ham chop etishi kerak. Oxiridagi nol hisob-kitobga kiritilmasligi kerak.

Dastur endi quyidagini chop etishi kerak:

<sample-output>

... the program asks for numbers
Numbers typed in 4
The sum of the numbers is 34

</sample-output>

### 3-qism: O'rtacha

Dastur sonlarning o'rtachasini ham chop etishi kerak. Oxiridagi nol hisob-kitobga kiritilmasligi kerak. Foydalanuvchi har doim kamida bitta nolga teng bo'lmagan to'g'ri son kiritadi deb hisoblashingiz mumkin.

<sample-output>

... the program asks for numbers
Numbers typed in 4
The sum of the numbers is 34
The mean of the numbers is 8.5

</sample-output>

#### 4-qism: Musbat va manfiy sonlar

Dastur sonlarning nechtasi musbat va nechtasi manfiy bo'lgani bo'yicha statistikani ham chop etishi kerak. Oxiridagi nol hisob-kitobga kiritilmasligi kerak.

<sample-output>

... the program asks for numbers
Numbers typed in 4
The sum of the numbers is 34
The mean of the numbers is 8.5
Positive numbers 3
Negative numbers 1

</sample-output>

</in-browser-programming-exercise>

<!--

A quiz to review the contents of this section:

<quiz id="63a51999-e525-5f1d-a333-b26392a5585b"></quiz>

-->

Iltimos, ushbu hafta materiallari bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="21a09240-92d7-5eb0-bae0-a5f89b5045c2"></quiz>
