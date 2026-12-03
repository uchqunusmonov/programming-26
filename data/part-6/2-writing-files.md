---
path: '/part-6/2-writing-files'
title: "Fayllarga yozish"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Python kodi yordamida file (fayl)lar yaratishni bilib olasiz
- Matnli ma'lumotlarni faylga yoza olasiz
- CSV fayl yaratishni bilib olasiz

</text-box>

Hozirgacha biz fayllardan ma'lumot o'qidik, lekin ma'lumotlarni fayllarga yozish ham tabiiyki mumkin. Odatda dastur ma'lumotlarni qayta ishlaydi va natijalarni faylga saqlaydi, shunda ulardan keyinroq foydalanish yoki boshqa dastur tomonidan yanada qayta ishlash mumkin bo'ladi.

Faylga ma'lumot yozmoqchi bo'lganimizda har safar yangi fayl yaratishimiz mumkin, shuningdek mavjud faylning oxiriga yangi ma'lumot qo'shishimiz ham mumkin. Ikkala holatda ham oldingi bo'limdagi `open` function (funksiya)-idan foydalanamiz. Fayllarga yozish uchun function ikkinchi argument (argument)ni talab qiladi.

## Yangi fayl yaratish

Agar yangi fayl yaratmoqchi bo'lsangiz, `open` function-ini fayl yozish rejimida ochilishi kerakligini bildiruvchi qo'shimcha `w` argumenti bilan chaqirasiz. Function chaqiruvi quyidagicha ko'rinishi mumkin:

```python
with open("new_file.txt", "w") as my_file:
    # code to write something to the file
```

**Eslatma: agar fayl allaqachon mavjud bo'lsa, uning butun mazmuni ustiga yoziladi**. Yangi fayllar yaratishda juda ehtiyotkor bo'lish kerak.

Fayl ochiq bo'lganda unga ma'lumot yozishingiz mumkin. Yozilishi kerak bo'lgan string (satr)ni argument sifatida oladigan `write` method (metod)-idan foydalanishingiz mumkin.

```python
with open("new_file.txt", "w") as my_file:
    my_file.write("Hello there!")
```

Dasturni bajarganingizda, katalogda `new_file.txt` nomli yangi fayl paydo bo'ladi. Uning mazmuni quyidagicha bo'ladi:

<sample-data>

Hello there!

</sample-data>

Agar faylda qator uzilishlari kerak bo'lsa, ularni qo'lda qo'shishingiz kerak - `write` function-i ancha tanish `print` function-iga o'xshash bo'lsa-da, aynan u kabi ishlamaydi. Shunday qilib, quyidagi dastur

```python
with open("new_file.txt", "w") as my_file:
    my_file.write("Hello there!")
    my_file.write("This is the second line")
    my_file.write("This is the last line")
```

quyidagi mazmundagi faylni hosil qiladi:

<sample-data>

Hello there!This is the second lineThis is the last line

</sample-data>

Qator uzilishlari argument satrlariga yangi qator belgisi `\n` qo'shish orqali hosil qilinadi:

```python
with open("new_file.txt", "w") as my_file:
    my_file.write("Hello there!\n")
    my_file.write("This is the second line\n")
    my_file.write("This is the last line\n")
```

Endi `new_file.txt` mazmuni quyidagicha ko'rinadi:

<sample-data>

Hello there!
This is the second line
This is the last line

</sample-data>

<programming-exercise name='Yozuv' tmcname='part06-10_inscription'>

Iltimos, foydalanuvchining ismini so'raydigan va so'ngra foydalanuvchi ko'rsatgan faylda "yozuv" yaratadigan dastur yozing. Iltimos, quyidagi misolga qarang.

<sample-output>

Whom should I sign this to: **Ada**
Where shall I save it: **inscribed.txt**

</sample-output>

`inscribed.txt` faylining mazmuni quyidagicha bo'ladi

<sample-data>

Hi Ada, we hope you enjoy learning Python with us! Best, Mooc.fi Team

</sample-data>

**Eslatma:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.

</programming-exercise>

## Mavjud faylga ma'lumot qo'shish

