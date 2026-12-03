---
path: '/part-7/4-data-processing'
title: "Ma'lumotlarni qayta ishlash"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz CSV fayllarini qayta ishlash uchun moduldan foydalanishni bilib olasiz
- Siz JSON fayllarini qayta ishlash uchun moduldan foydalanishni bilib olasiz
- Siz internetdan fayllarni olishni va o'qishni o'rganasiz

</text-box>

## CSV fayllarini o'qish

CSV shunchalik oddiy formatki, hozirgacha biz unga qo'lda yozilgan kod bilan murojaat qilib kelganmiz. Biroq Python standart kutubxonasida CSV fayllari bilan ishlash uchun tayyor modul bor: [csv](https://docs.python.org/3/library/csv.html). U quyidagicha ishlaydi:

```python
import csv

with open("test.csv") as my_file:
    for line in csv.reader(my_file, delimiter=";"):
        print(line)
```

Yuqoridagi kod `test.csv` CSV faylidagi barcha qatorlarni o'qiydi, har bir qator mazmunini `;` delimiter (ajratuvchi) yordamida ro'yxatga ajratadi va har bir ro'yxatni chiqaradi. Aytaylik, qatorlar mazmuni quyidagicha bo'lsin:

```x
012121212;5
012345678;2
015151515;4
```

Kod quyidagini chiqaradi:

<sample-output>

['012121212', '5']
['012345678', '2']
['015151515', '4']

</sample-output>

CSV formati shunchalik oddiy bo'lsa, `split` funksiyasidan ham foydalanish mumkin ekan, alohida modulning nima keragi bor? Birinchidan, modul shunday tuzilganki, fayldagi qiymatlar ajratuvchi belgini o'z ichiga olishi mumkin bo'lgan satrlar bo'lsa ham, u to'g'ri ishlaydi. Agar fayldagi qaysidir qator quyidagicha ko'rinsa

```x
"aaa;bbb";"ccc;ddd"
```

yuqoridagi kod quyidagini chiqaradi:

<sample-output>

['aaa;bbb', 'ccc;ddd']

</sample-output>

`split` funksiyasidan foydalanish satrlar ichidan ham ajratib yuborgan bo'lardi. Bu esa ehtimol ma'lumotlarni va shu bilan birga dasturimizni buzgan bo'lardi.

## JSON fayllarini o'qish {#reading-json-files}

CSV mashina o'qiy oladigan ko'plab ma'lumot formatlaridan biri xolos. [JSON](https://www.json.org/json-en.html) boshqasi bo'lib, ma'lumotlarni ilovalar orasida uzatish kerak bo'lganda tez-tez ishlatiladi.

JSON fayllari qat'iy formatga ega matnli fayllar bo'lib, inson ko'zi uchun CSV formatiga qaraganda biroz noqulayroq bo'lishi mumkin. Quyidagi misol ba'zi kurslar haqida ma'lumot o'z ichiga olgan `courses.json` faylidan foydalanadi:

```x
[
    {
        "name": "Introduction to Programming",
        "abbreviation": "ItP",
        "periods": [1, 3]
    },
    {
        "name": "Advanced Course in Programming",
        "abbreviation": "ACiP",
        "periods": [2, 4]
    },
    {
        "name": "Database Application",
        "abbreviation": "DbApp",
        "periods": [1, 2, 3, 4]
    }
]
```

JSON faylining tuzilishi sizga endi ancha tanish ko'rinishi mumkin. Yuqoridagi JSON fayli uchta Python lug'atini o'z ichiga olgan Python ro'yxatiga aynan o'xshaydi.

