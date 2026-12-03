---
path: '/part-6/3-errors'
title: "Xatolarni qayta ishlash"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Noto'g'ri input (kiritish)-ni qanday qayta ishlashni bilib olasiz
- Dasturlashda exception (istisno)-lar nima ekanligini tushunasiz
- Python-dagi eng keng tarqalgan exception turlari bilan tanishasiz
- O'z dasturlaringizda exception-larni qayta ishlay olasiz

</text-box>

Dasturlashda error (xato)-larning ikkita asosiy toifasi uchraydi:

1. Sintaksis xatolari (syntax errors), ular dasturning bajarilishiga to'sqinlik qiladi
2. Ish vaqtidagi xatolar (runtime errors), ular bajarilishni to'xtatadi

1-toifadagi xatolarni odatda tuzatish oson, chunki Python interpretatori dasturni bajarishga urinayotganda xato joylashgan o'rinni ko'rsatadi. Keng tarqalgan sintaksis xatolariga sarlavha qatori oxiridagi ikki nuqtaning tushib qolishi yoki string (satr) oxiridagi qo'shtirnoqning tushib qolishi kiradi.

2-toifadagi xatolarni payqash qiyinroq bo'lishi mumkin, chunki ular dastur bajarilishining faqat ma'lum bir nuqtasida va faqat muayyan sharoitlardagina yuz berishi mumkin. Dastur ko'p holatlarda yaxshi ishlashi, lekin biror chekka holatdagi xato tufayli to'xtab qolishi mumkin. Endi biz shunday turdagi xatolarni qayta ishlashga e'tibor qaratamiz.

## Kiritilgan ma'lumotni tekshirish (input validation)

Dastur bajarilishi vaqtida paydo bo'ladigan ko'plab xatolar noto'g'ri kiritilgan ma'lumot bilan bog'liq. Ba'zi misollar:

* majburiy maydonlardagi yetishmayotgan yoki bo'sh qiymatlar, masalan satr uzunligi muhim bo'lgan joyda bo'sh satrlar
* faqat musbat qiymatlar qabul qilinadigan joyda manfiy qiymatlar, masalan retseptdagi ingredient miqdori sifatida -15
* mavjud bo'lmagan file (fayl)-lar yoki fayl nomlaridagi imlo xatolari
* juda kichik yoki juda katta qiymatlar, masalan sana va vaqt bilan ishlaganda
* noto'g'ri index (indeks)-lar, masalan "hey" satrida 3-indeksga murojaat qilishga urinish
* noto'g'ri turdagi qiymatlar, masalan butun son kutilgan joyda satr

Yaxshiyamki, biz dasturchilar ko'p xatolarga oldindan tayyorgarlik ko'rishimiz mumkin. Keling, foydalanuvchidan yoshini so'raydigan va uning qabul qilinadigan son ekanligini (bu holda 0 va 150 oralig'ida) tekshiradigan dasturni ko'rib chiqaylik:

```python
age = int(input("Please type in your age: "))
if age >= 0 and age <= 150:
    print("That is a fine age")
else:
    print("This is not a valid age")
```

<sample-output>

Please type in your age: **25**
That is a fine age

</sample-output>

<sample-output>

Please type in your age: **-3**
This is not a valid age

</sample-output>

Foydalanuvchi butun son kiritar ekan, bizning kiritilgan ma'lumotni tekshirishimiz yaxshi ishlayotganday ko'rinadi. Lekin agar u satr kiritsa-chi?

<sample-output>

Please type in your age: **twenty-three**
ValueError: invalid literal for int() with base 10: 'twenty-three'

</sample-output>

`int` function (funksiya)-i `twenty-three` kiritilgan satrni to'g'ri butun son qiymati sifatida tahlil qila olmaydi. Bajarilish to'xtaydi va yuqoridagi xato xabari chiqariladi.

## Exception-lar

Dastur allaqachon ishlayotgan vaqtda yuz beradigan xatolar _exception (istisno)-lar_ deb ataladi. Exception-larga oldindan tayyorgarlik ko'rish va ularni shunday qayta ishlash mumkinki, ular yuz berganiga qaramay bajarilish davom etadi.

Python-da exception-larni qayta ishlash `try` va `except` operatorlari yordamida amalga oshiriladi. G'oya shundaki, agar `try` bloki ichidagi biror narsa exception keltirib chiqarsa, Python mos keladigan `except` bloki bor-yo'qligini tekshiradi. Agar bunday blok mavjud bo'lsa, u bajariladi va dastur go'yo hech narsa bo'lmagandek davom etadi.