Agar butun faylni qayta yozish o'rniga, fayl oxiriga ma'lumot qo'shmoqchi bo'lsangiz, faylni `a` argumenti bilan qo'shish (append) rejimida ochishingiz kerak.

Agar fayl hali mavjud bo'lmasa, qo'shish rejimi xuddi yozish rejimi kabi ishlaydi.

Quyidagi dastur `new_file.txt` faylini ochadi va uning oxiriga bir nechta matn qatorini qo'shadi:

```python
with open("new_file.txt", "a") as my_file:
    my_file.write("This is the 4th line\n")
    my_file.write("And yet another line.\n")
```

Bu dastur bajarilgandan keyin fayl mazmuni quyidagicha bo'ladi:

<sample-output>

Hello there!
This is the second line
This is the last line
This is the 4th line
And yet another line.

</sample-output>

Dasturlash amaliyotida fayllarga ma'lumot qo'shish juda keng tarqalgan vazifa emas.

Ko'pincha fayl o'qiladi, qayta ishlanadi va butunlay qayta yoziladi. Masalan, mazmun faylning _o'rtasida_ o'zgarishi kerak bo'lganda, odatda butun faylni qayta yozish eng oson yo'ldir.

<programming-exercise name='Kundalik' tmcname='part06-11_diary'>

Iltimos, oddiy kundalik sifatida ishlaydigan dastur yozing. Kundalik yozuvlari `diary.txt` fayliga saqlanishi kerak. Dastur bajarilganda, u avval fayldagi mavjud yozuvlarni o'qishi kerak.

Eslatma: bu mashq uchun avtomatik testlar fayl mazmunini o'zgartiradi. Agar uning mazmunini saqlab qolmoqchi bo'lsangiz, avval faylning boshqa nom ostida nusxasini oling.

Dastur quyidagicha ishlashi kerak:

<sample-output>

1 - add an entry, 2 - read entries, 0 - quit
Function: **1**
Diary entry: **Today I ate porridge**
Diary saved

1 - add an entry, 2 - read entries, 0 - quit
Function: **2**
Entries:
Today I ate porridge
1 - add an entry, 2 - read entries, 0 - quit
Function: **1**
Diary entry: **I went to the sauna in the evening**
Diary saved

1 - add an entry, 2 - read entries, 0 - quit
Function: **2**
Entries:
Today I ate porridge
I went to the sauna in the evening
1 - add an entry, 2 - read entries, 0 - quit
Function: **0**
Bye now!

</sample-output>

Dastur ikkinchi marta bajarilganda, quyidagi sodir bo'lishi kerak:

<sample-output>

1 - add an entry, 2 - read entries, 0 - quit
Function: **2**
Entries:
Today I ate porridge
I went to the sauna in the evening
1 - add an entry, 2 - read entries, 0 - quit
Function: **0**
Bye now!

</sample-output>

**Eslatma:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.

</programming-exercise>

## CSV fayllarga yozish

CSV fayllarni boshqa har qanday fayl kabi `write` metod-i yordamida qatorma-qator yozish mumkin. Quyidagi misol `coders.csv` faylini yaratadi, uning har bir qatorida bitta dasturchining ismi, ish muhiti, sevimli tili va tajriba yillari bor. Maydonlar nuqtali vergul bilan ajratilgan.

```python
with open("coders.csv", "w") as my_file:
    my_file.write("Eric;Windows;Pascal;10\n")
    my_file.write("Matt;Linux;PHP;2\n")
    my_file.write("Alan;Linux;Java;17\n")
    my_file.write("Emily;Mac;Cobol;9\n")
```

Bu dasturni bajarish quyidagi faylni hosil qiladi:

<sample-output>

Eric;Windows;Pascal;10
Matt;Linux;PHP;2
Alan;Linux;Java;17
Emily;Mac;Cobol;9

</sample-output>

Agar yoziladigan ma'lumot kompyuter xotirasida list (ro'yxat)da saqlangan bo'lsa-chi?

```python
coders = []
coders.append(["Eric", "Windows", "Pascal", 10])
coders.append(["Matt", "Linux", "PHP", 2])
coders.append(["Alan", "Linux", "Java", 17])
coders.append(["Emily", "Mac", "Cobol", 9])
```

