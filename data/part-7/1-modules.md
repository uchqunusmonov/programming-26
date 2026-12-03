---
path: '/part-7/1-modules'
title: 'Modullar'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz Python module (modul) nima ekanini bilib olasiz
- Siz `import` statement (operator)i yordamida modulni dasturingizga qo'shishni o'rganasiz
- Siz modullarning mazmuni haqida qo'shimcha ma'lumotni qayerdan izlashni bilib olasiz

</text-box>

## Debugging (xatolarni tuzatish) bo'yicha takrorlash

Ushbu kursda biz debugging-ning bir qancha usullariga duch keldik. [Vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#mode=edit) endi sizga tanish bo'lishi kerak, [debugging uchun print chiqishlari](/part-2/1-programming-terminology#debugging) esa allaqachon eski, sinalgan usulga aylangan. Ehtimol, Visual Studio Code-ning [o'rnatilgan debugger-ini](/part-4/1-vscode#the-built-in-debugger) ham sinab ko'rgandirsiz. Agar debugger fayllaringizni topa olmayotgan bo'lsa, bunday holatlarni hal qilish bo'yicha ba'zi maslahatlar [oldingi qismda](/part-6/1-reading-files#debugging-code-which-handles-files) berilgan edi.

Python 3.7 versiyasi dasturlarni debugging qilish uchun yana bir oson va foydali vositani olib keldi: [breakpoint()](https://docs.python.org/3/library/functions.html?highlight=breakpoint#breakpoint) buyrug'i.

Bu buyruqni kodingizning istalgan joyiga qo'shishingiz mumkin (albatta, odatiy sintaksis qoidalari doirasida). Dastur ishga tushirilganda, bajarilish `breakpoint` buyrug'ini joylashtirgan joyingizda to'xtaydi. Quyida oldingi qismdagi mashqlardan birini bajarishda debugging qilishga misol keltirilgan (rasmlardagi finlandcha o'zgaruvchi nomlariga e'tibor bermang, funksionallikka e'tibor qarating):

<img src="7_1_1.png">

Bajarilish `breakpoint` buyrug'ida to'xtaganda, interaktiv konsol oynasi ochiladi. Bu yerda oddiy Python konsolidagi kabi istalgan kodni yozishingiz va kod dasturning aynan shu nuqtasida qanday ishlashini ko'rishingiz mumkin.

`breakpoint` buyrug'i, ayniqsa, qaysidir kod qatori error (xato) berishini bilganingizda, ammo sababini aniq tushunmaganingizda juda foydali. Muammoli kod qatoridan oldin breakpoint qo'shing va dasturni ishga tushiring. Endi interaktiv konsol oynasida turli variantlarni sinab ko'rib, dasturingizga kiritish kerak bo'lgan to'g'ri buyruqlarni aniqlashingiz mumkin.

Bajarilishni to'xtagan joyidan davom ettirish ham mumkin. Debugging konsoliga yozilgan `continue` buyrug'i yoki uning qisqartmasi `c` keyingi breakpoint-ga yetguncha bajarilishni davom ettiradi. Quyidagi rasmda loop (sikl) allaqachon bir necha marta bajarilgan holat tasvirlangan:

<img src="7_1_2.png">

Debugging konsolida boshqa buyruqlar ham mavjud. Ularni [bu yerda](https://docs.python.org/3/library/pdb.html#debugger-commands) topishingiz mumkin yoki debugging konsoliga _help_ deb yozishingiz mumkin:

<img src="7_1_3.png">

_exit_ buyrug'i dasturning bajarilishini tugatadi.

Debugging tugagach, `breakpoint` buyruqlarini kodingizdan olib tashlashni unutmang!

## Modullardan foydalanish

Python tilining ta'rifida allaqachon ba'zi foydali funksiyalar mavjud, masalan, satr yoki ro'yxatning uzunligini qaytaradigan `len` funksiyasi yoki ma'lumotlar strukturasidagi elementlar yig'indisini qaytaradigan `sum` funksiyasi, ammo ular dasturchiga faqat ma'lum darajagacha yordam beradi. Python _standart kutubxonasi_ (standard library) standartlashtirilgan funksiyalar va obyektlar to'plami bo'lib, ular Python imkoniyatlarini turli yo'llar bilan kengaytirish uchun ishlatilishi mumkin. Biz standart kutubxonada aniqlangan ba'zi funksiyalardan oldingi mashqlarda allaqachon foydalanganmiz, masalan, kvadrat ildizni hisoblashda.

Standart kutubxona _modullardan_ iborat bo'lib, ular turli mavzular va vazifalar atrofida guruhlangan funksiyalar va sinflarni o'z ichiga oladi. Kursning ushbu qismida biz ba'zi foydali Python modullari bilan tanishamiz. Shuningdek, o'z modullarimizni yozishni ham o'rganamiz.

`import` buyrug'i berilgan modulning mazmunini joriy dasturda ishlatish uchun ochib beradi. Keling, `math` moduli bilan ishlashni batafsilroq ko'rib chiqamiz. U ba'zi matematik funksiyalarning ta'riflarini o'z ichiga oladi, masalan, kvadrat ildiz uchun `sqrt` va logarifm uchun `log`.


```python
import math

# The square root of the number 5
print(math.sqrt(5))
# the base 2 logarithm of the number 8
print(math.log(8, 2))
```

<sample-output>

2.23606797749979
3.0

</sample-output>

Funksiyalar `math` modulida aniqlangan, shuning uchun dastur kodida ularga `math.sqrt` va `math.log` deb murojaat qilish kerak.

## Moduldan alohida qismlarni tanlash 

Modullardan foydalanishning yana bir usuli `from` buyrug'i yordamida moduldan alohida elementni tanlashdir. Agar biz `math` modulidan faqat `sqrt` va `log` funksiyalaridan foydalanmoqchi bo'lsak, quyidagicha qilishimiz mumkin:

```python
from math import sqrt, log

print(sqrt(5))
print(log(5,2))
```

Yuqorida ko'rganingizdek, bu usulda import qilingan funksiyalardan foydalanganda `math` prefiksi kerak emas.

Ba'zan modulning _barcha_ mazmunini yulduzcha belgisi bilan import qilish qulay yo'l bo'ladi:

```python
from math import *

print(sqrt(5))
print(log(5,2))
```

Modullarni yulduzcha belgisi bilan import qilish testlash vaqtida va ba'zi kichikroq loyihalarda foydali bo'lishi mumkin, ammo u yangi muammolarni ham keltirib chiqarishi mumkin. Biz ular bilan keyinroq tanishamiz.

<programming-exercise name='Hypotenuse' tmcname='part07-01_hypotenuse'>

Iltimos, `hypotenuse(leg1: float, leg2: float)` nomli function yozing. U to'g'ri burchakli uchburchakning to'g'ri burchakka tutashgan ikki tomonining uzunliklarini qabul qiladi. Funksiya gipotenuzaning, ya'ni to'g'ri burchakka qarama-qarshi tomonning uzunligini qaytarishi kerak.

Natijani hisoblash uchun [Pifagor teoremasidan](https://en.wikipedia.org/wiki/Pythagorean_theorem) foydalanishingiz mumkin. Sizga `math` modulidagi `sqrt` funksiyasi kerak bo'ladi.

Ba'zi misollar:

```python
print(hypotenuse(3,4)) # 5.0
print(hypotenuse(5,12)) # 13.0
print(hypotenuse(1,1)) # 1.4142135623730951
```

</programming-exercise>

## Modulning mazmuni

Python hujjatlarida Python standart kutubxonasidagi har bir modul haqida keng ma'lumotlar mavjud. Hujjatlarda modulda aniqlangan funksiyalar va metodlar hamda moduldan qanday foydalanish mumkinligi haqida ma'lumot beriladi. Masalan, `math` moduli hujjatlariga havola:

* https://docs.python.org/3/library/math.html

Modulning mazmunini `dir` funksiyasi yordamida ham ko'rishimiz mumkin:

```python
import math

print(dir(math))
```

Funksiya modul tomonidan aniqlangan nomlar ro'yxatini qaytaradi. Bular, masalan, sinflar nomlari, doimiy qiymatlar yoki funksiyalar bo'lishi mumkin:

<sample-output>

['\_\_doc\_\_', '\_\_name\_\_', '\_\_package\_\_', 'acos', 'acosh', 'asin', 'asinh', 'atan', 'atan2', 'atanh', 'ceil', 'copysign', 'cos', 'cosh', 'degrees', 'e', 'erf', 'erfc', 'exp', 'expm1', 'fabs', 'factorial', 'floor', 'fmod', 'frexp', 'fsum', 'gamma', 'hypot', 'isinf', 'isnan', 'ldexp', 'lgamma', 'log', 'log10', 'log1p', 'modf', 'pi', 'pow', 'radians', 'sin', 'sinh', 'sqrt', 'tan', 'tanh', 'trunc']

</sample-output>

<programming-exercise name='Special characters' tmcname='part07-02_special_characters'>

Python [string](https://docs.python.org/3/library/string.html) moduli ma'lum belgilar guruhlarini aniqlaydigan ba'zi satr konstantalarini o'z ichiga oladi. Ular orasida, masalan, kichik harflar va tinish belgilari bor. Iltimos, ushbu konstantalar bilan tanishib chiqing, so'ng `separate_characters(my_string: str)` nomli function yozing. Funksiya argument sifatida satr qabul qiladi va satrdagi belgilarni uchta boshqa satrga ajratib, ularni tuple (kortej) ichida qaytarishi kerak:

* Birinchi satr kichik va katta ASCII harflarini o'z ichiga olishi kerak (satr konstantasi `ascii_letters`)
* Ikkinchi satr `punctuation` satr konstantasi bilan aniqlangan barcha tinish belgilarini o'z ichiga olishi kerak
* Uchinchi satr barcha boshqa belgilarni (jumladan, bo'sh joylarni) o'z ichiga olishi kerak

Belgilar uchta satrda asl satrdagi tartibda joylashishi kerak.

Funksiyaning ishlashiga misol:

```python
parts = separate_characters("Olé!!! Hey, are ümläüts wörking?")
print(parts[0])
print(parts[1])
print(parts[2])
```

<sample-output>

OlHeyaremltswrking
!!!,?
é  üäü ö 

</sample-output>

</programming-exercise>

<programming-exercise name='Fractions' tmcname='part07-03_fractions'>

Iltimos, Python `fractions` moduli bilan tanishib chiqing. Undan foydalanib, `fractionate(amount: int)` nomli function yozing. U argument sifatida qismlar sonini qabul qiladi. Funksiya 1 sonini argument bilan belgilangan miqdordagi teng kattalikdagi kasrlarga bo'lishi va ularni ro'yxatda qaytarishi kerak.

Funksiyaning ishlashiga misol:

```python
for p in fractionate(3):
    print(p)

print()

print(fractionate(5))
```

<sample-output>

1/3
1/3
1/3

[Fraction(1, 5), Fraction(1, 5), Fraction(1, 5), Fraction(1, 5), Fraction(1, 5)]

</sample-output>

</programming-exercise>

<!---
<quiz id="94c034a1-3183-5682-acb0-7f126d26ba07"></quiz>
-->
