---
path: '/part-3/1-loops-with-conditions'
title: 'Shartli sikllar'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz shartli while loop (sikl)ini qanday yaratishni bilib olasiz
- Siz initialisation (boshlang'ich qiymat berish), shartni shakllantirish va o'zgaruvchilarni yangilash sikldagi qanday rollarni bajarishini bilib olasiz
- Siz turli xil shartlarga ega sikllar yarata olasiz

</text-box>

<!--the same text is in sections 3-1, 5-1 and 6-1, check them all if you're changing this-->
<text-box variant='hint' name="Ushbu kursdagi mashqlar haqida">

Malakali dasturchi bo'lish ko'p mashq qilishni, ba'zan hatto ancha mexanik mashqni ham talab qiladi. Bu shuningdek muammolarni hal qilish ko'nikmalarini rivojlantirish va sezgidan foydalanishni ham o'z ichiga oladi. Shuning uchun bu kursda turli xil mashqlar juda ko'p. Ularning ba'zilari sizdan materialda o'rganganlaringizni ancha bevosita qo'llashni so'raydi, ba'zilari esa ataylab murakkabroq va ochiq yechimli.

Ba'zi mashqlar dastlab ko'zni qo'rqitishi mumkin, lekin bunda tashvishlanadigan narsa yo'q. Mashqlarning hech biri qat'iy majburiy emas, aslida _kursdan o'tish uchun har bir qismdan ballarning faqat 25 % i kerak._ Kursdan o'tish haqida batafsil ma'lumotni [baholash sahifasi](/grading-and-exams)da topishingiz mumkin.

**Mashqlar qiyinlik bo'yicha biror tartibda joylashtirilmagan.** Har bir bo'lim odatda yangi dasturlash tushunchalarini taqdim etadi, so'ng ular ham oddiyroq, ham murakkabroq mashqlar bilan mustahkamlanadi. **Agar juda qiyin tuyulgan mashqqa duch kelsangiz, keyingisiga o'ting.** Keyinroq vaqtingiz bo'lsa, qiyinroq mashqlarga istalgan payt qaytishingiz mumkin.

Qiyinchiliklar muqarrar kelganda, bir tasalli so'z: bu hafta imkonsiz darajada qiyin tuyulgan topshiriq, taxminan to'rt haftadan keyin ancha oson tuyulishi mumkin.

</text-box>

Oldingi bo'limda biz kod bo'laklarini takrorlash uchun `while True` siklidan foydalanishni o'rgandik. Bu konstruksiyada sikl sharti `True` bo'lgani uchun shart har safar bajariladi. Cheksiz siklning oldini olish uchun har safar sikldan aniq chiqishimiz kerak edi. Masalan:

```python
# Print numbers until the variable a equals 5
a = 1
while True:
    print(a)
    a += 1
    if a == 5:
        break
```

<sample-output>

1
2
3
4

</sample-output>

Albatta, shart har doim ham `True` bo'lishi shart emas, balki har qanday mantiqiy ifoda (Boolean expression) shart sifatida ishlatilishi mumkin. `while` operatorining umumiy tuzilishi quyidagicha:

```python
while <condition>:
    <block>
```

Bu yerdagi g'oya shundaki, bajarilish oldinga-orqaga yurib, shart to'g'ri ekanini tekshiradi va blok ichidagi kodni qayta-qayta bajaradi. Agar shart istalgan paytda yolg'on bo'lsa, dasturning bajarilishi `while` blokidan keyingi qatordan davom etadi.

<img src="3_1_1.png">

Quyidagi siklda bizda `number < 10` sharti bor. Sikl ichidagi blok faqat number o'zgaruvchisi 10 dan kichik bo'lgandagina bajariladi.

```python
number = int(input("Please type in a number: "))

while number < 10:
    print(number)
    number += 1

print("Execution finished.")
```

Bu quyidagini chiqarishi mumkin:

<sample-output>

Please type in a number: **4**
4
5
6
7
8
9
Execution finished.

</sample-output>

Bu tuzilmada shart har doim sikl ichidagi blok bajarilishidan oldin tekshiriladi. Blok umuman bajarilmasligi ham mumkin, masalan, quyidagicha:

<sample-output>

Please type in a number: **12**
Execution finished.

</sample-output>

12 soni 10 dan kichik emas, shuning uchun dastur birorta ham son chiqarmaydi.

## Boshlang'ich qiymat berish, shart va yangilash

Sikl yaratish uchun ko'pincha uchta alohida qadamni kiritish kerak bo'ladi: boshlang'ich qiymat berish (initialisation), shart (condition) va iteratsiya o'zgaruvchilarini yangilash.

_Boshlang'ich qiymat berish_ sikl shartida ishlatiladigan o'zgaruvchi(lar)ning boshlang'ich qiymat(lar)ini belgilashni anglatadi. Ular ko'pincha iteratsiya yoki iterator (iterator) o'zgaruvchilari deb ataladi. Bu sikl birinchi marta boshlanishidan oldin bajariladi. _Shart_ siklning qancha vaqt bajarilishini belgilaydi. U siklning eng boshida ko'rsatiladi. Nihoyat, siklning har bir takrorlanishida shartda ishtirok etuvchi o'zgaruvchilar _yangilanadi_, shunda har bir iteratsiya siklni tugashiga bir qadam yaqinlashtiradi. Quyidagi rasm bu qadamlarni ko'rsatadi:

<!--- this is here in case the following image needs to be updated
```python
# Ask the user for a number
number = int(input("Please type in a number: "))

# Repeat while the number is less than 10
while number < 10:

    # Print out and increment
    print(number)
    number += 1

print("Execution finished.")
```
-->
<img src="3_1_2.png">

Agar bu uchta komponentdan birortasi yetishmasa, sikl, ehtimol, to'g'ri ishlamaydi. Odatiy xato — yangilash qadamini tushirib qoldirish:

```python
number = 1

while number < 10:
    print(number)

print("Execution finished.")
```

Bu yerda `number` o'zgaruvchisining qiymati hech qachon o'zgarmaydi. Dastur cheksiz siklda qotib qoladi va aynan bir xil kod bo'lagi foydalanuvchi bajarilishni, masalan, `Control` + `C` tugmalarini bosib to'xtatmaguncha qayta-qayta takrorlanadi:

<sample-output>

1
1
1
1
1
(continued ad infinitum...)

</sample-output>

<in-browser-programming-exercise name="Sonlarni chiqarish" tmcname="part03-01_print_numbers">

Iltimos, sikl yordamida ikki va o'ttiz orasidagi barcha juft sonlarni chiqaradigan program (dastur) yozing. Har bir sonni alohida qatorga chiqaring.

Chiqishingizning boshlanishi quyidagicha ko'rinishi kerak:

<sample-output>
2
4
6
8
etc...
</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="Kodni tuzating: Teskari sanash" tmcname="part03-02_countdown">

Quyidagi dasturda sintaktik muammolar bor:

```python
print("Are you ready?")
number = int(input("Please type in a number: "))
while number = 0:
print(number)
print("Now!")
```

Iltimos, uni quyidagini chiqaradigan qilib tuzating:

<sample-output>

Are you ready?
Please type in a number: **5**
5
4
3
2
1
Now!

</sample-output>

Bu mashq oldingi bo'limdagi teskari sanash mashqiga o'xshash, lekin iltimos, bu safar `while True` siklidan foydalanmang!


</in-browser-programming-exercise>

## Shartlarni yozish

Har qanday mantiqiy ifoda yoki ularning kombinatsiyasi sikldagi to'g'ri shart hisoblanadi. Masalan, quyidagi dastur har uchinchi sonni chiqaradi, lekin faqat son 100 dan kichik bo'lgan va 5 ga bo'linmaydigan paytgacha:

```python
number = int(input("Please type in a number: "))

while number < 100 and number % 5 != 0:
    print(number)
    number += 3
```

Dasturning turli kiritishlar bilan bajarilishiga ikkita misol:

<sample-output>

Please type in a number: **28**
28
31
34
37

</sample-output>

<sample-output>

Please type in a number: **96**
96
99

</sample-output>

Kiritilgan son 28 bo'lganda, sikl 37 soni bilan tugaydi, chunki keyingi son 40 bo'lib, u 5 ga bo'linadi. Kiritilgan son 96 bo'lganda, sikl 99 soni bilan tugaydi, chunki keyingi son 102 bo'lib, u 100 dan kichik emas.

Sikl yozganingizda, siklning bajarilishi qachondir albatta tugashiga ishonch hosil qilishingiz kerak. Quyidagi dastur kiritilgan ma'lumotga qarab tugaydi yoki tugamaydi:

```python
number = int(input("Please type in a number: "))

while number != 10:
    print(number)
    number += 2
```

Agar kiritilgan son juft bo'lsa va 10 ga teng yoki undan kichik bo'lsa, sikl tugaydi:

<sample-output>

Please type in a number: **4**
4
6
8

</sample-output>

Boshqa har qanday holatda sikl cheksiz bajariladi, chunki o'zgaruvchi hech qachon 10 ga teng bo'la olmaydi. Masalan, 3 yoki 12 cheksiz siklga olib keladigan kiritishlardir.

<in-browser-programming-exercise name="Sonlar" tmcname="part03-03_numbers">

Iltimos, foydalanuvchidan son so'raydigan dastur yozing. So'ng dastur noldan katta, lekin kiritilgan sondan kichik bo'lgan barcha butun sonlarni chiqaradi.

<sample-output>

Upper limit: **5**
1
2
3
4

</sample-output>

Iltimos, bu mashqda `while` siklingizning sharti sifatida `True` qiymatidan foydalanmang!

</in-browser-programming-exercise>

## Xatolarni tuzatish bo'yicha maslahatlar

Tasavvur qiling, siz biroz murakkabroq dastur yozyapsiz, masalan, keyingi mashqdagi _Ikkining darajalari_. Birinchi urinishlar quyidagicha ko'rinishi mumkin:

```python
limit = int(input("Upper limit:"))
number = 1
while number == limit:
   # more code
```

Bu yerda dastur kiritishni o'qishdan boshlanadi va siklning qoralamasi hamda shartga qilingan qandaydir urinish bilan davom etadi.

Ehtimol, kod birinchi urinishda xohlanganidek ishlamaydi. U to'g'ri ishlaguncha o'nlab yoki hatto yuzlab marta sinab ko'rilishi kerak bo'lishi mumkin.

Kodning bu bo'lagi doim foydalanuvchidan kiritish so'raydi, bu uni sinashni sekin va noqulay qiladi. Dastur har safar sinalganda kiritish yozilishi kerak.

Buni chetlab o'tish usullaridan biri — sinash vaqtida kiritishni "qattiq kodlash" (hard-coding):

```python
# let's hard-code the input value for testing
limit = 8 # int(input("Upper limit"))
number = 1
while number == limit:
   # more code 
```
Dastur bitta qattiq kodlangan kiritish bilan ishlaganda, uni boshqa qattiq kodlangan kiritishlar bilan sinash ham oson. U hamma jihatdan to'g'ri ishlayotganday ko'ringanda, uni foydalanuvchi kiritishi bilan sinash mumkin.

Bu hiyla bu kursdagi mashqlar baholanadigan ko'plab testlar bilan ishlaydi. Agar test dastur kiritilgan son, aytaylik, 42 bo'lganda noto'g'ri ishlashini aytsa, xatolik (bug) manbasini qidirayotganingizda shu kiritishni dasturga qattiq kodlash mumkin:

```python
# the test said the program works incorrectly when the input is 42
limit = 42 # int(input("Upper limit"))
number = 1
while number == limit:
   # more code
```

Print operatorlari yordamida xatolarni tuzatish (debugging) haqida kursning [oldingi qismida](/part-2) bir necha marta aytib o'tilgan edi. Kurs davom etgan sari yozish so'raladigan dasturlar tobora murakkablashadi. Bajarishingiz kerak bo'ladigan xatolarni tuzatish hajmi ham shunga mos ravishda oshadi. Xatoliklarning keng tarqalgan sabablari sikllarni tugatuvchi shartlarda yotadi. Ular ba'zi kiritishlar uchun to'g'ri ishlashi, boshqalari uchun esa ishlamasligi mumkin va buning sababi har doim ham ayon emas.

Shuning uchun, agar hali qilmagan bo'lsangiz, print operatorlari yordamida xatolarni tuzatishni dasturlash odatlaringizga kiritishning aynan vaqti keldi. Xatolarni tuzatish bo'yicha ko'rsatmalarni oldingi qismning [birinchi](/part-2/1-programming-terminology) va [to'rtinchi](/part-2/4-simple-loops) bo'limlarida topishingiz mumkin.