Biz yozmoqchi bo'lgan satrni f-string sifatida tuzib, tayyor qatorni faylga quyidagicha yozishimiz mumkin:

```python
with open("coders.csv", "w") as my_file:
    for coder in coders:
        line = f"{coder[0]};{coder[1]};{coder[2]};{coder[3]}"
        my_file.write(line+"\n")
```

Agar har bir dasturchi ma'lumotlari list-i juda uzun bo'lsa, ko'plab elementlarga ega bo'lsa, satrni qo'lda tuzish ancha noqulay bo'lardi. Buning o'rniga satrni tuzish uchun `for` loop (sikl)idan foydalanishimiz mumkin:

```python
with open("coders.csv", "w") as my_file:
    for coder in coders:
        line = ""
        for value in coder:
            line += f"{value};"
        line = line[:-1]
        my_file.write(line+"\n")
```

## Fayl mazmunini tozalash va fayllarni o'chirish

Ba'zan mavjud faylning mazmunini tozalash zarur bo'ladi. Faylni yozish rejimida ochib, darhol yopish aynan shuni amalga oshiradi:

```python
with open("file_to_be_cleared.txt", "w") as my_file:
    pass
```

Endi `with` bloki faqat aslida hech narsa qilmaydigan `pass` buyrug'ini o'z ichiga oladi. Python bo'sh bloklarga ruxsat bermaydi, shuning uchun bu yerda buyruq zarur.

Quyidagi bir qatorli yozuv yordamida `with` blokini chetlab o'tish ham mumkin:

```python
open('file_to_be_cleared.txt', 'w').close()
```

<text-box variant='hint' name="Fayllarni o'chirish">

Faylni butunlay o'chirish ham mumkin. Buning uchun operatsion tizimdan yordam so'rashimiz kerak:

```python
# the command to delete files is in the os module
import os

os.remove("unnecessary_file.csv")
```

Eslatma: test muhitidagi texnik cheklovlar tufayli bu kurs serverlarida avtomatik testlarni bajarishda ishlamaydi. Agar sizdan fayl mazmunini tozalash so'ralsa, yuqorida tasvirlangan usullardan foydalaning.

</text-box>


<programming-exercise name='Fayl mazmunini filtrlash' tmcname='part06-12_filtering_file_contents'>

`solutions.csv` fayli matematika masalalarining ba'zi yechimlarini o'z ichiga oladi:

```csv
Arto;2+5;7
Pekka;3-2;1
Erkki;9+3;11
Arto;8-3;4
Pekka;5+5;10
...jne...
```

Yuqorida ko'rganingizdek, har bir qatorda format `name_of_student;problem;result` ko'rinishida. Barcha amallar qo'shish yoki ayirish bo'lib, har birida aniq ikkita operand bor.

Iltimos, quyidagilarni bajaradigan `filter_solutions()` nomli function yozing

* `solutions.csv` faylining mazmunini o'qiydi
* _to'g'ri_ natijaga ega qatorlarni `correct.csv` fayliga yozadi
* _noto'g'ri_ natijaga ega qatorlarni `incorrect.csv` fayliga yozadi

Yuqoridagi misoldan foydalansak, `correct.csv` fayli quyidagi qatorlarni o'z ichiga oladi 

```sh
Arto;2+5;7
Pekka;3-2;1
Pekka;5+5;10
```

Qolgan ikkitasi `incorrect.csv` faylida bo'ladi.

Iltimos, qatorlarni asl fayldagi tartibda yozing. Asl faylni o'zgartirmang.

Eslatma: function necha marta chaqirilishidan qat'i nazar, aynan bir xil natija berishi kerak. Ya'ni, function bir marta chaqirilsa

```python
filter_solutions()
```

yoki ketma-ket bir necha marta chaqirilsa

```python
filter_solutions()
filter_solutions()
filter_solutions()
filter_solutions()
```

farqi bo'lmasligi kerak. Bajarilgandan keyin `correct.csv` va `incorrect.csv` fayllarining mazmuni ikkala holatda ham aynan bir xil bo'lishi kerak.

</programming-exercise>

