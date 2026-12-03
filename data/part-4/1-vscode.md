---
path: '/part-4/1-vscode'
title: 'Visual Studio Code muharriri, Python interpretatori va o''rnatilgan xatolarni tuzatish vositasi'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz ushbu kursdagi mashqlarni bajarish uchun Visual Studio Code muharriridan foydalanishga tayyor bo'lasiz
- Siz interaktiv Python interpretatori (interpreter) bilan tanishasiz va undan kodni ishga tushirish uchun foydalana olasiz

</text-box>

Hozirgacha bu kursdagi barcha exercise (mashq)-lar to'g'ridan-to'g'ri kurs sahifalaridagi o'rnatilgan muharrir oynalarida bajarildi. Brauzerda dasturlash (programming) dasturlashdagi eng birinchi qadamlar uchun juda mos keladi, ammo endi dasturlash uchun maxsus yaratilgan alohida muharrirdan foydalanishni boshlash vaqti keldi.

Dasturlash uchun mos keladigan o'nlab turli muharrirlar bor. Ushbu kursda biz so'nggi yillarda ommalashib borayotgan [Visual Studio Code](https://code.visualstudio.com/) muharriridan foydalanamiz.

Iltimos, Visual Studio Code muharririni hoziroq o'z kompyuteringizga o'rnating. Sizga Python va Visual Studio Code uchun Python plagini (plugin) ham o'rnatish kerak bo'lishi mumkin. Shuningdek, sizga TMC plagini kerak bo'ladi, u mashqlarga biriktirilgan test (test)-larni ishga tushirishni o'z zimmasiga oladi. TMC plaginida tashkilot (organization) sifatida **MOOC**, kurs sifatida esa **Python Programming 2026** ni tanlang.

[Mana bularning barchasini o'rnatish va ishga tushirish bo'yicha qo'llanma](https://www.mooc.fi/en/installation/vscode). Mashqlar ustida ishlash va ularni topshirish bo'yicha ko'rsatmalarni o'qing, so'ngra quyidagi topshiriqni bajaring:

<programming-exercise name='Salom Visual Studio Code' tmcname='part04-01_hello_visual_studio_code'>

Iltimos, foydalanuvchidan qaysi muharrirdan foydalanayotganini so'raydigan program (dastur) yozing. Dastur foydalanuvchi _Visual Studio Code_ deb kiritmaguncha so'rashda davom etishi kerak.

Quyida kutilayotgan natijaga misol keltirilgan:

<sample-output>

Editor: **Emacs**
not good
Editor: **Vim**
not good
Editor: **Word**
awful
Editor: **Atom**
not good
Editor: **Visual Studio Code**
an excellent choice!

</sample-output>

Agar foydalanuvchi Word yoki Notepad deb kiritsa, dastur _awful_ deb javob beradi. Boshqa maqbul bo'lmagan muharrir tanlovlariga _not good_ javobi beriladi.

Dastur o'z reaksiyalarida katta-kichik harflarni farqlamasligi kerak. Ya'ni, bir xil kiritish (input) kichik harflarda, bosh harflarda yoki aralash harflarda bo'lsa ham, bir xil reaksiyani keltirib chiqarishi kerak:

<sample-output>

Editor: **NOTEPAD**
awful
Editor: **viSUal STudiO cODe**
an excellent choice!

</sample-output>

Maslahat: Buning eng oson yo'li — barcha belgilarni bir xil registrga o'tkazishdir. Python-ning `lower` string (satr) method (metod)-i satrni to'liq kichik harflarga aylantiradi. Uni ishlatishga misol:

```python
mystring = "Visual Studio CODE"
if "visual studio code" == mystring.lower():
    print("this was the string I was looking for!")
```

**Eslatma:** bu mashqda hech qanday function (funksiya) yozish talab qilinmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` blokiga joylashtirmasligingiz __kerak__. Bu funksiyalar yozishni aniq talab qilmaydigan keyingi barcha mashqlarga ham tegishli.

</programming-exercise>

## Kodni ishga tushirish

Visual Studio Code-da kodni ishga tushirishning eng oson yo'li — yuqori o'ng burchakdagi uchburchakni bosishdir. Ba'zan qandaydir dastur siz sezmagan holda fonda ishlab qolishi mumkin, masalan, foydalanuvchidan kiritishni kutib yoki infinite loop (cheksiz sikl)da qotib qolishi mumkin. Buni faqat keyingi dasturni ishga tushirmoqchi bo'lganingizda sezishingiz mumkin: u shunchaki ishlamaydi, chunki avvalgi ishga tushirish hali ham resurslarni band qilib turibdi. Tez yechim — _Control_+_C_ tugmalarini bir vaqtda bosishdir, bu davom etayotgan har qanday jarayonni to'xtatadi. Endi keyingi dastur muammosiz ishlashi kerak.

## Interaktiv Python interpretatori

Har qanday Python dasturchisi uchun eng muhim vositalardan biri — interaktiv Python interpretatoridir.

Interpretatorni ishga tushirish platformangizga bog'liq bo'lishi mumkin. Linux yoki Mac tizimida terminalga `python3` deb yozishingiz mumkin. Windows-da buyruq satridagi buyruq `python` bo'lishi mumkin. Mac-da interpretatorni ishga tushirish quyidagicha ko'rinadi:

<img src="4_1_1.png">

Interpretatorni Visual Studio Code ichida ham ishga tushirish mumkin. Avval uchburchakni bosib dasturni ishga tushirishingiz kerak. Bu ekranda _Terminal_ bo'limini ochadi, unga endi `python3` (yoki `python`) deb yozishingiz mumkin:

<img src="4_1_2.png">

Shuningdek, <https://www.python.org/shell/> kabi brauzerga asoslangan Python interpretatorini ham sinab ko'rishingiz mumkin.

Interpretator — Python kodini yozishingiz bilan uni qatorma-qator bajarish usulidir. Siz kod qatorini yozib, _Enter_ tugmasini bosganingizda, interpretator kodni darhol bajaradi va natijalarni ko'rsatadi:

<img src="4_1_3.png">

Faylga yozish mumkin bo'lgan har qanday Python kodini interpretatorda ham yozish mumkin. Hatto variable (o'zgaruvchi)-larga qiymat berish va metod-larni aniqlash ham mumkin:

```python
>>> t = [1,2,3,4,5]
>>> for number in t:
...   print(number)
...
1
2
3
4
5
>>> def absolute_value(number):
...   if number<0:
...      number = -number
...   return number
...
>>> x = 10
>>> y = -7
>>> absolute_value(number)
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
NameError: name 'number' is not defined
>>> absolute_value(x)
10
>>> absolute_value(y)
7
>>>
```

Interpretator kichik tekshiruvlar uchun eng mos keladi. Masalan, funksiya va metod-larni sinab ko'rishingiz yoki ular umuman mavjudligini tekshirishingiz mumkin:

```python
>>> "TextYteXt".toupper()
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
AttributeError: 'str' object has no attribute 'toupper'
>>> "TextYteXt".upper()
'TEXTYTEXT'
>>>
```

Agar sizga kerakli metod bo'lsa va uning nomini _deyarli_ eslay olsangiz, ba'zan Google-dan voz kechib, interpretatorda `dir` function-idan foydalanish tezroq bo'ladi. U berilgan object (obyekt) ustida qaysi metod-lardan foydalanish mumkinligini ko'rsatadi:

```python
>>> dir("this is a string")
['__add__', '__class__', '__contains__', '__delattr__', '__dir__', '__doc__', '__eq__',
'__format__', '__ge__', '__getattribute__', '__getitem__', '__getnewargs__', '__gt__',
'__hash__', '__init__', '__init_subclass__', '__iter__', '__le__', '__len__', '__lt__',
'__mod__', '__mul__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__',
'__rmod__', '__rmul__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__',
'capitalize', 'casefold', 'center', 'count', 'encode', 'endswith', 'expandtabs', 'find',
'format', 'format_map', 'index', 'isalnum', 'isalpha', 'isascii', 'isdecimal', 'isdigit',
'isidentifier', 'islower', 'isnumeric', 'isprintable', 'isspace', 'istitle', 'isupper', 'join',
'ljust', 'lower', 'lstrip', 'maketrans', 'partition', 'replace', 'rfind', 'rindex', 'rjust','rpartition', 'rsplit', 'rstrip', 'split', 'splitlines', 'startswith', 'strip', 'swapcase',
'title', 'translate', 'upper', 'zfill']
```

Yuqorida ko'rganingizdek, Python satrlarida juda ko'p metod mavjud. Hozircha nomida pastki chiziq bo'lgan metod-larni e'tiborsiz qoldirgan ma'qul, qolganlari esa juda foydali bo'lishi mumkin. Ularning ba'zilarini sinab ko'rib tushunib olishingiz mumkin, qolganlarini internetdan qidirishingiz mumkin.

Python ro'yxatlari (list)da metod-lar unchalik ko'p emas:

```python
>>> dir([])
['__add__', '__class__', '__contains__', '__delattr__', '__delitem__', '__dir__', '__doc__',
'__eq__', '__format__', '__ge__', '__getattribute__', '__getitem__', '__gt__', '__hash__',
'__iadd__', '__imul__', '__init__', '__init_subclass__', '__iter__', '__le__', '__len__',
'__lt__', '__mul__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__',
'__reversed__', '__rmul__', '__setattr__', '__setitem__', '__sizeof__', '__str__',
'__subclasshook__', 'append', 'clear', 'copy', 'count', 'extend', 'index', 'insert', 'pop',
'remove', 'reverse', 'sort']
>>>
```

Ulardan bir nechtasini sinab ko'raylik, `reverse` va `clear` istiqbolli ko'rinadi:

```python
>>> numbers = [1,2,3,4,5]
>>> numbers.reverse()
>>> numbers
[5, 4, 3, 2, 1]
>>> numbers.clear()
>>> numbers
[]
```

Ko'rib turganingizdek, bu metod-lar nomlaridan kutilganidek ish qiladi.

E'tibor bering, `numbers.reverse()` buyrug'ini ishga tushirganingizda interpretator hech narsa chiqarmaydi. Buning sababi shundaki, interpretator faqat kod qatorining qiymati bo'lgandagina nimadir chiqaradi. Bu yerdagi `reverse()` metod-i hech qanday qiymat qaytarmaydi.

Yuqoridagi misolda biz `numbers` list-ining qiymatini faqat variable nomini yozish orqali chiqardik. Aslida interpretatorda `print` buyruqlarini aniq yozish kamdan-kam kerak bo'ladi. Xohlasangiz, ularni qo'shishingiz mumkin.

Ishingiz tugagach, interpretatorni yopishni unutmang. `quit()` yoki `exit()` buyruqlari, shuningdek _Control_+_D_ (Linux/Mac) yoki _Control_+_Z_ (Windows) tugmalar kombinatsiyasi uni yopadi. Ayniqsa Visual Studio Code-da bu muhim, chunki interpretator hali ishlab turganda boshqa Python dasturini ishga tushirishga urinish ancha tushunarsiz xato xabariga olib keladi:

<img src="4_1_4.png">

## O'rnatilgan debugger {#the-built-in-debugger}

Biz xatolarni tuzatish (debugging) ko'nikmalarini rivojlantirishga, asosan print operatorlari yordamida xatolarni tuzatishga, ancha vaqt va kuch sarfladik. Visual Studio Code muharriri sizga yana bir vositani taqdim etadi: o'rnatilgan _visual debugger (vizual nosozliklarni tuzatuvchi)_.

Xatolarni tuzatishni boshlash uchun avval kodingizda _breakpoint (to'xtash nuqtasi)_ belgilashingiz kerak. Breakpoint — dasturingizdagi debugger bajarilishni to'xtatadigan nuqta. Breakpoint-ni dasturingizdagi har qanday qatorning chap chetini bosib o'rnatishingiz mumkin.

Quyidagi misol [oldingi qismdagi](/part-3/1-loops-with-conditions) _Ketma-ket sonlar yig'indisi_ mashqini yechishga qilingan biroz xato urinishdir. 5-qatorda breakpoint bor:

<img src="4_1_5.png">

Breakpoint o'rnatilgandan so'ng, _Run_ menyusidan _Start debugging_ ni tanlang. Bu variantlar ro'yxatini ochadi, unda _Python File_ ni tanlashingiz kerak:

<img src="4_1_6.png">

Bu debugger-ni ishga tushiradi, u kodingizni odatdagidek bajaradi, bajarilish breakpoint-ga yetib to'xtaguncha. Agar kodingiz kiritish so'rasa, uni terminalga yozishni unutmang:

<img src="4_1_7.png">

Chap tomonda endi _Variables_ ko'rinishi bor, unda kodda faol bo'lgan barcha variable-larning joriy qiymatlari mavjud. Bajarilishni _Step into_ deb nomlangan pastga strelkani bosish orqali qatorma-qator davom ettirishingiz mumkin.

Quyidagi rasmda koddagi loop (sikl) allaqachon bir necha marta takrorlangan:

<img src="4_1_8.png">

Debugger-da _Debug console_ yorlig'i bor, u sizga variable-larda saqlangan joriy qiymatlar bilan expression (ifoda)-larni hisoblash imkonini beradi. Masalan, siklning condition (shart)-idagi mantiqiy ifoda qiymatini tekshirishingiz mumkin:

<img src="4_1_9.png">

Dastur kodingizga bir nechta breakpoint kiritishingiz mumkin. Bajarilish to'xtaganda, uni ko'k uchburchakni bosib qayta boshlashingiz mumkin. Bajarilish keyingi breakpoint-ga yetguncha davom etadi.

O'rnatilgan vizual debugger — print operatorlari yordamida xatolarni tuzatishga yaxshi muqobildir. Kelgusida qaysi birini ko'proq qo'llash o'zingizga bog'liq. Har bir dasturchining o'z afzalliklari bor, ammo birorta yechimga to'xtalishdan oldin turli variantlarni sinab ko'rish har doim yaxshi fikrdir.