Keling, yuqoridagi misolni dastur `ValueError` exception-iga tayyor bo'ladigan qilib o'zgartiraylik:

```python
try:
    age = int(input("Please type in your age: "))
except ValueError:
    age = -1

if age >= 0 and age <= 150:
    print("That is a fine age")
else:
    print("This is not a valid age")
```

<sample-output>

Please type in your age: **twenty-three**
This is not a valid age

</sample-output>

Biz `try` blokidan blok ichidagi kod xatoga olib kelishi mumkinligini bildirish uchun foydalanishimiz mumkin. Blokdan keyingi `except` operatorida tegishli xato ko'rsatiladi. Yuqoridagi misolda biz faqat `ValueError` exception-ini qamrab oldik. Agar exception boshqa sababga ko'ra yuz bergan bo'lsa, `try` va `except` bloklariga qaramay, bajarilish baribir to'xtagan bo'lardi.

Yuqoridagi misolda, agar xato ushlansa, `age` qiymati -1 ga o'rnatiladi. Bu biz uchun xatti-harakatini allaqachon dasturlagan noto'g'ri kiritish qiymatidir, chunki dastur foydalanuvchi yoshining 0 dan katta bo'lishini kutadi.

Quyidagi misolda bizda `read_integer` function-i bor. U foydalanuvchidan butun son kiritishni so'raydi, lekin function noto'g'ri kiritishga ham tayyor. Function foydalanuvchi to'g'ri qiymat kiritmaguncha butun son so'rashda davom etadi.

```python
def read_integer():
    while True:
        try:
            input_str = input("Please type in an integer: ")
            return int(input_str)
        except ValueError:
            print("This input is invalid")

number = read_integer()
print("Thank you!")
print(number, "to the power of three is", number**3)
```

<sample-output>

Please type in an integer: **three**
This input is invalid
Please type in an integer: **aybabtu**
This input is invalid
Please type in an integer: **5**
Thank you!
5 to the power of three is 125

</sample-output>

Ba'zan exception-larni try-except tuzilmasi bilan ushlashning o'zi yetarli bo'ladi, ular bilan hech narsa qilmasdan. Ya'ni, biz `except` blokida vaziyatni shunchaki e'tiborsiz qoldirishimiz mumkin.

Agar yuqoridagi misolni faqat 100 dan kichik butun sonlarni qabul qiladigan qilib o'zgartirsak, natija quyidagicha bo'lishi mumkin:

```python
def read_small_integer():
    while True:
        try:
            input_str = input("Please type in an integer: ")
            number = int(input_str)
            if number < 100:
                return number
        except ValueError:
            pass # this command doesn't actually do anything

        print("This input is invalid")

number = read_small_integer()
print(number, "to the power of three is", number**3)
```

<sample-output>

Please type in an integer: **three**
This input is invalid
Please type in an integer: **1000**
This input is invalid
Please type in an integer: **5**
Thank you!
5 to the power of three is 125

</sample-output>

Endi `except` blokida faqat hech narsa qilmaydigan `pass` buyrug'i bor. Python bo'sh bloklarga ruxsat bermaydi, shuning uchun bu buyruq zarur.

<programming-exercise name="Kiritishni o'qish" tmcname='part06-17_read_input'>

Iltimos, foydalanuvchi function-ga argument (argument) sifatida berilgan chegaralar ichiga tushadigan butun son kiritmaguncha undan kiritish so'rashda davom etadigan `read_input` nomli function yozing. Function foydalanuvchi kiritgan oxirgi to'g'ri butun sonni qaytarishi kerak.

Function ishlashiga misol:

```python
number = read_input("Please type in a number: ", 5, 10)
print("You typed in:", number)
```

<sample-output>

Please type in a number: **seven**
You must type in an integer between 5 and 10
Please type in a number: **-3**
You must type in an integer between 5 and 10
Please type in a number: **8**
You typed in: 8

</sample-output>

</programming-exercise>

## Odatiy xatolar

Quyida siz ehtimol duch keladigan odatiy xatolar tanlovi va ular yuz berishi mumkin bo'lgan ba'zi holatlar keltirilgan.

**ValueError**

Bu xato ko'pincha function-ga uzatilgan argument qandaydir tarzda noto'g'ri bo'lganda yuzaga keladi. Masalan, `float("1,23")` function chaqiruvi xatoga olib keladi, chunki Python-da o'nli kasrlar doim nuqta bilan ajratiladi, bu yerda esa vergul bor. 