<programming-exercise name="Shaxsiy ma'lumotlarni saqlash" tmcname='part06-13_store_personal_data'>

Iltimos, argument sifatida ba'zi identifikatsiya ma'lumotlarini o'z ichiga olgan tuple (kortej)ni oladigan `store_personal_data(person: tuple)` nomli function yozing.

Tuple quyidagi elementlarni o'z ichiga oladi:

* Ism (satr)
* Yosh (butun son)
* Bo'y (haqiqiy son)

Bu ma'lumot qayta ishlanib, `people.csv` fayliga yozilishi kerak. Fayl allaqachon ba'zi ma'lumotlarni o'z ichiga olgan bo'lishi mumkin; yangi yozuv fayl oxiriga qo'shiladi. Ma'lumot quyidagi formatda yozilishi kerak

name;age;height

Har bir yozuv alohida qatorda bo'lishi kerak. Agar function-ni `("Paul Paulson", 37, 175.5)` argumenti bilan chaqirsak, function fayl oxiriga quyidagi qatorni yozishi kerak:

`Paul Paulson;37;175.5`

</programming-exercise>

## CSV formatidagi ma'lumotlar bilan ishlash

Keling, talabalarning kursdagi natijalarini baholaydigan dastur yozamiz. Dastur talabalar olgan haftalik mashq ballarini o'z ichiga olgan CSV faylni o'qiydi. So'ngra dastur ballar yig'indisini hisoblaydi va har bir talaba erishgan bahoni aniqlaydi. Nihoyat, dastur har bir talaba uchun ballar yig'indisi va bahoni o'z ichiga olgan CSV fayl yaratadi.

Dasturga kiritish sifatida berilgan CSV fayl quyidagicha ko'rinadi:

<sample-data>

Peter;4;2;3;5;4;0;0
Paula;7;2;8;3;5;4;5
Susan;3;4;3;5;3;4;4
Emily;6;6;5;5;0;4;8

</sample-data>

Dastur mantig'i uchta function-ga bo'lingan: faylni o'qish va mazmunni qulay formatga qayta ishlash, bahoni aniqlash va faylga yozish. 