Standart kutubxonada JSON fayllari bilan ishlash uchun modul bor: [json](https://docs.python.org/3/library/json.html). `loads` funksiyasi JSON formatida berilgan istalgan argumentni olib, uni Python ma'lumotlar strukturasiga aylantiradi. Demak, `courses.json` faylini quyidagi kod bilan qayta ishlash

```python
import json

with open("courses.json") as my_file:
    data = my_file.read()

courses = json.loads(data)
print(courses)
```

quyidagini chiqaradi:

<sample-output>

[{'name': 'Introduction to Programming', 'abbreviation': 'ItP', 'periods': [1, 3]}, {'name': 'Advanced Course in Programming', 'abbreviation': 'ACiP', 'periods': [2, 4]}, {'name': 'Database Application', 'abbreviation': 'DbApp', 'periods': [1, 2, 3, 4]}]

</sample-output>

Agar har bir kursning nomini ham chiqarmoqchi bo'lsak, dasturimizni `for` sikli bilan kengaytirishimiz mumkin:

```python
for course in courses:
    print(course["name"])
```

<sample-output>

Introduction to Programming
Advanced Course in Programming
Database Application

</sample-output>


<programming-exercise name='Handling JSON files' tmcname='part07-12_json_files'>

Keling, talabalar haqida ba'zi ma'lumotlarni quyidagi formatda o'z ichiga olgan JSON fayliga qaraylik:

```json
[
    {
        "name": "Peter Pythons",
        "age": 27,
        "hobbies": [
            "coding",
            "knitting"
        ]
    },
    {
        "name": "Jean Javanese",
        "age": 24,
        "hobbies": [
            "coding",
            "rock climbing",
            "reading"
        ]
    }
]
```

Iltimos, yuqoridagi formatdagi JSON faylini o'qiydigan va mazmunini quyida ko'rsatilganidek chiqaradigan `print_persons(filename: str)` nomli function yozing. Fayl istalgan sonli yozuvlarni o'z ichiga olishi mumkin.

<sample-output>

Peter Pythons 27 years (coding, knitting)
Jean Javanese 24 years (coding, rock climbing, reading)

</sample-output>

Hobbilar JSON faylida uchragan tartibda keltirilishi kerak.

</programming-exercise>

## Internetdan fayl olish

Python standart kutubxonasida onlayn kontent bilan ishlash uchun modullar ham bor va foydali funksiyalardan biri [urllib.request.urlopen](https://docs.python.org/3/library/urllib.request.html#urllib.request.urlopen). Butun modul bilan tanishib chiqishingiz tavsiya etiladi, ammo quyidagi misol funksiyani tushunib olishingiz uchun yetarli bo'lishi kerak. U internetdan kontent olish uchun ishlatilishi mumkin, shunda uni dasturlaringizda qayta ishlash mumkin bo'ladi.

Quyidagi kod Helsinki universiteti bosh sahifasining mazmunini chiqaradi:

```python
import urllib.request

my_request = urllib.request.urlopen("https://helsinki.fi")
print(my_request.read())
```

Inson ko'zi uchun mo'ljallangan sahifalar kodi chiqarilganda odatda unchalik chiroyli ko'rinmaydi. Biroq quyidagi misollarda biz onlayn manbadagi mashina o'qiy oladigan _ma'lumotlar_ bilan ishlaymiz. Onlayn mavjud bo'lgan mashina o'qiy oladigan ma'lumotlarning aksariyati JSON formatida.

<programming-exercise name='Course statistics' tmcname='part07-13_course_statistics'>

#### Faol kurslar ro'yxatini olish

<https://studies.cs.helsinki.fi/stats-mock/api/courses> manzilida Helsinki universiteti Kompyuter fanlari kafedrasi taklif qiladigan ba'zi kurslar haqida asosiy ma'lumotlarni JSON formatida topasiz.

Iltimos, hozirda faol bo'lgan (`enabled` maydoni `true` qiymatiga ega) barcha kurslar ma'lumotlarini oladigan `retrieve_all()` nomli function yozing. Ular quyidagi formatda kortejlar ro'yxati sifatida qaytarilishi kerak:

<sample-output>

<pre>
[
    ('Full Stack Open 2020', 'ofs2019', 2020, 201),
    ('DevOps with Docker 2019', 'docker2019', 2019, 36),
    ('DevOps with Docker 2020', 'docker2020', 2020, 36),
    ('Beta DevOps with Kubernetes', 'beta-dwk-20', 2020, 28)
]
</pre>

</sample-output>

Har bir kortej asl ma'lumotlardan quyidagi maydonlarni o'z ichiga oladi:

- kursning nomi: `fullName`
- `name`
- `year`
- `exercises` ichida keltirilgan qiymatlar yig'indisi


**Diqqat**: Ma'lumotlarni `urllib.request.urlopen` funksiyasi bilan olishingiz shart, aks holda avtomatik testlar to'g'ri ishlamasligi mumkin.

**Diqqat 2:** Testlar internetdan olingan ma'lumotlarni biroz o'zgartiradigan qilib tuzilgan, shunda siz qaytariladigan qiymatlarni qattiq kodlab qo'ymaysiz.

**Diqqat 3:** Ba'zi Mac foydalanuvchilari quyidagi muammoga duch kelishgan:

```sh
File "/Library/Frameworks/Python.framework/Versions/3.8/lib/python3.8/urllib/request.py", line 1353, in do_open
    raise URLError(err)
urllib.error.URLError: <urlopen error [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: unable to get local issuer certificate (_ssl.c:1124)>
```

Yechim Python kompyuteringizda qanday o'rnatilganiga bog'liq. Ba'zi hollarda terminalda quyidagini bajarish yordam beradi:

```sh
cd "/Applications/Python 3.8/"
sudo "./Install Certificates.command
```

Yuqoridagi `cd` buyrug'ida ishlatilgan yo'l o'rnatilgan Python versiyasiga bog'liq. Yo'l, masalan, `"/Applications/Python 3.9/"` ham bo'lishi mumkin.

Muammoga [turli yechimlar](https://stackoverflow.com/questions/27835619/urllib-and-ssl-certificate-verify-failed-error) taklif qilingan.

Ba'zilar foydali deb topgan usul:

```python
import urllib.request
import json
import ssl # add this library to your import section

def retrieve_all():
    # add the following line to the beginning of all your functions
    context = ssl._create_unverified_context()
    # the rest of your function
```

Yana bir mumkin bo'lgan aylanib o'tish usuli:

 ```python
import urllib.request
import certifi # add this library to your import section
import json

def retrieve_all():
    address = "https://studies.cs.helsinki.fi/stats-mock/api/courses"
    # add a second argument to the function call
    request = urllib.request.urlopen(address, cafile=certifi.where())
    # the rest of your function
```

#### Bitta kurs ma'lumotlarini olish

Har bir kursning o'z URL manzili ham bor, u yerda kurs haqida batafsilroq haftalik ma'lumotlar mavjud. URL manzillar <https://studies.cs.helsinki.fi/stats-mock/api/courses/****/stats> formatiga amal qiladi, bunda yulduzchalar o'rniga murojaat qilmoqchi bo'lgan kursingizning `name` maydoni mazmunini qo'yasiz.

Masalan, `docker2019` kursining ma'lumotlari <https://studies.cs.helsinki.fi/stats-mock/api/courses/docker2019/stats> manzilida joylashgan.

Iltimos, belgilangan kurs statistikasini dictionary (lug'at) formatida qaytaradigan `retrieve_course(course_name: str)` nomli function yozing.

Masalan, `retrieve_course("docker2019")` funksiya chaqiruvi quyidagi mazmundagi lug'atni qaytaradi:

<sample-output>

<pre>
{
    'weeks': 4,
    'students': 220,
    'hours': 5966,
    'hours_average': 27,
    'exercises': 4988,
    'exercises_average': 22
}
</pre>

</sample-output>

Lug'atdagi qiymatlar quyidagicha aniqlanadi:

- `weeks`: olingan JSON obyekt literallari soni
- `students`: barcha haftalardagi talabalarning maksimal soni
- `hours`: turli haftalardagi barcha `hour_total` qiymatlarining yig'indisi
- `hours_average`: `hours` qiymatining `students` qiymatiga bo'linmasi (eng yaqin butun songa pastga yaxlitlangan)
- `exercises`: turli haftalardagi barcha `exercise_total` qiymatlarining yig'indisi
- `exercises_average`: `exercises` qiymatining `students` qiymatiga bo'linmasi (eng yaqin butun songa pastga yaxlitlangan)

**Diqqat**: Mashqning 1-qismidagi eslatmalarga qarang, ular bu yerda ham amal qiladi.

**Diqqat 2**: Python [math](https://docs.python.org/3/library/math.html) modulida butun sonlarni pastga yaxlitlash uchun foydali funksiya bor.

</programming-exercise>

<programming-exercise name='Who cheated' tmcname='part07-14_who_cheated'>

`start_times.csv` fayli dasturlash imtihoni uchun individual boshlanish vaqtlarini `name;hh:mm` formatida o'z ichiga oladi. Masalan:

```csv
jarmo;09:00
timo;18:42
kalle;13:23
```

Bundan tashqari, `submissions.csv` fayli alohida mashqlar bo'yicha ballar va topshirish vaqtlarini o'z ichiga oladi. Bu yerda format `name;task;points;hh:mm`. Masalan:

```csv
jarmo;1;8;16:05
timo;2;10;21:22
jarmo;2;10;19:15
jne...
```

Vazifangiz imtihon topshiriqlariga 3 soatdan ortiq vaqt sarflagan talabalarni topishdir. Ya'ni, _istalgan_ topshirig'i imtihon boshlanish vaqtidan 3 soatdan ortiq keyin topshirilgan har bir talaba aldovchi deb belgilanadi. Har bir talaba uchun bitta topshiriq bo'yicha bir nechta topshirish bo'lishi mumkin. Barcha vaqtlar bir kun ichida deb hisoblashingiz mumkin.

Iltimos, aldagan talabalarning ismlarini o'z ichiga olgan ro'yxatni qaytaradigan `cheaters()` nomli function yozing

</programming-exercise>

<programming-exercise name='Who cheated, version 2' tmcname='part07-15_who_cheated_2'>

Oldingi mashqdagi CSV fayllari yana sizning ixtiyoringizda. Iltimos, talabalar olgan yakuniy imtihon ballarini quyidagi mezonlarga muvofiq lug'at formatida qaytaradigan `final_points()` nomli function yozing:

* Agar bitta topshiriq bo'yicha bir nechta topshirish bo'lsa, eng ko'p ball olgan topshirish hisobga olinadi.
* Agar topshirish boshlanish vaqtidan 3 soatdan ortiq keyin qilingan bo'lsa, u e'tiborga olinmaydi.

Topshiriqlar 1 dan 8 gacha raqamlangan va har bir topshirish 0 dan 6 gacha ball bilan baholanadi.

Qaytarilgan lug'atda kalit talabaning ismi, qiymat esa talaba olgan jami ball bo'lishi kerak.

Maslahat: har bir talabaning topshiriqlari va topshirish vaqtlarini qayta ishlashda ichma-ich joylashgan lug'atlar yaxshi yondashuv bo'lishi mumkin.

</programming-exercise>

## Modullarni izlash

Rasmiy Python hujjatlarida standart kutubxonada mavjud barcha modullar haqida ma'lumot bor:

* https://docs.python.org/3/library/

Standart kutubxonadan tashqari, internet turli maqsadlar uchun erkin foydalanish mumkin bo'lgan Python modullariga to'la. Ba'zi keng qo'llaniladigan modullar bu yerda keltirilgan:

* https://wiki.python.org/moin/UsefulModules

<programming-exercise name='Spell checker, version 2' tmcname='part07-16_spellchecker_2'>

Ushbu mashqda siz [oldingi qismdagi](/part-6/1-reading-files) Spell checker (imlo tekshiruvchi)ning yaxshilangan versiyasini yozasiz.

Oldingi versiyadagi kabi, dastur foydalanuvchidan matn qatorini kiritishni so'rashi kerak. So'ng dasturingiz imlo tekshiruvini bajarishi va foydalanuvchiga qayta aloqa chiqarishi kerak, shunda xato yozilgan so'zlarning atrofida yulduzchalar bo'ladi. Bundan tashqari, _dastur xato yozilgan so'zlar uchun takliflar ro'yxatini chiqarishi kerak_.

Iltimos, quyidagi ikkita misolga qarang.

<sample-output>

write text: **We use ptython to make a spell checker**
<pre>
We use *ptython* to make a spell checker
suggestions:
ptython: python, pythons, typhon
</pre>

</sample-output>

<sample-output>

write text: **this is acually a good and usefull program**
<pre>
this is *acually* a good and *usefull* program
suggestions:
acually: actually, tactually, factually
usefull: usefully, useful, museful
</pre>

</sample-output>

Takliflar [get\_close\_matches](https://docs.python.org/3/library/difflib.html#difflib.get_close_matches) funksiyasi bilan aniqlanishi kerak, bu funksiya Python standart kutubxonasining [difflib](https://docs.python.org/3/library/difflib.html) modulida joylashgan.

**Diqqat**: Avtomatik testlar to'g'ri ishlashi uchun funksiyadan "standart sozlamalar" bilan foydalaning. Ya'ni, funksiyaga faqat ikkita argument bering: xato yozilgan so'z va so'zlar ro'yxati.

</programming-exercise>

<!---
<quiz id="311e3116-a763-50b5-b79e-056fdccb3394"></quiz>
-->
