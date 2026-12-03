---
path: '/part-6/1-reading-files'
title: "Fayllarni o'qish"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Python yordamida file (fayl)lar mazmunini o'qishni bilib olasiz
- Matnli fayl va CSV fayl nima ekanligini bilib olasiz
- CSV fayl mazmunini o'z dasturlaringizda qayta ishlay olasiz

</text-box>

<!--the same text is in sections 3-1, 5-1 and 6-1, check them all if you're changing this-->
<text-box variant='hint' name="Ushbu kursdagi mashqlar haqida">

Malakali dasturchi bo'lish ko'p mashq qilishni, ba'zan hatto ancha mexanik mashqlarni ham talab qiladi. Bu shuningdek masalalarni yechish ko'nikmalarini rivojlantirish va intuitsiyadan foydalanishni o'z ichiga oladi. Shuning uchun ushbu kursda turli xil mashqlar juda ko'p. Ularning ba'zilari sizdan materialda o'rgangan narsangizni oddiygina qo'llashni talab qiladi, ba'zilari esa ataylab murakkabroq va ochiq yechimli.

Ba'zi mashqlar dastlab juda qiyin tuyulishi mumkin, lekin bunda tashvishlanishga hojat yo'q. Mashqlarning hech biri qat'iy majburiy emas, aslida kursdan o'tish uchun _har bir qismdagi ballarning atigi 25 % i talab qilinadi._ Kursdan o'tish haqida batafsil ma'lumotni [baholash sahifasida](/grading-and-exams) topishingiz mumkin.

**Mashqlar qiyinlik darajasi bo'yicha biror tartibda joylashtirilmagan.** Har bir bo'lim odatda ba'zi yangi dasturlash tushunchalarini taqdim etadi, so'ngra bu tushunchalar ham oddiyroq, ham murakkabroq mashqlar bilan mustahkamlanadi. **Agar siz juda qiyin tuyulgan mashqqa duch kelsangiz, keyingisiga o'ting.** Keyinroq vaqtingiz bo'lsa, qiyinroq mashqlarga istalgan payt qaytishingiz mumkin.

Ishlar muqarrar ravishda qiyinlashganda, bir tasalli so'z: bu hafta imkonsiz darajada qiyin tuyulgan topshiriq, taxminan to'rt haftadan keyin ancha oson bo'lib tuyulishi ehtimoldan xoli emas.

</text-box>

Dasturlashning juda keng tarqalgan qo'llanilishi fayllarda saqlangan ma'lumotlar bilan ishlashdir. Dasturlar fayllardan ma'lumotlarni o'qishi va hisoblangan natijalarni fayllarga yozishi mumkin. Fayllardan foydalanilganda hatto katta hajmdagi ma'lumotlarni ham avtomatik qayta ishlash oson bo'ladi.

Ushbu kursda biz faqat _matnli fayllar_ bilan ishlaymiz. Foydalaniladigan barcha fayllar matn qatorlaridan iborat bo'ladi. Masalan, ushbu kursda ishlatadigan Visual Studio Code muharriri matnli fayllar bilan ishlaydi. Eslatma: Microsoft Word kabi matn protsessorlari odatda matnni o'z ichiga olgan fayllar bilan ishlatilsa-da, Word hujjatlarining o'zi matnli fayl emas. Ular formatlash ma'lumotlarini ham o'z ichiga oladi va dasturda ishlashni murakkablashtiradigan tarzda kodlangan.

## Fayldan ma'lumot o'qish

Avval quyidagi mazmundagi `example.txt` nomli fayl bilan ishlaylik:

<sample-data>

Hello there!
This example file contains three lines of text.
This is the last line.

</sample-data>

Python dasturiga fayllarni kiritishning oddiy usuli `with` operatoridan foydalanishdir. Sarlavha qatori faylni ochadi, undan keyin faylga murojaat qilish mumkin bo'lgan blok keladi. Blokdan keyin fayl avtomatik yopiladi va unga endi murojaat qilib bo'lmaydi.

Shunday qilib, quyidagi kod faylni ochadi, mazmunini o'qiydi, chiqaradi va keyin faylni yopadi:

```python
with open("example.txt") as new_file:
    contents = new_file.read()
    print(contents)
```

<sample-output>

Hello there!
This example file contains three lines of text.
This is the last line.

</sample-output>