**TypeError**

Bu xato qiymat noto'g'ri turda bo'lganda yuz beradi. Masalan, `len(10)` function chaqiruvi `TypeError`-ga olib keladi, chunki `len` function-i uzunligini hisoblash mumkin bo'lgan qiymatni, masalan satr yoki list (ro'yxat)-ni talab qiladi.

**IndexError**

Bu keng tarqalgan xato mavjud bo'lmagan indeksga murojaat qilishga urinilganda yuz beradi. Masalan, `"abc"[5]` ifodasi `IndexError`-ga olib keladi, chunki bu satrda 5-indeks yo'q.

**ZeroDivisionError**

Nomidan ko'rinib turibdiki, bu xato nolga bo'lishga urinilganda yuzaga keladi, matematikadan bilamizki, bu doim yomon g'oya. Masalan, agar list-dagi qiymatlarning o'rtacha arifmetigini `sum(my_list) / len(my_list)` formulasi bilan aniqlamoqchi bo'lsak, lekin list-ning uzunligi nolga teng bo'lsa, bu xato yuz beradi.

**Fayllar bilan ishlashdagi exception-lar**

Fayllar bilan ishlashda ba'zi keng tarqalgan xatolar: **FileNotFoundError** (mavjud bo'lmagan faylga murojaat qilishga urinilganda), **io.UnsupportedOperation** (fayl ochilgan rejim qo'llab-quvvatlamaydigan amalni bajarishga urinilganda) yoki **PermissionError** (dasturda faylga murojaat qilish uchun zarur ruxsatlar yo'q).

## Bir vaqtda bir nechta exception-ni qayta ishlash

Har bir `try` blokiga bir nechta `except` bloki biriktirilishi mumkin. Masalan, quyidagi dastur ham `FileNotFoundException`-ni, ham `PermissionError`-ni qayta ishlay oladi:

```python
try:
    with open("example.txt") as my_file:
        for line in my_file:
            print(line)
except FileNotFoundError:
    print("The file example.txt was not found")
except PermissionError:
    print("No permission to access the file example.txt")
```

Ba'zan dastur qaysi xatoga tayyorlanayotganini aniq ko'rsatish shart emas. Ayniqsa fayllar bilan ishlaganda, xato yuz berganini bilish va dasturdan xavfsiz chiqish ko'pincha yetarli bo'ladi. Xato _nima uchun_ yuz berganini bilish doim ham zarur emas. Agar barcha mumkin bo'lgan exception-larni qoplash kerak bo'lsa, `except` blokidan xatoni ko'rsatmasdan foydalanishimiz mumkin:

```python

try:
    with open("example.txt") as my_file:
        for line in my_file:
            print(line)
except:
    print("There was an error when reading the file.")

```

Eslatma: bu yerdagi `except` operatori barcha mumkin bo'lgan xatolarni, hatto dasturlash xatolari keltirib chiqargan xatolarni ham qamrab oladi. Faqat sintaksis xatolari ushlanmaydi, chunki ular kodning umuman bajarilishiga to'sqinlik qiladi.