Fayl oldingi bo'limda ko'rib chiqilgan tamoyillarga muvofiq o'qiladi. Ma'lumotlar dictionary (lug'at)da saqlanadi, unda kalit talabaning ismi, qiymat esa talaba olgan ballar list-i, butun son formatida:

```python
def read_weekly_points(filename):
    weekly_points = {}
    with open(filename) as my_file:
        for line in my_file:
            parts = line.split(";")
            point_list = []
            for points in parts[1:]:
                point_list.append(int(points))
            weekly_points[parts[0]] = point_list

    return weekly_points
```

Ikkinchi function olingan ballar asosida bahoni aniqlash uchun. Bu function o'z navbatida natijalarni faylga yozadigan uchinchi function tomonidan ishlatiladi.

```python
def grade(points):
    if points < 20:
        return 0
    elif points < 25:
        return 1
    elif points < 30:
        return 2
    elif points < 35:
        return 3
    elif points < 40:
        return 4
    else:
        return 5

def save_results(filename, weekly_points):
    with open(filename, "w") as my_file:
        for name, point_list in weekly_points.items():
            point_sum = sum(point_list)
            my_file.write(f"{name};{point_sum};{grade(point_sum)}\n")
```

Bu tuzilma bizga juda oddiy main function yozish imkonini beradi. E'tibor bering, o'qiladigan va yoziladigan fayllarning nomlari main function-da argument sifatida berilgan:

```python
weekly_points = read_weekly_points("weekly_points.csv")
save_results("results.csv", weekly_points)
```

Main function bajarilganda, natijada yaratilgan `results.csv` faylining mazmuni quyidagicha ko'rinadi:

<sample-data>

Peter;18;0
Paula;34;3
Susan;26;2
Emily;41;5

</sample-data>

E'tibor bering, yuqorida aniqlangan har bir function nisbatan sodda va ularning barchasi bitta mas'uliyatga ega. Bu kattaroq butunliklarni dasturlashda keng tarqalgan va tavsiya etiladigan yondashuv. Yagona mas'uliyat tamoyili funksionallikni tekshirishni osonlashtiradi. Shuningdek, dasturga keyinroq o'zgartirishlar kiritish va yangi imkoniyatlar qo'shishni ham osonlashtiradi.

Faraz qilaylik, bitta talaba bahosini chiqarish uchun function qo'shmoqchimiz. Bizda talaba bahosini aniqlaydigan function allaqachon bor, shuning uchun uni yangi function-da ishlatishimiz mumkin:

```python
def get_grade(student_name, weekly_points):
    for name, point_list in weekly_points.items():
        if name == student_name:
            return grade(sum(point_list))


weekly_points = read_weekly_points("weekly_points.csv")
print(get_grade("Paula", weekly_points))

```

<sample-data>

3

</sample-data>

Agar dasturdagi biror funksionallikni tuzatish kerakligini aniqlasak, yaxshi loyihalangan dasturda o'zgarish faqat kodning ayrim tanlangan qismlariga ta'sir qiladi va o'zgarishlarni qayerda kiritish kerakligini aniqlash osonroq bo'ladi. Masalan, agar baho chegaralarini o'zgartirmoqchi bo'lsak, o'zgarishni faqat bahoni aniqlash function-ida amalga oshirishimiz kerak bo'ladi va u bu function-dan foydalanadigan barcha boshqa function-larda ham ishlaydi. Agar bu yagona funksionallik kodi bir nechta joyda amalga oshirilgan bo'lsa, funksionallikni o'zgartirishda barcha nusxalarni o'zgartirishni unutib qo'yish xavfi aniq mavjud bo'lardi.

<programming-exercise name='Kurs baholash, 4-qism' tmcname='part06-14_course_grading_part_4'>

Keling, oldingi bo'limdagi kurs baholash loyihasiga qaytaylik. 

Oxirgi marta qoldirganimizdek, dastur talabalar ma'lumotlari, bajarilgan mashqlar va imtihon natijalarini o'z ichiga olgan fayllarni o'qib, qayta ishlagan edi. Biz kurs haqidagi ma'lumotni o'z ichiga olgan fayl qo'shamiz. Fayl formatiga misol:

<sample-data>

<pre>

name: Introduction to Programming
study credits: 5
</pre>

</sample-data>

Keyin dastur ikkita fayl yaratishi kerak. Quyidagi mazmundagi `results.txt` nomli fayl bo'lishi kerak:

<sample-data>

<pre>
Introduction to Programming, 5 credits
======================================
name                          exec_nbr  exec_pts. exm_pts.  tot_pts.  grade
pekka peloton                 21        5         9         14        0
jaana javanainen              27        6         11        17        1
liisa virtanen                35        8         14        22        3
</pre>

</sample-data>

Statistika bo'limi loyihaning 3-qismida chiqarilgan natijalar bilan bir xil. Bu yerdagi yagona qo'shimcha - sarlavha bo'limi. 

Bundan tashqari, quyidagi formatdagi `results.csv` nomli fayl bo'lishi kerak:

<sample-data>

<pre>
12345678;pekka peloton;0
12345687;jaana javanainen;1
12345699;liisa virtanen;3
</pre>

</sample-data>

Dastur bajarilganda, u quyidagicha ko'rinishi kerak:

<sample-output>

Student information: **students1.csv**
Exercises completed: **exercises1.csv**
Exam points: **exam_points1.csv**
Course information: **course1.txt**
Results written to files results.txt and results.csv

</sample-output>

Ya'ni, dastur faqat kirish fayllarining nomlarini so'raydi. Barcha chiqish fayllarga yozilishi kerak. Foydalanuvchi faqat buni tasdiqlovchi xabarni ko'radi.

**Eslatma:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.

</programming-exercise>



<programming-exercise name="So'z qidirish" tmcname='part06-15_word_search'>

Mashq shablonida inglizcha so'zlarni o'z ichiga olgan `words.txt` fayli bor.

Iltimos, `find_words(search_term: str)` nomli function yozing. U fayldagi qidiruv so'ziga mos keladigan barcha so'zlarni o'z ichiga olgan list qaytarishi kerak.

Qidiruv so'zi kichik harflarni va quyidagi joker belgilarni (wildcard) o'z ichiga olishi mumkin:

* Nuqta `.` uning o'rnida istalgan bitta belgi maqbul ekanligini bildiradi. Masalan, `ca.` _cat_ va _car_ kabi so'zlarni, `p.ng` _ping_ va _pong_ kabi so'zlarni, `.a.e` esa _sane_, _care_ va _late_ kabi so'zlarni beradi.
* Qidiruv so'zining _oxiridagi_ yulduzcha `*` qidiruv so'zi bilan _boshlanadigan_ istalgan so'z maqbul ekanligini bildiradi. Qidiruv so'zining _boshidagi_ yulduzcha qidiruv so'zi bilan _tugaydigan_ istalgan so'z maqbul ekanligini bildiradi. Masalan, `ca*` _california_, _cat_, _caring_ va _catapult_ kabi so'zlarni, `*ane` esa _crane_, _insane_ va _aeroplane_ kabi so'zlarni beradi. Qidiruv so'zida doim faqat bitta yulduzcha bo'lishi mumkin.
* Agar qidiruv so'zida joker belgilar bo'lmasa, faqat qidiruv so'ziga aynan mos keladigan so'zlar qaytariladi. 

Ikkala joker belgi bir qidiruv so'zida hech qachon birga ishlatilmaydi deb hisoblashingiz mumkin.

Fayldagi barcha so'zlar kichik harflar bilan yozilgan. Function argumenti ham to'liq kichik harflarda bo'ladi deb hisoblashingiz mumkin.

Agar mos so'zlar topilmasa, function bo'sh list qaytarishi kerak.

Maslahat: Python-ning `startswith()` va `endswith()` satr metodlari bu yerda foydali bo'lishi mumkin. Ular haqida ko'proq ma'lumotni internetda qidirib topishingiz mumkin.

Function ishlashiga misol:

```python
print(find_words("*vokes"))
```

<sample-output>

['convokes', 'equivokes', 'evokes', 'invokes', 'provokes', 'reinvokes', 'revokes']

</sample-output>

</programming-exercise>

<programming-exercise name="Faylda saqlanadigan lug'at" tmcname='part06-16_dictionary_file'>

Iltimos, lug'at sifatida ishlaydigan dastur yozing. Foydalanuvchi yangi yozuvlar kiritishi yoki mavjud yozuvlarni qidirishi mumkin.

Dastur quyidagicha ishlashi kerak:

<sample-output>

1 - Add word, 2 - Search, 3 - Quit
Function: **1**
The word in Finnish: **auto**
The word in English: **car**
Dictionary entry added
1 - Add word, 2 - Search, 3 - Quit
Function: **1**
The word in Finnish: **roska**
The word in English: **garbage**
Dictionary entry added
1 - Add word, 2 - Search, 3 - Quit
Function: **1**
The word in Finnish: **laukku**
The word in English: **bag**
Dictionary entry added
1 - Add word, 2 - Search, 3 - Quit
Function: **2**
Search term: **bag**
roska - garbage
laukku - bag
1 - Add word, 2 - Search, 3 - Quit
Function: **2**
Search term: **car**
auto - car
1 - Add word, 2 - Search, 3 - Quit
Function: **2**
Search term: **laukku**
laukku - bag
1 - Add word, 2 - Search, 3 - Quit
Function: **3**
Bye!

</sample-output>

Lug'at yozuvlari `dictionary.txt` nomli faylga yozilishi kerak. Dastur avval fayl mazmunini o'qishi kerak. Yangi yozuvlar lug'atga qo'shilganda fayl oxiriga yoziladi.

Lug'atda saqlanadigan ma'lumotlar formatini o'zingiz tanlaysiz.

**Eslatma:** bu mashq uchun avtomatik testlar fayl mazmunini o'zgartirishi mumkin. Agar uning mazmunini saqlab qolmoqchi bo'lsangiz, avval faylning boshqa nom ostida nusxasini oling.

**Eslatma 2:** bu mashq sizdan hech qanday function yozishni talab qilmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` bloki ichiga joylashtirmasligingiz kerak.


</programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="69694e01-4c47-5b9d-8a00-b0d96a477dc7"></quiz>
-->