Yuqoridagi `new_file` variable (o'zgaruvchi)-i _fayl dastagi_ (file handle)dir. U orqali fayl ochiq turgan vaqtda unga murojaat qilish mumkin. Bu yerda biz fayl mazmunini bitta string (satr) sifatida qaytaradigan `read` method (metod)-idan foydalandik. Demak, bu holda `read` qaytargan satr quyidagicha bo'ladi

```
"Hello there!\nThis example file contains three lines of text.\nThis is the last line."
```

## Fayl mazmuni bo'ylab aylanib chiqish

`read` metod-i butun fayl mazmunini chiqarish uchun foydali, lekin ko'pincha biz faylni qatorma-qator ko'rib chiqishni xohlaymiz.

Matnli fayllarni satrlar list (ro'yxat)i deb tasavvur qilish mumkin, har bir satr faylning bitta qatorini ifodalaydi. List bo'ylab `for` loop (sikl)i bilan aylanib chiqishimiz mumkin.

Quyidagi misol namunaviy faylimizni `for` sikli yordamida o'qiydi, har bir qator oxiridagi qator uzilishlarini olib tashlaydi, qatorlar sonini sanaydi va har bir qatorni uning raqami bilan chiqaradi. Shuningdek, u qatorlar uzunligini ham kuzatib boradi:

```python
with open("example.txt") as new_file:
    count = 0
    total_length = 0

    for line in new_file:
        line = line.replace("\n", "")
        count += 1
        print("Line", count, line)
        length = len(line)
        total_length += length

print("Total length of lines:", total_length)
```

<sample-output>

Line 1 Hello there!
Line 2 This example file contains three lines of text.
Line 3 This is the last line.
Total length of lines: 81

</sample-output>

Fayldagi har bir qator oxirida `\n` qator uzilishi bor, lekin `print` function (funksiya)-i ham sukut bo'yicha qator uzilishi qo'shadi. Yuqoridagi chiqishda ortiqcha qator uzilishlari yo'q, chunki qatorlar oxiridagi uzilishlar `replace` metod-i bilan olib tashlangan. U har bir qator uzilishi belgisini bo'sh satr bilan almashtiradi. Shu tarzda qatorlar uzunliklari ham to'g'ri hisoblanadi.

<programming-exercise name='Eng katta son' tmcname='part06-01_largest_number'>

`numbers.txt` fayli butun sonlarni o'z ichiga oladi, har bir qatorda bittadan son. Mazmuni quyidagicha bo'lishi mumkin:

```sh
2
45
108
3
-10
1100
...etc...
```

Iltimos, faylni o'qib, fayldagi eng katta sonni qaytaradigan `largest` nomli function yozing.

E'tibor bering, function hech qanday argument (argument) olmaydi. Siz ishlayotgan fayl doim `numbers.txt` deb nomlanadi.

**Eslatma:** Agar Visual Studio Code faylni topa olmasa va imlo xatolari yo'qligini tekshirgan bo'lsangiz, ushbu mashqdan keyingi ko'rsatmalarga qarang.

</programming-exercise>

## Agar Visual Studio Code faylimni topa olmasa-chi? {#what-if-visual-studio-code-cannot-find-my-file}

Kodingizni bajarganingizda, fayl nomi to'g'ri yozilganini va fayl mavjudligini qayta-qayta tekshirgan bo'lsangiz ham, Visual Studio Code faylni topa olmayotgani haqida shikoyat qilishi mumkin. Quyidagi sozlamani o'zgartirish muammoni hal qilishi mumkin:

* Menyu qatoridan sozlamalarni oching: _File_ -> _Preferences_ -> _Settings_
* "executeinfile" qidiruv so'zi bilan kerakli sozlamani toping
* _Workspace_ yorlig'ini tanlang
* _Python_ -> _Terminal_ -> _Execute In File Dir_ ostidagi variantni tanlang

Sozlamalar oynangiz endi taxminan quyidagicha ko'rinishi kerak:

<img src="6_1_1.png">

Agar bu yordam bermasa, _src_ katalogidagi faylni

<img src="6_1_2.png">

to'g'ridan-to'g'ri mashq katalogining ildiziga nusxalashingiz mumkin

<img src="6_1_3.png">

## Fayllar bilan ishlaydigan kodni debugging (xatolarni tuzatish) {#debugging-code-which-handles-files}

Fayllar bilan ishlaydigan dasturlarda Visual Studio Code [debugger](/part-4/1-vscode#the-built-in-debugger)-idan foydalanish ko'pincha yoqimsiz ko'rinishdagi xato xabariga olib keladi:

<img src="6_1_4.png">

Sababi shundaki, debugger fayllarni doim mashq katalogining ildizidan qidiradi. Yuqorida eslatilgan _Execute In File Dir_ sozlamasi bunga ta'sir qilmaydi. Eng oson yechim - faylni shunchaki katalog ildiziga nusxalash.

Barcha kerakli fayllarni nusxalaganingizdan keyin Visual Studio Code-ni qayta ishga tushirishingiz kerak bo'lishi mumkin.

## CSV fayllarni o'qish {#reading-csv-files}

CSV fayl, _comma-separated values_ (vergul bilan ajratilgan qiymatlar) so'zlarining qisqartmasi, oldindan belgilangan belgi bilan ajratilgan ma'lumotlarni o'z ichiga olgan matnli fayldir. Bu maqsadda eng ko'p ishlatiladigan belgilar vergul `,` va nuqtali vergul `;`, lekin printsipial jihatdan istalgan belgi mumkin.

CSV fayllar odatda turli xil yozuvlarni saqlash uchun ishlatiladi. Excel kabi ko'plab ma'lumotlar bazasi va elektron jadval dasturlari ma'lumotlarni CSV formatida import va eksport qila oladi, bu esa turli tizimlar o'rtasida ma'lumot almashishni osonlashtiradi.

Fayldagi qatorlar bo'ylab `for` sikli bilan aylanib chiqishimiz mumkinligini allaqachon o'rgandik, lekin bitta qatordagi turli maydonlarni qanday ajratish mumkin? Python-da aynan shu maqsad uchun `split` satr metod-i bor. Metod ajratuvchi belgi(lar)ni satr argument-i sifatida oladi va maqsadli satr mazmunini ajratuvchi bo'yicha ajratilgan satrlar list-i sifatida qaytaradi.

Metod qanday ishlashiga misol:

```python
text = "monkey,banana,harpsichord"
words = text.split(",")
for word in words:
    print(word)
```

<sample-output>

monkey
banana
harpsichord

</sample-output>

Faraz qilaylik, bizda talabalar ismlari va ular ba'zi kurslarda olgan baholarini o'z ichiga olgan `grades.csv` fayli bor. Har bir qatorda bitta talabaning ma'lumotlari bor va ma'lumotlar nuqtali vergul bilan ajratilgan.

<sample-data>

Paul;5;4;5;3;4;5;5;4;2;4
Beth;3;4;2;4;4;2;3;1;3;3
Ruth;4;5;5;4;5;5;4;5;4;4

</sample-data>

Quyidagi dastur faylni qatorma-qator ko'rib chiqadi, har bir qatorni alohida qismlarga ajratadi va har bir talabaning ismi va baholarini chiqaradi.

```python
with open("grades.csv") as new_file:
    for line in new_file:
        line = line.replace("\n", "")
        parts = line.split(";")
        name = parts[0]
        grades = parts[1:]
        print("Name:", name)
        print("Grades:", grades)
```

<sample-output>

Name: Paul
Grades: ['5', '4', '5', '3', '4', '5', '5', '4', '2', '4']
Name: Beth
Grades: ['3', '4', '2', '4', '4', '2', '3', '1', '3', '3']
Name: Ruth
Grades: ['4', '5', '5', '4', '5', '5', '4', '5', '4', '4']

</sample-output>

<programming-exercise name='Mevalar bozori' tmcname='part06-02_fruit_market'>

`fruits.csv` fayli mevalar nomlari va ularning narxlarini ushbu misolda ko'rsatilgan formatda o'z ichiga oladi:

```sh
banana;6.50
apple;4.95
orange;8.0
...etc...
```

Iltimos, faylni o'qib, mazmuni asosida dictionary (lug'at) qaytaradigan `read_fruits` nomli function yozing. Dictionary-da mevaning nomi kalit, qiymati esa uning narxi bo'lishi kerak. Narxlar `float` turida bo'lishi kerak.

Eslatma: function hech qanday argument olmaydi. Siz ishlayotgan fayl doim `fruits.csv` deb nomlanadi.

</programming-exercise>

<programming-exercise name='Matritsa' tmcname='part06-03_matrix'>

`matrix.txt` fayli matritsani quyidagi misolda ko'rsatilgan formatda o'z ichiga oladi:

```sh
1,0,2,8,2,1,3,2,5,2,2,2
9,2,4,5,2,4,2,4,1,10,4,2
...etc...
```

Iltimos, `matrix_sum` va `matrix_max` nomli ikkita function yozing. Ikkalasi ham fayldagi matritsa bo'ylab o'tadi va function nomlaridan ko'rinib turganidek, elementlar yig'indisini yoki eng katta qiymatga ega elementni qaytaradi.

Shuningdek, matritsadagi har bir qator yig'indisini o'z ichiga olgan list qaytaradigan `row_sums` function-ini ham yozing. Masalan, fayldagi matritsa quyidagicha aniqlangan bo'lsa, `row_sums` chaqirilganda

```sh
1,2,3
2,3,4
```

function `[6, 9]` list-ini qaytarishi kerak.

Maslahat: dasturingizga boshqa yordamchi function-larni ham kiritishingiz mumkin. Yozishingiz so'ralgan uchta function qanday umumiy funksionalliklarga ega ekanligini o'ylab ko'rishga biroz vaqt sarflash juda foydali. E'tibor bering, yuqorida nomlari keltirilgan uchta function hech qanday argument olmaydi, lekin siz yozgan yordamchi function-lar argument olishi mumkin. Siz ishlayotgan fayl doim `matrix.txt` deb nomlanadi.

**Eslatma:** Agar Visual Studio Code faylni topa olmasa va imlo xatolari yo'qligini tekshirgan bo'lsangiz, ushbu mashqdan oldingi ko'rsatmalarga qarang.

</programming-exercise>

## Bir xil faylni bir necha marta o'qish

Ba'zan fayl mazmunini bitta dasturda bir martadan ko'proq qayta ishlash zarur bo'ladi. Keling, CSV faylda saqlangan ba'zi shaxsiy ma'lumotlar bilan ishlaydigan dasturni ko'rib chiqaylik:

<sample-data>
Peter;40;Helsinki
Emily;34;Espoo
Eric;42;London
Adam;100;Amsterdam
Alice;58;Paris
</sample-data>

```python
with open("people.csv") as new_file:
    # print out the names
    for line in new_file:
        parts = line.split(";")
        print("Name:", parts[0])

    # find the oldest
    age_of_oldest = -1
    for line in new_file:
        parts = line.split(";")
        name = parts[0]
        age = int(parts[1])
        if age > age_of_oldest:
            age_of_oldest = age
            oldest = name
    print("the oldest is", oldest)
```

Buni bajarish biroz sirli xato xabariga olib keladi:

```python
Traceback (most recent call last):
    print("the oldest is"; oldest)
UnboundLocalError: local variable 'oldest' referenced before assignment
```

Bunday bo'lishining sababi shundaki, ikkinchi `for` sikli umuman bajarilmaydi, chunki faylni faqat bir marta qayta ishlash mumkin. Oxirgi qator o'qilgandan keyin fayl dastagi fayl oxirida qoladi va fayldagi ma'lumotlarga endi murojaat qilib bo'lmaydi.

Agar ikkinchi `for` siklida mazmunga murojaat qilmoqchi bo'lsak, faylni ikkinchi marta `open` qilishimiz kerak:

```python
with open("people.csv") as new_file:
    # print out the names
    for line in new_file:
        parts = line.split(";")
        print("Name:", parts[0])

with open("people.csv") as new_file:
    # find the oldest
    age_of_oldest = -1
    for line in new_file:
        parts = line.split(";")
        name = parts[0]
        age = int(parts[1])
        if age > age_of_oldest:
            age_of_oldest = age
            oldest = name
    print("the oldest is", oldest)
```

Yuqoridagi kod ishlasa-da, u keraksiz takrorlanishni o'z ichiga oladi. Odatda faylni faqat bir marta o'qib, uning mazmunini keyingi qayta ishlash uchun mos formatda saqlash eng yaxshisidir:

```python
people = []
# read the contents of the file and store it in a list
with open("people.csv") as new_file:
    for line in new_file:
        parts = line.split(";")
        people.append((parts[0], int(parts[1]), parts[2]))

# print out the names
for person in people:
    print("Name:", person[0])

# find the oldest
age_of_oldest = -1
for person in people:
    name = person[0]
    age = person[1]
    if age > age_of_oldest:
        age_of_oldest = age
        oldest = name
print("the oldest is", oldest)
```

## CSV fayllarni qayta ishlashni davom ettirish

Keling, quyidagi mazmundagi `grades.csv` fayli bilan davom etaylik:

<sample-data>

Paul;5;4;5;3;4;5;5;4;2;4
Beth;3;4;2;4;4;2;3;1;3;3
Ruth;4;5;5;4;5;5;4;5;4;4

</sample-data>

Quyidagi dastur fayl mazmuni asosida `grades` dictionary-sini yaratadi. Kalitlar talabalar ismlari, har bir kalitga biriktirilgan qiymat esa talaba olgan baholar list-idir. Dastur baholarni butun son qiymatlariga aylantiradi, shunda ularni qayta ishlash osonroq bo'ladi.

```python
grades = {}
with open("grades.csv") as new_file:
    for line in new_file:
        line = line.replace("\n", "")
        parts = line.split(";")
        name = parts[0]
        grades[name] = []
        for grade in parts[1:]:
            grades[name].append(int(grade))

print(grades)
```

<sample-output>

{'Paul': [5, 4, 5, 3, 4, 5, 5, 4, 2, 4], 'Beth': [3, 4, 2, 4, 4, 2, 3, 1, 3, 3], 'Ruth': [4, 5, 5, 4, 5, 5, 4, 5, 4, 4]}

</sample-output>

Endi `grades` dictionary-si mazmuni asosida har bir talaba bo'yicha ba'zi statistik ma'lumotlarni chiqarishimiz mumkin:

```python
for name, grade_list in grades.items():
    best = max(grade_list)
    average = sum(grade_list) / len(grade_list)
    print(f"{name}: best grade {best}, average {average:.2f}")
```

<sample-output>

Paul: best grade 5, average 4.10
Beth: best grade 4, average 2.90
Ruth: best grade 5, average 4.50

</sample-output>

Iltimos, yuqoridagi misoldagi dasturga diqqat bilan qarang. U dastlab biroz murakkab tuyulishi mumkin, lekin bu usul turli xil ma'lumotlarni o'z ichiga olgan fayllarda qo'llanilishi mumkin.

## Keraksiz qatorlar, bo'sh joylar va qator uzilishlarini olib tashlash

Faraz qilaylik, bizda Excel-dan eksport qilingan, ba'zi ismlarni o'z ichiga olgan CSV fayl bor:

```sh
first; last
Paul; Python
Jean; Java
Harry; Haskell
```

Excel ortiqcha bo'sh joylar qo'shishi bilan mashhur. Bu yerda elementlar orasida, har bir nuqtali verguldan keyin qo'shimcha bo'sh joy belgisi bor.

Biz ro'yxatdagi har bir insonning familiyasini chiqarmoqchimiz. Birinchi qatorda ma'lumotlar sarlavhalari bor va uni xavfsiz e'tiborsiz qoldirish mumkin:

```python
last_names = []
with open("people.csv") as new_file:
    for line in new_file:
        parts = line.split(";")
        # ignore the header line
        if parts[0] == "first":
            continue
        last_names.append(parts[1])

print(last_names)
```

Buni bajarish quyidagini chiqaradi

<sample-output>

[' Python\n', ' Java\n', ' Haskell']

</sample-output>

Dastlabki ikkita elementning oxirida qator uzilishi belgisi bor va uchalasining ham boshida qo'shimcha bo'sh joy belgisi bor.

Biz ortiqcha bo'sh joylarni olib tashlash uchun `replace` metod-idan allaqachon foydalangan edik, lekin yanada samaraliroq yechim Python-ning satr boshi va oxiridagi bo'sh joylarni olib tashlaydigan `strip` satr metod-idan foydalanishdir. U barcha bo'sh joylarni, qator uzilishlarini, tabulyatsiyalarni va odatda chiqarilmaydigan boshqa belgilarni olib tashlaydi.

Buni Python konsolida sinab ko'rishingiz mumkin:

```python
>>> " tryout ".strip()
'tryout'
>>> "\n\ntest\n".strip()
'test'
>>>
```

Satrni tozalash dasturga faqat kichik o'zgartirish kiritishni talab qiladi:

```python
last_names = []
with open("people.csv") as new_file:
    for line in new_file:
        parts = line.split(';')
        if parts[0] == "first":
            continue # this was the header line, so it is ignored
        last_names.append(parts[1].strip())
print(last_names)
```

Endi bizda istalgan tartibli chiqish bor:

<sample-output>

['Python', 'Java', 'Haskell']

</sample-output>

Shuningdek, bog'liq `lstrip` va `rstrip` satr metodlari ham mavjud. Ular faqat boshidagi yoki oxiridagi chiqarilmaydigan belgilarni olib tashlaydi, l satrning chap chetini, r esa o'ng chetini bildiradi:

```python
>>> " teststring  ".rstrip()
' teststring'
>>> " teststring  ".lstrip()
'teststring  '
```

## Turli fayllardagi ma'lumotlarni birlashtirish

Dastur qayta ishlaydigan ma'lumotlarning bir nechta faylda tarqoq bo'lishi juda keng tarqalgan. Keling, kompaniya xodimlarining shaxsiy ma'lumotlari `employees.csv` nomli faylda saqlanadigan vaziyatni ko'rib chiqaylik:

```csv
pic;name;address;city
080488-123X;Pekka Mikkola;Vilppulantie 7;00700 Helsinki
290274-044S;Liisa Marttinen;Mannerheimintie 100 A 10;00100 Helsinki
010479-007Z;Arto Vihavainen;Pihapolku 4;01010 Kerava
010499-345K;Leevi Hellas;Tapiolantie 11 B;02000 Espoo
```

Maoshlar alohida `salaries.csv` faylida saqlanadi:

```csv
pic;salary;bonus
080488-123X;3300;0
290274-044S;4150;200
010479-007Z;1300;1200
```

Ikkala fayldagi har bir ma'lumot qatori qaysi insonning ma'lumotlari bilan ishlayotganimizni aniqlaydigan _shaxsiy identifikatsiya kodi_ (personal identity code)ni o'z ichiga oladi. Shaxsiy identifikatsiya kodini umumiy omil sifatida ishlatib, har bir xodimning ismi va maoshini bog'lash oson. Masalan, quyidagi oylik daromadlar ro'yxatini chiqarishimiz mumkin:

<sample-output>

<pre>
incomes:
Pekka Mikkola    3300 euros
Liisa Marttinen  4350 euros
Arto Vihavainen  2500 euros
</pre>

</sample-output>

Bu dastur ikkita dictionary-ni yordamchi ma'lumotlar tuzilmasi sifatida ishlatadi: `names` va `salaries`. Ikkalasi ham kalit sifatida PIC-dan foydalanadi:

```python
names = {}

with open("employees.csv") as new_file:
    for line in new_file:
        parts = line.split(';')
        if parts[0] == "pic":
            continue
        names[parts[0]] = parts[1]

salaries = {}

with open("salaries.csv") as new_file:
    for line in new_file:
        parts = line.split(';')
        if parts[0] == "pic":
            continue
        salaries[parts[0]] = int(parts[1]) +int(parts[2])

print("incomes:")

for pic, name in names.items():
    if pic in salaries:
        salary = salaries[pic]
        print(f"{name:16} {salary} euros")
    else:
        print(f"{name:16} 0 euros")
```

Avval dastur `names` va `salaries` dictionary-larini hosil qiladi. Ularning mazmuni quyidagicha:

```sh
{
    '080488-123X': 'Pekka Mikkola',
    '290274-044S': 'Liisa Marttinen',
    '010479-007Z': 'Arto Vihavainen',
    '010499-345K': 'Leevi Hellas'
}

{
    '080488-123X': 3300,
    '290274-044S': 4350,
    '010479-007Z': 2500
}
```

Dastur oxiridagi `for` sikli xodimlarning ismlarini ularning tegishli maoshlari bilan birlashtiradi.

Dastur shuningdek xodimning pic-i maosh faylida mavjud bo'lmagan holatlarni ham hisobga oladi.

Esingizda bo'lsin, elementlar dictionary-da qaysi tartibda saqlanishi ahamiyatli emas, chunki kalitlar hash qiymatlar asosida qayta ishlanadi.

<programming-exercise name='Kurs baholash, 1-qism' tmcname='part06-04_course_grading_part_1'>

Bu dastur ikkita CSV fayl bilan ishlaydi. Ulardan biri kursdagi ba'zi talabalar haqidagi ma'lumotni o'z ichiga oladi:

```csv
id;first;last
12345678;peter;pythons
12345687;jean;javanese
12345699;alice;adder
```

Ikkinchisi har bir talaba har hafta nechta mashq bajarganini o'z ichiga oladi:

```csv
id;e1;e2;e3;e4;e5;e6;e7
12345678;4;1;1;4;5;2;4
12345687;3;5;3;1;5;4;6
12345699;10;2;2;7;10;2;2
```

Yuqorida ko'rganingizdek, ikkala CSV faylda ham har bir ustunda nima borligini bildiruvchi sarlavha qatori bor.

Iltimos, foydalanuvchidan ushbu ikkita faylning nomlarini so'raydigan, fayllarni o'qiydigan va so'ngra har bir talaba bajargan mashqlarning umumiy sonini chiqaradigan dastur yozing. Agar fayllar mazmuni yuqoridagi misollardagidek bo'lsa, dastur quyidagini chiqarishi kerak:

<sample-output>

Student information: **students1.csv**
Exercises completed: **exercises1.csv**
pekka peloton 21
jaana javanainen 27
liisa virtanen 35

</sample-output>

Maslahat: dasturingizni sinab ko'rayotganda, agar fayl nomlarini doim so'rovda kiritishingiz kerak bo'lsa, sabringiz tezda tugashi mumkin. Foydalanuvchi kiritishini quyidagicha qattiq kodlashingiz mumkin:

```python
if False:
    # this is never executed
    student_info = input("Student information: ")
    exercise_data = input("Exercises completed: ")
else:
    # hard-coded input
    student_info = "students1.csv"
    exercise_data = "exercises1.csv"
```

Dasturning haqiqiy funksionalligi endi `if` operatorining `False` shoxida "yashiringan". U hech qachon bajarilmaydi.

Endi, agar dasturning foydalanuvchi kiritishi bilan ham to'g'ri ishlashini tezda tekshirmoqchi bo'lsangiz, `False`-ni `True` bilan almashtirishingiz mumkin:

```python

if True:
    student_info = input("Student information: ")
    exercise_data = input("Exercises completed: ")
else:
    # now this is the False branch, and is never executed
    student_info = "students1.csv"
    exercise_data = "exercises1.csv"
```

Dasturingiz to'g'ri ishlashini tekshirganingizdan keyin, kiritishni so'raydigan buyruqlarni saqlab qolgan holda `if` tuzilmasini olib tashlashingiz mumkin.

**Eslatma:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.

**Eslatma 2:** Agar Visual Studio faylni topa olmasa va imlo xatolari yo'qligini tekshirgan bo'lsangiz, [ushbu ko'rsatmalarga](/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file) qarang.

</programming-exercise>

<programming-exercise name='Kurs baholash, 2-qism' tmcname='part06-05_course_grading_part_2'>

Keling, oldingi mashqda yaratilgan dasturni kengaytiraylik. Endi har bir talabaga berilgan imtihon ballari ham CSV faylda saqlanadi. Fayl mazmuni quyidagi formatga amal qiladi:

```csv
id;e1;e2;e3
12345678;4;1;4
12345687;3;5;3
12345699;10;2;2
```

Yuqoridagi misolda talaba raqami 12345678 bo'lgan talabaga imtihonda 4+1+4 ball berilgan, bu jami 9 ballga teng. 

Dastur yana foydalanuvchidan fayllar nomlarini so'rashi kerak. So'ngra dastur fayllarni qayta ishlab, har bir talaba uchun baho chiqarishi kerak.

<sample-output>

Student information: **students1.csv**
Exercises completed: **exercises1.csv**
Exam points: **exam_points1.csv**
pekka peloton 0
jaana javanainen 1
liisa virtanen 3

</sample-output>

Har bir bajarilgan mashq _mashq ballari_ hisobiga qo'shiladi, shunday qilib mashqlarning kamida 10 % ini bajarish 1 ball, kamida 20 % ini bajarish 2 ball va hokazo beradi. Barcha 40 ta mashqni bajarish 10 ball beradi. Beriladigan ballar soni doim butun son bo'ladi.

Kursning yakuniy bahosi imtihon va mashq ballari yig'indisiga asoslanib, quyidagi jadvalga muvofiq aniqlanadi:

imtihon ballari + mashq ballari   | baho
:--:|:----:
0-14 | 0 (o'ta olmadi)
15-17 | 1
18-20 | 2
21-23 | 3
24-27 | 4
28- | 5

**Eslatma:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.

</programming-exercise>

<programming-exercise name='Kurs baholash, 3-qism' tmcname='part06-06_course_grading_part_3'>

Bu mashq oldingisidan davom etadi. Endi biz CSV fayllar asosida ba'zi statistik ma'lumotlarni chiqaramiz.

<sample-output>

Student information: **students1.csv**
Exercises completed: **exercises1.csv**
Exam points: **exam_points1.csv**
<pre>
name                          exec_nbr  exec_pts. exm_pts.  tot_pts.  grade
pekka peloton                 21        5         9         14        0
jaana javanainen              27        6         11        17        1
liisa virtanen                35        8         14        22        3
</pre>

</sample-output>

Har bir qator bitta talaba haqidagi ma'lumotni o'z ichiga oladi. Bajarilgan mashqlar soni, berilgan mashq ballari soni, berilgan imtihon ballari soni, berilgan umumiy ballar soni va baho tartibli ustunlarda ko'rsatiladi. Ism uchun ustun kengligi 30 belgi bo'lishi, boshqa ustunlar esa 10 belgi kenglikda bo'lishi kerak.

Bu yerda [4-qism](/part-4/5-print-statement-formatting)da ko'rib chiqilgan f-string-lar foydali bo'lishi mumkin.

F-string-lar ustunlarni tekislashda satrlar va sonlarni farqlaydi:

```python
word = "python"
print(f"{word:10}continues")
print(f"{word:>10}continues")
```

<sample-output>

<pre>
python    continues
    pythoncontinues
</pre>

</sample-output>

Yuqorida ko'rganingizdek, sukut bo'yicha satrlar ular uchun belgilangan maydonning _chap_ chetiga tekislanadi. O'ng chetga tekislash uchun `>` belgisidan foydalanish mumkin.

Son qiymatlarida mantiq teskari:

```python
number = 42
print(f"{number:10}continues")
print(f"{number:<10}continues")
```

<sample-output>

<pre>
        42continues
42        continues
</pre>

</sample-output>

Sonlarda sukut bo'yicha xatti-harakat _o'ng_ chetga tekislashdir. Chap chetga tekislash uchun `<` belgisidan foydalanish mumkin.

**Eslatma:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.

</programming-exercise>

<programming-exercise name="Imlo tekshirgich" tmcname='part06-07_spellchecker'>

Iltimos, foydalanuvchidan matn kiritishni so'raydigan dastur yozing. Dasturingiz imlo tekshiruvini amalga oshirishi va foydalanuvchiga shunday fikr-mulohaza chiqarishi kerakki, barcha noto'g'ri yozilgan so'zlar atrofida yulduzchalar bo'lsin. Iltimos, quyidagi ikkita misolga qarang:

<sample-output>

Write text: **We use ptython to make a spell checker**
<pre>
We use *ptython* to make a spell checker
</pre>

</sample-output>

<sample-output>

Write text: **This is acually a good and usefull program**
<pre>
This is *acually* good and *usefull* program
</pre>

</sample-output>

Harflar registri dasturingiz ishlashi uchun ahamiyatsiz bo'lishi kerak.

Mashq shablonida imlo tekshirgich to'g'ri deb qabul qilishi kerak bo'lgan barcha so'zlarni o'z ichiga olgan `wordlist.txt` fayli bor.

**Eslatma:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.

**Eslatma 2** Agar Visual Studio faylni topa olmasa va imlo xatolari yo'qligini tekshirgan bo'lsangiz, [ushbu ko'rsatmalarga](/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file) qarang.


</programming-exercise>

<programming-exercise name='Retsept qidirish' tmcname='part06-08_recipe_search'>

Bu mashq foydalanuvchiga retseptlarni nomi, tayyorlash vaqti yoki ishlatiladigan ingredientlar bo'yicha qidirish imkonini beradigan dastur yaratish haqida. Dastur retseptlarni foydalanuvchi bergan fayldan o'qishi kerak.

Har bir retsept uch yoki undan ortiq qatordan iborat. Birinchi qatorda retsept nomi, ikkinchi qatorda daqiqalarda tayyorlash vaqtini ifodalovchi butun son, qolgan qator yoki qatorlarda esa ishlatiladigan ingredientlar bor, har bir qatorda bittadan. Retsept bo'sh qator bilan tugaydi, faqat fayldagi oxirgi retsept bundan mustasno, u shunchaki fayl oxiri bilan tugaydi. Shunday qilib, bitta faylda bir nechta retsept bo'lishi mumkin, quyidagi misoldagidek.

```sh
Pancakes
15
milk
eggs
flour
sugar
salt
butter

Meatballs
45
mince
eggs
breadcrumbs

Tofu rolls
30
tofu
rice
water
carrot
cucumber
avocado
wasabi

Cake pops
60
milk
bicarbonate
eggs
salt
sugar
cardamom
butter
```

**Maslahat:** avval fayldagi barcha qatorlarni o'qib, ularni list-ga solish yaxshi bo'lishi mumkin, shunda uni mashqda tasvirlangan tarzda boshqarish osonroq bo'ladi.

#### Retseptlarni retsept nomi bo'yicha qidirish 

Iltimos, argument sifatida fayl nomi va qidiruv satrini oladigan `search_by_name(filename: str, word: str)` nomli function yozing. Function faylni ko'rib chiqishi va _nomida_ berilgan qidiruv satri bor barcha retseptlarni tanlashi kerak. Bu retseptlarning nomlari so'ngra list-da qaytariladi.

Function ishlashiga misol:

```python
found_recipes = search_by_name("recipes1.txt", "cake")

for recipe in found_recipes:
    print(recipe)
```

<sample-output>

Pancakes
Cake pops

</sample-output>

Yuqoridagi misolda ko'rganingizdek, harflar registri ahamiyatsiz. _cake_ qidiruv so'zi _Pancakes_ va _Cake pops_ ikkalasini ham qaytaradi, garchi ikkinchisi bosh harf bilan yozilgan bo'lsa ham.

**Eslatma:** Agar Visual Studio faylni topa olmasa va imlo xatolari yo'qligini tekshirgan bo'lsangiz, [ushbu ko'rsatmalarga](/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file) qarang.

#### Retseptlarni tayyorlash vaqti bo'yicha qidirish

Iltimos, argument sifatida fayl nomi va butun sonni oladigan `search_by_time(filename: str, prep_time: int)` nomli function yozing. Function faylni ko'rib chiqishi va tayyorlash vaqti ko'pi bilan berilgan songa teng bo'lgan barcha retseptlarni tanlashi kerak.

Bu retseptlarning nomlari yana list-da qaytariladi, lekin har bir nomga tayyorlash vaqti qo'shilishi kerak. Iltimos, quyidagi misolga qarang.

```python
found_recipes = search_by_time("recipes1.txt", 20)

for recipe in found_recipes:
    print(recipe)
```

<sample-output>

Pancakes, preparation time 15 min

</sample-output>

#### Retseptlarni ingredientlar bo'yicha qidirish

**Ogohlantirish:** mashqning bu uchinchi qismi avvalgi ikkitasidan ancha murakkabroq. Agar oldinga siljimayotganingizni his qilsangiz, davom etib, materialning ushbu qismidagi boshqa mashqlarni bajarib, keyinroq vaqtingiz bo'lsa bu mashqqa qaytish foydali bo'lishi mumkin. Esingizda bo'lsin, uchinchi qismni bajarmagan bo'lsangiz ham, bu mashqning dastlabki ikki qismini topshirib, ball olishingiz mumkin.

Iltimos, argument sifatida fayl nomi va qidiruv satrini oladigan `search_by_ingredient(filename: str, ingredient: str)` nomli function yozing. Function faylni ko'rib chiqishi va _ingredientlarida_ berilgan qidiruv satri bor barcha retseptlarni tanlashi kerak.

Bu retseptlarning nomlari ikkinchi qismdagidek list-da qaytariladi, tayyorlash vaqti qo'shilgan holda. Iltimos, quyidagi misolga qarang.

```python
found_recipes = search_by_ingredient("recipes1.txt", "eggs")

for recipe in found_recipes:
    print(recipe)
```

<sample-output>

Pancakes, preparation time 15 min
Meatballs, preparation time 45 min
Cake pops, preparation time 60 min

</sample-output>

</programming-exercise>

<programming-exercise name='Shahar velosipedlari' tmcname='part06-09_city_bikes'>

Ushbu mashqda biz [Xelsinkidagi shahar velosipedlari](https://www.hsl.fi/en/citybikes) stansiyalarining joylashuv ma'lumotlarini o'z ichiga olgan fayl bilan ishlash uchun ba'zi function-lar yozamiz.

Har bir fayl quyidagi formatga amal qiladi:

```csv
Longitude;Latitude;FID;name;total_slot;operative;id
24.950292890004903;60.155444793742276;1;Kaivopuisto;30;Yes;001
24.956347471358754;60.160959093887129;2;Laivasillankatu;12;Yes;002
24.944927399779715;60.158189199971673;3;Kapteeninpuistikko;16;Yes;003
```

Har bir stansiya faylda bitta qatorga ega. Qator stansiyaning koordinatalari, nomi va boshqa identifikatsiya ma'lumotlarini o'z ichiga oladi.

#### Stansiyalar orasidagi masofa

Avval `get_station_data(filename: str)` nomli function yozing. Bu function fayldagi barcha stansiyalarning nomlari va joylashuvlarini o'qishi va ularni quyidagi formatdagi dictionary-da qaytarishi kerak:

<sample-output>

<pre>
{
  "Kaivopuisto": (24.950292890004903, 60.155444793742276),
  "Laivasillankatu": (24.956347471358754, 60.160959093887129),
  "Kapteeninpuistikko": (24.944927399779715, 60.158189199971673)
}
</pre>

</sample-output>

Dictionary kalitlari stansiyalar nomlari, biriktirilgan qiymat esa stansiyaning joylashuv koordinatalarini o'z ichiga olgan tuple (kortej)dir. Tuple-ning birinchi elementi _Longitude_ maydoni, ikkinchisi esa _Latitude_ maydoni.

Keyin argument sifatida berilgan ikkita stansiya orasidagi masofani qaytaradigan `distance(stations: dict, station1: str, station2: str)` nomli function yozing.

Masofa Pifagor teoremasi yordamida hisoblanadi. Quyidagi ko'paytirish koeffitsiyentlari Xelsinki hududida kenglik va uzunlikni kilometrlardagi masofalarga aylantirish uchun taxminiy qiymatlardir.

```python
# we will need the function sqrt from the math module 
import math

x_km = (longitude1 - longitude2) * 55.26
y_km = (latitude1 - latitude2) * 111.2
distance_km = math.sqrt(x_km**2 + y_km**2)
```

Function ishlashiga ba'zi misollar:

```python
stations = get_station_data('stations1.csv')
d = distance(stations, "Designmuseo", "Hietalahdentori")
print(d)
d = distance(stations, "Viiskulma", "Kaivopuisto")
print(d)
```

<sample-output>

0.9032737292463177
0.7753594392019532

</sample-output>

**Eslatma:** Agar Visual Studio faylni topa olmasa va imlo xatolari yo'qligini tekshirgan bo'lsangiz, [ushbu ko'rsatmalarga](/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file) qarang.

#### Eng katta masofa

Iltimos, ro'yxatdagi bir-biridan eng katta masofada joylashgan ikkita stansiyani aniqlaydigan `greatest_distance(stations: dict)` nomli function yozing. Function tuple qaytarishi kerak, uning dastlabki ikkita elementi ikkita stansiyaning nomlari, uchinchi elementi esa ular orasidagi masofa bo'lishi kerak.

```python
stations = get_station_data('stations1.csv')
station1, station2, greatest = greatest_distance(stations)
print(station1, station2, greatest)
```

<sample-output>

Laivasillankatu Hietalahdentori 1.478708873076181

</sample-output>

</programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="69694e01-4c47-5b9d-8a00-b0d96a477dc7"></quiz>
-->