Print operatorlaridan tashqari, xatolarni tuzatish uchun ishlatilishi mumkin bo'lgan ko'plab boshqa vositalar bor. Ulardan biri — [Python Tutor](http://www.pythontutor.com/) veb-saytidagi [vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#mode=edit). Bu vosita kodingizni qatorma-qator bajarishga imkon beradi va har bir qadamda o'zgaruvchilarda saqlangan qiymatlarni ham ko'rsatadi.

[Oldingi bo'limdagi](/part-2/4-simple-loops) xatolarni tuzatish misolidagi biroz buzuq kod quyidagi rasmda Python Tutor bilan vizualizatsiya qilingan:

<img src="3_1_3.png">

Qizil strelka dasturning bajarilishi hozir qayerda ekanini ko'rsatadi. Vosita hozirgacha nima chiqarilganini ko'rsatadi, shuningdek har bir o'zgaruvchining har bir qadamdagi qiymatini ko'rsatadi. _Next_ tugmasini bosganingizda bajarilish qatorma-qator oldinga siljiydi.

Vizualizatsiya vositasidan foydalanish uchun qilishingiz kerak bo'lgan yagona narsa — kodingizni nusxalab, vositaning [kod oynasi](http://www.pythontutor.com/visualize.html#mode=edit)ga qo'yishdir. Bu vosita ushbu kursda ishlatiladigan Python versiyasiga nisbatan ba'zi cheklovlarga ega. Agar tushunarsiz xato xabarlariga duch kelsangiz, boshqa xatolarni tuzatish usulini sinab ko'rgan ma'qul.

Tajribali dasturchilar vizualizatsiya vositasidan kamdan-kam faol foydalanadi, lekin yangi boshlovchi uchun u qimmatli yordamchi bo'lishi mumkin. Dasturlash fan sifatida omad yoki tasodifga juda kam o'rin qoldiradi. Dasturchi o'z kodi bajarilishning istalgan paytida qanday qiymatlar yaratayotganini tushunishi muhim. Agar o'zgaruvchilarda saqlangan qiymatlar kutilganidek bo'lmasa, dasturda, ehtimol, xatolik bor.

Vizualizatsiya vositasi va xatolarni tuzatuvchi print operatorlari dasturchi uchun dastur aynan kutilganidek ish qilayotganini o'z ko'zi bilan ko'rishning ajoyib usullaridir.

<in-browser-programming-exercise name="Ikkining darajalari" tmcname="part03-04_powers_of_two">

Iltimos, foydalanuvchidan yuqori chegarani kiritishni so'raydigan dastur yozing. So'ng dastur 1 sonidan boshlab har bir keyingi son avvalgisining ikki barobari bo'ladigan qilib sonlarni chiqaradi. Ya'ni, dastur ikkining darajalarini tartib bilan chiqaradi.

Dasturning bajarilishi chiqarilishi kerak bo'lgan keyingi son foydalanuvchi belgilagan chegaradan katta bo'lganda tugaydi. Chegaradan katta sonlar chiqarilmasligi kerak.

<sample-output>

Upper limit: **8**
1
2
4
8

</sample-output>

<sample-output>

Upper limit: **20**
1
2
4
8
16

</sample-output>

<sample-output>

Upper limit: **100**
1
2
4
8
16
32
64

</sample-output>

Iltimos, bu mashqda `while` siklingizning sharti sifatida `True` qiymatidan foydalanmang!

**Ikkining darajalari nima?** Ikkining birinchi darajasi 1 sonidir. Keyingisi 1 ni 2 ga ko'paytirish, ya'ni 2. Keyingisi 2 ni 2 ga ko'paytirish, ya'ni 4. Keyingisi 4 ni 2 ga ko'paytirish, ya'ni 8 va hokazo. Ketma-ketlikdagi har bir daraja keyingisini hosil qilish uchun ikkiga ko'paytiriladi.

</in-browser-programming-exercise>

<in-browser-programming-exercise name="n asosning darajalari" tmcname="part03-05_powers_of_base_n">

Iltimos, oldingi mashqdagi dasturni foydalanuvchi ko'paytiriladigan asosni ham kirita oladigan qilib o'zgartiring (oldingi dasturda asos doim 2 edi).

<sample-output>

Upper limit: **27**
Base: **3**
1
3
9
27

</sample-output>

<sample-output>

Upper limit: **1234567**
Base: **10**
1
10
100
1000
10000
100000
1000000

</sample-output>

Iltimos, bu mashqda `while` siklingizning sharti sifatida `True` qiymatidan foydalanmang!

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Ketma-ket sonlar yig'indisi, 1-versiya" tmcname="part03-06_consecutive_sum_v1">

Iltimos, foydalanuvchidan chegarani kiritishni so'raydigan dastur yozing. So'ng dastur yig'indi kamida foydalanuvchi belgilagan chegaraga teng bo'lgunga qadar ketma-ket sonlar yig'indisini (1 + 2 + 3 + ...) hisoblaydi. Dastur quyidagicha ishlashi kerak:

<sample-output>

Limit: **2**
3

</sample-output>

<sample-output>

Limit: **10**
10

</sample-output>

<sample-output>

Limit: **18**
21

</sample-output>

Agar kerakli chiqish qanday hisoblanishini tushunishda qiynalsangiz, keyingi mashqdagi namunaviy chiqishlar yordam berishi mumkin. Foydalanuvchi kiritgan son doim 2 ga teng yoki undan katta deb hisoblashingiz mumkin.

</in-browser-programming-exercise>

## Satrlarni qurish

Kursning eng [birinchi haftasida](/part-1/2-information-from-the-user) biz `+` operator (operator)i yordamida qisqaroq satrlardan satrlarni "qurish" mumkinligini o'rgandik. Masalan, bu to'g'ri Python kodi:

```python
words = "pride"
words = words + ", prejudice"
words = words + " and python"

print(words)
```

<sample-output>

pride, prejudice and python

</sample-output>

`+=` operator-i buni biroz ixchamroq yozish imkonini beradi:

```python
words = "pride"
words += ", prejudice"
words += " and python"

print(words)
```

Bu f-string-larga ham tegishli, o'zgaruvchilarda saqlangan qiymatlar natijaviy satrning qismi sifatida kerak bo'lsa, bu qo'l kelishi mumkin. Masalan, bu ishlaydi:

```python
course = "Introduction to Programming"
grade = 4

verdict = "You have received "
verdict += f"the grade {grade} "
verdict += f"from the course {course}"

print(verdict)
```

<sample-output>

You have received the grade 4 from the course Introduction to Programming

</sample-output>

Oldingi mashqda siz sikl ichida doim yangi qiymat qo'shish orqali ketma-ket sonlar yig'indisini hisobladingiz.

Xuddi shu g'oya satrlarga ham tegishli: siz sikl ichida satrga yangi qismlar qo'shishingiz mumkin. Bu usul quyidagi mashqda foydali bo'lishi kerak.

<in-browser-programming-exercise name="Ketma-ket sonlar yig'indisi, 2-versiya" tmcname="part03-07_consecutive_sum_v2">

Iltimos, oldingi mashqdagi dasturning yangi versiyasini yozing. Natijadan tashqari, u bajarilgan hisob-kitobni ham chiqarishi kerak:

<sample-output>

Limit: **2**
The consecutive sum: 1 + 2 = 3

</sample-output>

<sample-output>

Limit: **10**
The consecutive sum: 1 + 2 + 3 + 4 = 10

</sample-output>

<sample-output>

Limit: **18**
The consecutive sum: 1 + 2 + 3 + 4 + 5 + 6 = 21

</sample-output>

Foydalanuvchi kiritgan son doim 2 ga teng yoki undan katta deb hisoblashingiz mumkin.

</in-browser-programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="900c0293-b14c-5736-b1a3-68d4fa01ac43"></quiz>
-->
