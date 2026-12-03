---
path: '/part-7/3-times-and-dates'
title: 'Vaqt va sanalar'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz Python kodida sanalar va vaqt bilan ishlashni bilib olasiz
- Siz `datetime` object (obyekt)larini yaratishni va ulardan foydalanishni o'rganasiz
- Siz ikki sana yoki vaqtni solishtirishni va ular orasidagi farqni hisoblashni bilib olasiz

</text-box>

## datetime obyekti

Python [datetime](https://docs.python.org/3/library/datetime.html?highlight=datetime#datetime.datetime) moduli joriy sana va vaqtni o'z ichiga olgan datetime obyektini qaytaradigan [now](https://docs.python.org/3/library/datetime.html?highlight=datetime#datetime.datetime.now) funksiyasini o'z ichiga oladi. Datetime obyektining standart chiqishi quyidagicha ko'rinadi:

```python
from datetime import datetime

my_time = datetime.now()
print(my_time)
```

<sample-output>

2021-10-19 08:46:49.311393

</sample-output>

Obyektni o'zingiz ham aniqlashingiz mumkin:

```python
from datetime import datetime

my_time = datetime(1952, 12, 24)
print(my_time)
```

<sample-output>

1952-12-24 00:00:00

</sample-output>

Standart bo'yicha vaqt yarim tunga o'rnatiladi, chunki yuqoridagi misolda kun vaqtini bermadik.

Datetime obyektining turli elementlariga quyidagicha murojaat qilish mumkin:

```python
from datetime import datetime

my_time = datetime(1952, 12, 24)
print("Day:", my_time.day)
print("Month:", my_time.month)
print("Year:", my_time.year)
```

<sample-output>

Day: 24
Month: 12
Year: 1952

</sample-output>

Kun vaqtini ham ko'rsatish mumkin. Aniqlik quyida ko'rib turganingizdek turlicha bo'lishi mumkin:

```python
from datetime import datetime

pv1 = datetime(2021, 6, 30, 13)     # 30.6.2021 at 1PM
pv2 = datetime(2021, 6, 30, 18, 45) # 30.6.2021 at 6.45PM
```

## Vaqtlarni solishtirish va ular orasidagi farqni hisoblash

Tanish taqqoslash operator-lari datetime obyektlarida ham ishlaydi:

```python
from datetime import datetime

time_now = datetime.now()
midsummer = datetime(2021, 6, 26)

if time_now < midsummer:
    print("It is not yet Midsummer")
elif time_now == midsummer:
    print("Happy Midsummer!")
elif time_now > midsummer:
    print("It is past Midsummer")
```

<sample-output>

It is past Midsummer

</sample-output>

Ikki datetime obyekti orasidagi farqni oddiy ayirish operatori bilan hisoblash mumkin:

```python
from datetime import datetime

time_now = datetime.now()
midsummer = datetime(2021, 6, 26)

difference = midsummer - time_now
print("Midsummer is", difference.days, "days away")
```

<sample-output>

Midsummer is -116 days away

</sample-output>

Eslatma: datetime ayirishning natijasi [timedelta](https://docs.python.org/3/library/datetime.html?highlight=datetime#timedelta-objects) obyektidir. U `datetime` obyektiga qaraganda kamroq imkoniyatlarga ega. Masalan, `timedelta` obyektida kunlar sonini olish mumkin, lekin yillar sonini olib bo'lmaydi, chunki yilning uzunligi turlicha bo'ladi. `timedelta` obyekti `days`, `seconds` va `microseconds` attribute (atribut)larini o'z ichiga oladi. Boshqa o'lchovlarni argument sifatida berish mumkin, ammo ular ichkarida o'zgartiriladi.

Xuddi shunday, `datetime` va `timedelta` obyektlari orasida qo'shish ham mavjud. Natija `datetime` obyektiga belgilangan kunlar (yoki haftalar, soniyalar va hokazo) soni qo'shilganda hosil bo'ladigan `datetime` bo'ladi:

```python
from datetime import datetime, timedelta
midsummer = datetime(2021, 6, 26)

one_week = timedelta(days=7)
week_from_date = midsummer + one_week

print("A week after Midsummer it will be", week_from_date)

long_time = timedelta(weeks=32, days=15)

print("32 weeks and 15 days after Midsummer it will be", midsummer + long_time)
```

<sample-output>

A week after Midsummer it will be 2021-07-03 00:00:00
32 weeks and 15 days after Midsummer it will be 2022-02-20 00:00:00

</sample-output>

Keling, yuqoriroq aniqlik qanday ishlashini ko'raylik:

```python
time_now = datetime.now()
midnight = datetime(2021, 6, 30)
difference = midnight - time_now
print(f"Midnight is still {difference.seconds} seconds away")
```

<sample-output>

Midnight is still 8188 seconds away

</sample-output>

<programming-exercise name='How old' tmcname='part07-09_how_old'>

Iltimos, foydalanuvchidan tug'ilgan sanasini so'raydigan va keyin foydalanuvchi yangi ming yillik arafasida necha yoshda bo'lganini chiqaradigan dastur yozing. Dastur kun, oy va yilni alohida so'rashi hamda yoshni kunlarda chiqarishi kerak. Quyidagi misollarga qarang:

<sample-output>

Day: **10**
Month: **9**
Year: **1979**
You were 7417 days old on the eve of the new millennium.

</sample-output>

<sample-output>

Day: **28**
Month: **3**
Year: **2005**
You weren't born yet on the eve of the new millennium.

</sample-output>

Argument sifatida berilgan barcha kun-oy-yil kombinatsiyalari to'g'ri sanalar bo'ladi deb hisoblashingiz mumkin. Ya'ni, 31-fevral kabi sana bo'lmaydi. 

</programming-exercise>

<programming-exercise name='Valid PIC?' tmcname='part07-10_valid_pic'>

Ushbu mashqda siz Finlyandiya shaxsiy identifikatsiya kodlarini (PIC) tekshirasiz. 

Iltimos, argument sifatida berilgan PIC to'g'ri yoki noto'g'riligiga qarab `True` yoki `False` qaytaradigan `is_it_valid(pic: str)` nomli function yozing. Finlyandiya PIC-lari `ddmmyyXyyyz` formatiga amal qiladi, bunda `ddmmyy` tug'ilgan sanani o'z ichiga oladi, `X` asr belgisi, `yyy` shaxsiy identifikator va `z` nazorat belgisi.

Dastur to'g'riligini quyidagi uchta mezon bo'yicha tekshirishi kerak:

* Kodning birinchi yarmi `ddmmyy` formatidagi to'g'ri, mavjud sana bo'lishi kerak.
* Asr belgisi `+` (1800-yillar), `-` (1900-yillar) yoki `A` (2000-yillar) bo'lishi kerak.
* Nazorat belgisi to'g'ri bo'lishi kerak.

Nazorat belgisi quyidagicha hisoblanadi: tug'ilgan sana va shaxsiy identifikatordan hosil bo'lgan to'qqiz xonali son 31 ga bo'linadi va qoldiq bilan ko'rsatilgan indeksdagi belgi `0123456789ABCDEFHJKLMNPRSTUVWXY` satridan tanlanadi. Masalan, qoldiq 12 bo'lsa, nazorat belgisi `C` bo'ladi.

PIC-dan foydalanish bo'yicha ko'proq misollar va tushuntirishlar [Digital and Population Data Services Agency](https://dvv.fi/en/personal-identity-code) saytida mavjud.

**Diqqat!** Iltimos, o'zingizning PIC-ingizni, masalan, testlash uchun ishlatadigan kodingizda yoki kurs yordam kanallari orqali hech kimga oshkor qilmang.

Testlash uchun ishlatishingiz mumkin bo'lgan ba'zi to'g'ri PIC-lar:

* 230827-906F
* 120488+246L
* 310823A9877

</programming-exercise>

## Vaqt va sanalarni formatlash

`datetime` moduli datetime obyektining satr ko'rinishini formatlash uchun qulay [strftime](https://docs.python.org/3/library/datetime.html?highlight=datetime#datetime.date.strftime) metodini o'z ichiga oladi. Masalan, quyidagi kod joriy sanani `dd.mm.yyyy` formatida, so'ng sana va vaqtni boshqa formatda chiqaradi:

```python
from datetime import datetime

my_time = datetime.now()
print(my_time.strftime("%d.%m.%Y"))
print(my_time.strftime("%d/%m/%Y %H:%M"))
```

<sample-output>

19.10.2021
19/10/2021 09:31

</sample-output>

Vaqtni formatlash muayyan formatlarni bildirish uchun maxsus belgilardan foydalanadi. Quyida ulardan bir nechtasining ro'yxati keltirilgan (to'liq ro'yxat uchun Python [hujjatlariga](https://docs.python.org/3/library/time.html#time.strftime) qarang):

Belgilash | Ma'nosi
:--------|:--------
`%d` | kun (01–31)
`%m` | oy (01–12)
`%Y` | yil 4 xonali formatda
`%H` | soatlar 24 soatlik formatda
`%M` | daqiqalar (00–59)
`%S` | soniyalar (00–59)

Yuqoridagi misollarda ko'rinib turganidek, turli elementlar orasidagi ajratuvchini ham belgilashingiz mumkin.

Datetime formatlash teskari yo'nalishda ham ishlaydi, ya'ni foydalanuvchi bergan satrdan datetime obyektini olish kerak bo'lsa. [strptime](https://docs.python.org/3/library/datetime.html?highlight=datetime#datetime.datetime.strptime) metodi aynan shuni bajaradi:

```python
from datetime import datetime

birthday = input("Please type in your birthday in the format dd.mm.yyyy: ")
my_time = datetime.strptime(birthday, "%d.%m.%Y")

if my_time < datetime(2000, 1, 1):
    print("You were born in the previous millennium")
else:
    print("You were born during this millennium")
```

<sample-output>

Please type in your birthday in the format dd.mm.yyyy: **5.11.1986**
You were born in the previous millennium

</sample-output>

<programming-exercise name='Screen time' tmcname='part07-11_screen_time'>

Iltimos, foydalanuvchi ma'lum bir davr mobaynida televizor, kompyuter yoki mobil qurilma ekrani oldida o'tkazgan vaqt miqdorini qayd etadigan dastur yozing. 

Dastur quyidagicha ishlashi kerak:

<sample-output>

Filename: **late_june.txt**
Starting date: **24.6.2020**
How many days: **5**
Please type in screen time in minutes on each day (TV computer mobile):
Screen time 24.06.2020: **60 120 0**
Screen time 25.06.2020: **0 0 0**
Screen time 26.06.2020: **180 0 0**
Screen time 27.06.2020: **25 240 15**
Screen time 28.06.2020: **45 90 5**
Data stored in file late_june.txt

</sample-output>

Foydalanuvchi har bir kunni alohida qatorda kiritadi va kiritilgan ma'lumotlar bo'shliqlar bilan ajratilgan, daqiqalarni ifodalovchi uchta sondan iborat bo'ladi.

Yuqoridagi kiritish bilan dastur ma'lumotlarni `late_june.txt` nomli faylga saqlashi kerak. Mazmuni quyidagicha ko'rinishi kerak:

<sample-data>

Time period: 24.06.2020-28.06.2020
Total minutes: 780
Average minutes: 156.0
24.06.2020: 60/120/0
25.06.2020: 0/0/0
26.06.2020: 180/0/0
27.06.2020: 25/240/15
28.06.2020: 45/90/5

</sample-data>

</programming-exercise>

<!---
<quiz id="6fff0633-2f18-5e2b-9eab-6c8950c8378b"></quiz>
-->