Masalan, quyidagi dastur doim xato chiqaradi, chunki uchinchi qatorda `my_file` variable (o'zgaruvchi) nomi `myfile` deb yozilgan.

```python
try:
    with open("example.txt") as my_file:
        for line in myfile:
            print(line)
except:
    print("There was an error when reading the file.")
```

`except` bloki haqiqiy xatoni yashirishi mumkin: bu yerdagi muammo fayllar bilan ishlashdan emas, balki noto'g'ri yozilgan variable nomidan kelib chiqqan. `except` bloki bo'lmaganida, yuzaga kelgan xato ko'rsatilgan bo'lardi va sababni osonroq topish mumkin edi. Shuning uchun odatda faqat muayyan xato turlari uchun maxsus e'lon qilingan `except` bloklaridan foydalanish yaxshi g'oyadir.

## Exception-larni uzatish

Agar function bajarilishi exception keltirib chiqarsa va bu exception qayta ishlanmasa, u shu function-ni chaqirgan kod qismiga uzatiladi, va shunday qilib chaqiruvlar zanjiri bo'ylab main function darajasiga yetguncha yuqoriga ko'tariladi. Agar u yerda ham qayta ishlanmasa, dasturning bajarilishi to'xtaydi va exception odatda foydalanuvchi ko'rishi uchun chiqariladi.

Quyidagi misolda bizda `testing` function-i bor. Agar u exception keltirib chiqarsa, bu function ichida emas, balki main function-da qayta ishlanadi:

```python
def testing(x):
    print(int(x) + 1)

try:
    number = input("Please type in a number: ")
    testing(number)
except:
    print("Something went wrong")
```

<sample-output>

Please type in a number: **three**
Something went wrong

</sample-output>

## Exception-larni ko'tarish (raise) {#raising-exceptions}

Exception-larni `raise` buyrug'i bilan ham ko'tarish mumkin. Dasturlaringizda ataylab xato keltirib chiqarish g'alati fikrdek tuyulishi mumkin, lekin aslida bu juda foydali mexanizm bo'la oladi.

Masalan, noto'g'ri parameter (parametr)-larni aniqlaganda xato ko'tarish ba'zan yaxshi g'oya bo'ladi. Hozirgacha kiritilgan ma'lumotni tekshirishda odatda xabarlar chiqargan edik, lekin agar biz boshqa joydan bajariladigan function yozayotgan bo'lsak, shunchaki biror narsani chiqarish function chaqirilganda e'tibordan chetda qolishi mumkin. Xato ko'tarish debugging (xatolarni tuzatish)-ni osonlashtirishi mumkin.

Quyidagi misolda bizda faktoriallarni hisoblaydigan function bor (masalan, 5 sonining faktoriali 1 * 2 * 3 * 4 * 5 ga teng). Agar function-ga uzatilgan argument manfiy bo'lsa, function xato ko'taradi:

```python
def factorial(n):
    if n < 0:
        raise ValueError("The input was negative: " + str(n))
    k = 1
    for i in range(2, n + 1):
        k *= i
    return k

print(factorial(3))
print(factorial(6))
print(factorial(-1))
```

<sample-output>

6
720
Traceback (most recent call last):
  File "test.py", line 11, in <module>
    print(factorial(-1))
  File "test.py", line 3, in factorial
    raise ValueError("The input was negative: " + str(n))
ValueError: The input was negative: -1

</sample-output>


<programming-exercise name='Parametrlarni tekshirish' tmcname='part06-18_parameter_validation'>

Iltimos, argument-lardagi ma'lumotlarni o'z ichiga olgan tuple (kortej) yaratib, uni qaytaradigan `new_person(name: str, age: int)` nomli function yozing. Birinchi element ism, ikkinchisi yosh bo'lishi kerak.

Agar parametr variable-larida saqlangan qiymatlar to'g'ri bo'lmasa, function `ValueError` exception-ini chiqarishi kerak.

Bu holatda noto'g'ri parametrlar:

* name bo'sh satr
* name ikki so'zdan kam so'zni o'z ichiga oladi
* name 40 belgidan uzun
* age manfiy son
* age 150 dan katta

</programming-exercise>

<programming-exercise name="Noto'g'ri lotereya raqamlari" tmcname='part06-19_incorrect_lottery_numbers'>

`lottery_numbers.csv` fayli lotereyaning yutuqli raqamlarini quyidagi formatda o'z ichiga oladi:

<sample-data>

week 1;5,7,11,13,23,24,30
week 2;9,13,14,24,34,35,37
...etc...

</sample-data>

Har bir qator `week x` sarlavhasini va undan keyin 1 dan 39 gacha (ikkalasi ham kiradi) bo'lgan yettita butun sonni o'z ichiga olishi kerak.

Fayl buzilgan. Fayldagi qatorlarda quyidagi turdagi xatolar bo'lishi mumkin (aynan shu qatorlar faylda bo'lmasligi mumkin, lekin shunga o'xshash formatdagi xatolar bo'ladi):

Hafta raqami noto'g'ri:

<sample-data>

week zzc;1,5,13,22,24,25,26

</sample-data>

Bir yoki bir nechta raqam noto'g'ri:

<sample-data>

week 22;1,**,5,6,13,2b,34

</sample-data>

Raqamlar juda kam:

<sample-data>

week 13;4,6,17,19,24,33

</sample-data>

Raqamlar juda kichik yoki juda katta:

<sample-data>

week 39;5,9,15,35,39,41,105

</sample-data>

Bir xil raqam ikki marta uchraydi:

<sample-data>

week 41;5,12,3,35,12,14,36

</sample-data>

Iltimos, `correct_numbers.csv` nomli faylni yaratadigan `filter_incorrect()` nomli function yozing. Fayl asl fayldagi faqat to'g'ri formatdagi qatorlarni o'z ichiga olishi kerak.

</programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="69694e01-4c47-5b9d-8a00-b0d96a477dc7"></quiz>
-->
