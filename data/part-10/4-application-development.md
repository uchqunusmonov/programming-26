---
path: '/part-10/4-application-development'
title: "Kattaroq dastur ishlab chiqish"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Dastur (application) ishlab chiqishning ba'zi asosiy tamoyillari bilan tanish bo'lasiz
- Dasturning turli qismlarini (foydalanuvchi interfeysi, dastur mantig'i va fayl bilan ishlash) bir-biridan ajrata olasiz
- O'zingizning ancha kattaroq dasturingizni yozishni mashq qilgan bo'lasiz

</text-box>

Shu paytgacha ushbu kurs materialida biz Python'ning ko'plab imkoniyatlarini ko'rib chiqdik.

Dasturlashga kirish kursida while va for kabi control structure (boshqaruv tuzilmalari), function (funksiya)-lar, shuningdek list (ro'yxat), tuple (kortej) va dictionary (lug'at) kabi asosiy data structure (ma'lumotlar tuzilmasi)-lar bilan tanishdingiz. Printsipial jihatdan, dasturchi Python bilan ifodalamoqchi bo'lgan istalgan narsani ifodalash uchun faqat shu vositalarning o'zi yetarli.

Ushbu Dasturlash bo'yicha ilg'or kursda, materialning 8-qismidan boshlab, siz class (sinf)-lar va object (obyekt)-lar bilan tanishdingiz. Keling, 1-qismdan 7-qismgacha bo'lgan asosiy vositalar yetarli bo'lishi kerak bo'lsa, ularga qachon va _nima uchun_ ehtiyoj borligini bir lahza o'ylab ko'raylik.

## Murakkablikni boshqarish

Object va class-lar har bir dasturlash kontekstida zarur emas. Masalan, bir martalik foydalanish uchun kichikroq skript dasturlayotgan bo'lsangiz, object-lar odatda ortiqcha. Biroq kattaroq va murakkabroq narsani dasturlaganingizda, object-lar juda foydali bo'lib qoladi.

Dasturlar murakkablashganda, agar dastur qandaydir tizimli tarzda tashkil etilmagan bo'lsa, tafsilotlar miqdori tezda boshqarib bo'lmaydigan bo'lib qoladi. Hatto bu kursdagi hozirgacha bo'lgan ba'zi murakkabroq mashqlar ham materialning ushbu qismida keltirilgan namunalardan foyda ko'rgan bo'lardi.

O'nlab yillar davomida [separation of concerns](https://en.wikipedia.org/wiki/Separation_of_concerns) (vazifalarni ajratish) tushunchasi dasturlashning va umuman kompyuter fanlarining markaziy tamoyillaridan biri bo'lib kelgan. Vikipediyadan iqtibos:

_Separation of concerns bu kompyuter dasturini alohida bo'limlarga ajratish dizayn tamoyili bo'lib, har bir bo'lim alohida vazifani (concern) hal qiladi. Vazifa bu kompyuter dasturining kodiga ta'sir qiluvchi axborot to'plamidir._

Dasturni bo'limlarga ajratish, har birining o'z vazifasi bo'lishi, kompyuter dasturining muqarrar murakkabligini boshqarishga yordam beradi.

Function-lar dasturni alohida, boshqariladigan butunliklarga tashkil etishning bir usulidir. Bitta skript yozish o'rniga, g'oya kattaroq muammoning qandaydir qismini hal qiluvchi, alohida tekshirilishi mumkin bo'lgan kichik function-lar tuzishdan iborat.

Kattaroq dasturlarni boshqarishning yana bir keng tarqalgan yondashuvi bu object oriented programming (obyektga yo'naltirilgan dasturlash) tamoyillari orqali object-lardir. Ikkala yondashuvning ham afzallik va kamchiliklari bor va har bir dasturchining o'z sevimlisi bor. Hozirgacha ko'rganimizdek, object va class-lar barcha ma'lumotlarni _va_ ularni qayta ishlovchi kodni object-ning attribute (atribut) va method (metod)-larida bitta birlikda to'plashga imkon beradi. Bundan tashqari, object-lar o'zlari boshqaradigan ma'lumotlarni encapsulation (inkapsulyatsiya) qilish usulini beradi, shunda dasturning boshqa qismlari object-ning ichki tafsilotlari haqida qayg'urishi shart emas.

## Ishlangan misol: telefon daftari

Dastur class va object-larga qanday bo'linishi kerak? Bu hech qanday yagona maqbul javobga ega oson savol emas, shuning uchun misol bilan davom etamiz. Beshinchi qismda siz [telefon daftari dasturini](/part-5/3-dictionary#programming-exercise-telefon-daftari-2-versiya) bajargansiz, endi biz object oriented programming tamoyillaridan foydalanib shunga o'xshash narsani amalga oshiramiz.

Separation of concerns tamoyiliga ko'ra, dastur har biri o'z vazifasi bilan shug'ullanadigan bo'limlarga bo'linishi kerak. Object oriented programming'da bu [single-responsibility principle](https://en.wikipedia.org/wiki/Single-responsibility_principle) (yagona mas'uliyat tamoyili)ga aylanadi. Nozik tafsilotlarga kirmasdan, uning asosiy maqsadi nomidan ayon: _bitta class va uning asosida yaratilgan object-lar dasturda bitta mas'uliyatga ega bo'lishi kerak_.

Object oriented programming ko'pincha real dunyo object va hodisalarini modellashtirish usuli sifatida ishlatiladi. Real dunyodagi bitta object dastur kodida bitta class bilan modellashtiriladi. Telefon daftari holatida bunday object-lar quyidagilar bo'lishi mumkin
- shaxs
- ism
- telefon raqami

Ism va telefon raqami o'z class-lariga loyiq bo'lmagan oddiy ma'lumot bo'laklari deb o'ylanishi mumkin, lekin _shaxs_ real dunyodagi alohida jismoniy mavjudot va dasturlash olamida u class vazifasini bajarishi mumkin. Person object-i ismni va unga biriktirilgan telefon raqamlarini bog'lash uchun mas'ul bo'lardi.

_Telefon daftari_ o'zi class uchun yaxshi nomzod bo'lishi mumkin. Uning mas'uliyati turli person object-larini va ular o'z ichiga olgan ma'lumotlarni boshqarish bo'lardi.

Endi biz dasturimizning asosini ko'rsatib berdik: _telefon daftari_ va _shaxs_ dasturimizning dasturlash mantig'ini, qisqacha _application logic_ (dastur mantig'i)ni tashkil etadi. Dasturimizga yana ba'zi boshqa class-lar ham kerak bo'ladi.

Foydalanuvchi bilan har qanday o'zaro ta'sirni dastur mantig'idan alohida saqlash odatda yaxshi g'oya. Axir bu o'z-o'zidan alohida mas'uliyat. Shuning uchun asosiy dastur mantig'idan tashqari, dasturimiz foydalanuvchi interfeysini boshqaruvchi class-ni ham o'z ichiga olishi kerak.

Bundan tashqari, telefon daftarimizda ishga tushirishlar oralig'ida doimiy saqlash vositasi bo'lishi kerak. Fayl (file) bilan ishlash yana-da aniq alohida mas'uliyat, shuning uchun u o'z class-iga loyiq.

Dasturimizning asosiy komponentlari rejasiga ega bo'lganimizdan so'ng, savol tug'iladi: dasturlashni qayerdan boshlashimiz kerak? Yana to'g'ri yoki noto'g'ri javob yo'q, lekin odatda dastur mantig'ining biror qismidan boshlash yaxshi g'oya.

## 1-qadam: dastur mantig'i uchun reja

Keling, _PhoneBook_ class-idan boshlaymiz. Dastlabki amalga oshirish quyidagicha ko'rinishi mumkin:

```python
class PhoneBook:
    def __init__(self):
        self.__persons = []

    def add_number(self, name: str, number: str):
        pass

    def get_numbers(self, name: str):
        pass

```

Bu class shaxslar list-idan, shuningdek ma'lumot qo'shish va olish method-laridan iborat.

Har bir shaxs bir nechta raqamga bog'langan bo'lishi mumkin, shuning uchun `persons`ning ichki tuzilmasini dictionary bilan amalga oshiramiz. Dictionary kalitlarni ism bo'yicha qidirish imkonini beradi va dictionary kalitiga biriktirilgan qiymat list bo'lishi mumkin. Hozircha shaxsni ifodalash uchun alohida class bizga kerak emasdek ko'rinadi - dictionary yozuvi yetarli.

Keling, yuqorida sanab o'tilgan method-larni amalga oshiramiz va telefon daftarimizni sinab ko'ramiz:

```python
class PhoneBook:
    def __init__(self):
        self.__persons = {}

    def add_number(self, name: str, number: str):
        if not name in self.__persons:
            # add a new dictionary entry with an empty list for the numbers
            self.__persons[name] = []

        self.__persons[name].append(number)

    def get_numbers(self, name: str):
        if not name in self.__persons:
            return None

        return self.__persons[name]

# code for testing
phonebook = PhoneBook()
phonebook.add_number("Eric", "02-123456")
print(phonebook.get_numbers("Eric"))
print(phonebook.get_numbers("Emily"))
```

Bu quyidagini chop etishi kerak:

<sample-output>

['02-123456']
None

</sample-output>

`get_numbers` method-i, agar ism telefon daftarida bo'lmasa, `None` qaytaradi. Agar ism topilsa, u ismga biriktirilgan raqamlar list-ini qaytaradi.

Dasturga o'zgartirish kiritganingizda boshqa o'zgartirishlarga o'tishdan oldin kod kutilganidek ishlashini _har doim_ tekshirib ko'rishga arziydi. Sinov uchun ishlatiladigan kod odatda tez orada o'chirib tashlanadigan narsa va shuning uchun hech qanday test yozishga arzimaydi deb o'ylashingiz mumkin. Ko'p hollarda bu unday emas. Testlash yaxshi dasturlash natijalari uchun muhim.

Dasturdagi bug (xatolik)ni imkon qadar tezroq topib tuzatish kerak. Agar deyarli har bir yangi kod qatorining funksionalligini tekshirish odatini shakllantirsangiz, bug-larni topish va tuzatish odatda oson ekanini ko'rasiz, chunki bug eng oxirgi o'zgartirish tufayli yuzaga kelganiga ancha amin bo'lasiz. Agar dasturni faqat o'nlab kod qatorlari qo'shilgandan keyingina sinab ko'rsangiz, bug-lar uchun potentsial manbalar ham o'nlab marta ko'payadi.

## 2-qadam: foydalanuvchi interfeysi uchun reja

Asosiy dastur mantig'i tayyor bo'lgach, matnga asoslangan foydalanuvchi interfeysini amalga oshirish vaqti keldi. Bizga quyidagi dastlabki funksionallikka ega yangi class, `PhoneBookApplication` kerak bo'ladi:

```python
class PhoneBookApplication:
    def __init__(self):
        self.__phonebook = PhoneBook()

    def help(self):
        print("commands: ")
        print("0 exit")

    def execute(self):
        self.help()
        while True:
            print("")
            command = input("command: ")
            if command == "0":
                break

application = PhoneBookApplication()
application.execute()
```

Bu dastur hozircha unchalik ko'p ish qilmaydi, lekin mazmunini ko'rib chiqamiz. Constructor (konstruktor) method-i yangi PhoneBook yaratadi, u private attribute-da saqlanadi. `execute(self)` method-i dasturning matnli foydalanuvchi interfeysini ishga tushiradi, uning asosi `while` loop (sikl) bo'lib, u foydalanuvchi chiqish buyrug'ini kiritmaguncha buyruqlarni so'rashda davom etadi. Shuningdek ko'rsatmalar uchun `help(self)` method-i ham bor, u loop-ga kirishdan oldin chaqiriladi, shunda ko'rsatmalar chop etiladi.

Endi haqiqiy funksionallik qo'shamiz. Avval telefon daftariga yangi ma'lumot qo'shishni amalga oshiramiz:

```python
class PhoneBookApplication:
    def __init__(self):
        self.__phonebook = PhoneBook()

    def help(self):
        print("commands: ")
        print("0 exit")
        print("1 add entry")

    def execute(self):
        self.help()
        while True:
            print("")
            command = input("command: ")
            if command == "0":
                break
            elif command == "1":
                name = input("name: ")
                number = input("number: ")
                self.__phonebook.add_number(name, number)

application = PhoneBookApplication()
application.execute()
```

Agar foydalanuvchi yangi raqam qo'shish uchun _1_ ni kiritsa, foydalanuvchi interfeysi ism va raqamni so'raydi va ularni class-da aniqlangan tegishli method yordamida PhoneBook-ga qo'shadi.

Foydalanuvchi interfeysining yagona mas'uliyati foydalanuvchi bilan muloqot qilishdir. Yangi ism-raqam juftligini saqlash kabi har qanday boshqa funksionallik PhoneBook object-ining mas'uliyati hisoblanadi.

Foydalanuvchi interfeysi class-imiz tuzilmasini yaxshilash uchun joy bor. Yangi yozuv qo'shish buyrug'ini boshqaruvchi `add_entry(self)` method-ini yarataylik:

```python
class PhoneBookApplication:
    def __init__(self):
        self.__phonebook = PhoneBook()

    def help(self):
        print("commands: ")
        print("0 exit")
        print("1 add entry")

    # separation of concerns in action: a new method for adding an entry
    def add_entry(self):
        name = input("name: ")
        number = input("number: ")
        self.__phonebook.add_number(name, number)

    def execute(self):
        self.help()
        while True:
            print("")
            command = input("command: ")
            if command == "0":
                break
            elif command == "1":
                self.add_entry()

application = PhoneBookApplication()
application.execute()
```

_Separation of concerns_ tamoyili method-lar darajasiga ham tatbiq etiladi. Foydalanuvchi interfeysining butun funksionalligini bitta murakkab `while` loop-da joylashtirishimiz mumkin edi, lekin har bir funksionallikni o'z method-iga ajratgan ma'qul. `execute()` method-ining mas'uliyati faqat foydalanuvchi kiritgan buyruqlarni tegishli method-larga topshirishdan iborat. Bu dasturimizning o'sib borayotgan murakkabligini boshqarishga yordam beradi. Masalan, agar keyinroq yozuv qo'shish usulini o'zgartirmoqchi bo'lsak, bu holda e'tiborni `add_entry()` method-iga qaratish kerakligi darhol ayon.

Keling, foydalanuvchi interfeysimizga yozuvlarni qidirish funksionalligini qo'shamiz. Buning ham o'z method-i bo'lishi kerak:

```python
class PhoneBookApplication:
    def __init__(self):
        self.__phonebook = PhoneBook()

    def help(self):
        print("commands: ")
        print("0 exit")
        print("1 add entry")
        print("2 search")

    def add_entry(self):
        name = input("name: ")
        number = input("number: ")
        self.__phonebook.add_number(name, number)

    def search(self):
        name = input("name: ")
        numbers = self.__phonebook.get_numbers(name)
        if numbers == None:
            print("number unknown")
            return
        for number in numbers:
            print(number)

    def execute(self):
        self.help()
        while True:
            print("")
            command = input("command: ")
            if command == "0":
                break
            elif command == "1":
                self.add_entry()
            elif command == "2":
                self.search()
            else:
                self.help()

application = PhoneBookApplication()
application.execute()
```

Endi bizda sinovga tayyor oddiy ishlaydigan telefon daftari dasturi bor. Quyida ishga tushirish misoli keltirilgan:

<sample-output>

commands:
0 exit
1 add entry
2 search

command: **1**
name: **Eric**
number: **02-123456**

command: **1**
name: **Eric**
number: **045-4356713**

command: **2**
name: **Eric**
02-123456
045-4356713

command: **2**
name: Emily
number unknown

command: **0**

</sample-output>

Bunday oddiy dastur uchun biz ancha ko'p kod yozdik. Agar hammasini bitta `while` loop ichida yozganimizda, ehtimol ancha kamroq kod bilan kifoyalanardik. Biroq kodni o'qish ancha oson, tuzilma aniq va yangi imkoniyatlarni qo'shishda qiyinchilik bo'lmasligi kerak.

## 3-qadam: ma'lumotlarni fayldan import qilish

Aytaylik, bizda allaqachon fayl ichida saqlangan ba'zi telefon raqamlari bor va biz buni dastur ishga tushganda o'qimoqchimiz. Ma'lumotlar fayli quyidagi CSV formatida:

```csv
Eric;02-1234567;045-4356713
Emily;040-324344
```

Fayllar bilan ishlash aniq alohida mas'uliyat sohasi, shuning uchun u o'z class-iga loyiq:

```python
class FileHandler:
    def __init__(self, filename):
        self.__filename = filename

    def load_file(self):
        names = {}
        with open(self.__filename) as f:
            for line in f:
                parts = line.strip().split(';')
                name, *numbers = parts
                names[name] = numbers

        return names
```

Constructor method fayl nomini argument sifatida qabul qiladi. `load_file(self)` method-i fayl mazmunini o'qiydi. U har bir qatorni ikki qismga ajratadi: ism va raqamlar list-i. Keyin ularni dictionary-ga qo'shadi, ism kalit, list esa qiymat bo'ladi.

Method Python'ning ajoyib imkoniyatidan foydalanadi: avval list-dan ba'zi elementlarni alohida tanlab, keyin qolgan elementlarni yangi list-ga olish mumkin. Misolni quyida ko'rishingiz mumkin. [6-qismdan](/part-6/1-reading-files#reading-csv-files) eslayotgan bo'lsangiz, string (satr) `split` method-i list qaytaradi.

```python
my_list = [1, 2, 3, 4, 5]
first, second, *rest = my_list
print(first)
print(second)
print(rest)
```

<sample-output>

1
2
[3, 4, 5]

</sample-output>

Assignment statement (o'zlashtirish operatori)da `rest` variable (o'zgaruvchi) nomi oldidagi `*` bu oxirgi variable list-dagi uchinchisidan boshlab barcha qolgan elementlarni o'z ichiga olishi kerakligini bildiradi.

Fayl bilan ishlovchi class-ni dasturimizga kiritishdan oldin uni albatta alohida sinab ko'rishimiz kerak:

```python
t = FileHandler("phonebook.txt")
print(t.load_file())
```

<sample-output>

{'Eric': ['02-1234567', '045-4356713'], 'Emily': ['040-324344']}

</sample-output>

Fayl bilan ishlovchi class yaxshi ishlayotganga o'xshagani uchun, uni dasturimizga qo'shishimiz mumkin. Aytaylik, dastur har safar ishga tushganda faylni birinchi bo'lib o'qimoqchimiz. Faylni o'qish uchun mantiqiy joy `PhoneBookApplication` class-ining constructor-i bo'lardi:

```python
class PhoneBookApplication:
    def __init__(self):
        self.__phonebook = PhoneBook()
        self.__filehandler = FileHandler("phonebook.txt")

        # add the names and numbers from the file to the phone book
        for name, numbers in self.__filehandler.load_file().items():
            for number in numbers:
                self.__phonebook.add_number(name, number)

    # the rest of the program
```

Bu funksionallik ham sinalishi kerak. Fayl mazmuniga dasturimizning foydalanuvchi interfeysi orqali murojaat qilish mumkinligiga ishonch hosil qilganimizdan so'ng, keyingi bosqichga o'tishimiz mumkin.

## 4-qadam: ma'lumotlarni faylga eksport qilish

Dasturimizning asosiy versiyasidagi oxirgi imkoniyat telefon daftari mazmunini ma'lumotlar o'qilgan o'sha faylga qaytarib saqlashdir.

Bu `PhoneBook` class-ga o'zgartirish kiritishni talab qiladi. Telefon daftari mazmunini eksport qila olishimiz kerak:

```python
class PhoneBook:
    def __init__(self):
        self.__persons = {}

    # ...

    # return all entries (in dictionary format)
    def all_entries(self):
        return self.__persons
```

Faylga haqiqiy saqlashni `FileHandler` class-i boshqarishi kerak. Telefon daftarining dictionary ko'rinishini argument sifatida qabul qiluvchi `save_file` method-ini qo'shamiz:

```python
class FileHandler():
    def __init__(self, filename):
        self.__filename = filename

    def load_file(self):
        # ...

    def save_file(self, phonebook: dict):
        with open(self.__filename, "w") as f:
            for name, numbers in phonebook.items():
                line = [name] + numbers
                f.write(";".join(line) + "\n")
```

Saqlash dastur chiqayotganda sodir bo'lishi kerak. Foydalanuvchi interfeysiga shu maqsad uchun method qo'shamiz va uni `while` loop-dan chiqishdan oldin chaqiramiz:

```python

class PhoneBookApplication:
    # the rest of the code for the user interface

    # a method which gets executed as the program exits
    def exit(self):
        self.__filehandler.save_file(self.__phonebook.all_entries())

    def execute(self):
        self.help()
        while True:
            print("")
            command = input("command: ")
            if command == "0":

                self.exit()
                break
            elif command == "1":
                self.add_entry()
            elif command == "2":
                self.search()
            else:
                self.help()
```

<programming-exercise name='Telefon daftarini kengaytirish, 1-versiya' tmcname='part10-10_phone_book_v1'>

Ushbu mashqda siz telefon daftari dasturiga kichik kengaytma yaratasiz. Yuqoridagi misoldagi kod mashq shablonida bor. Iltimos, foydalanuvchiga telefon daftarini raqam bo'yicha qidirish imkonini beruvchi buyruq qo'shing. Qo'shimchadan keyin dastur quyidagicha ishlashi kerak:

<sample-output>

commands:
0 exit
1 add entry
2 search
3 search by number

command: **1**
name: **Eric**
number: **02-123456**

command: **1**
name: **Eric**
number: **045-4356713**

command: **3**
number: **02-123456**
Eric

command: **3**
number: **0100100**
unknown number

command: **0**

</sample-output>

Iltimos, bu qo'shimchani dasturning joriy tuzilmasiga muvofiq amalga oshiring. Bu `PhoneBookApplication` class-ida yangi funksionallik uchun mos yordamchi method qo'shishingiz va `while` loop-ga yangi tarmoq qo'shishingiz kerakligini anglatadi. `PhoneBook` class-ida raqam bo'yicha qidirishga imkon beruvchi method qo'shishingiz kerak.

**Eslatma:** dasturingizni sinab ko'rayotganda `phonebook.txt` faylida juda ko'p turli raqamlar saqlanib qolsa, dastur ishga tushganda fayldan ziddiyatli ma'lumotlar o'qilsa, lokal testlar o'tmasligi mumkin. Lokal testlarni ishga tushirishdan _oldin_ mashq papkasidagi barcha `phonebook.txt` fayllarining mazmunini bo'shatib ko'rishingiz mumkin. Dasturingiz qaysi fayldan foydalanishi Visual Studio Code sozlamalaringizga bog'liq bo'lishi mumkin. Iltimos, [6-qismdagi](/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file) tushuntirishga qarang. Agar yechimingiz to'g'ri bo'lsa, serverdagi testlar baribir odatdagidek o'tishi kerak.

</programming-exercise>

## Dictionary-dagi object-lar

Keyingi mashqda sizdan telefon daftaringizni dictionary-dagi qiymatlar list-lar emas, _object-lar_ bo'ladigan qilib o'zgartirish so'raladi.

Bunda tabiatan g'alati narsa yo'q, lekin bu kursda bunday narsa birinchi marta taklif qilinmoqda, shuning uchun mashqqa sho'ng'ishdan oldin soddaroq misolni ko'rib chiqamiz.

Mana talabalar kursda nechta mashq bajarganini kuzatib boruvchi dastur. Har bir talabaning mashqlar soni oddiy object-da saqlanadi:

```python
class ExerciseCounter:
    def __init__(self):
        self.__exercises = 0

    def done(self):
        self.__exercises += 1

    def how_many(self):
        return self.__exercises
```

Quyidagi main function (asosiy funksiya) yuqoridagi class-dan foydalanadi:

```python
students = {}

print("let's do some exercises")
while True:
    name = input("student: ")
    if len(name) == 0:
        break

    # create a new object if it doesn't exist yet
    if not name in students:
        students[name] = ExerciseCounter()

    # add a new done exercise to the counter
    students[name].done()

print()
print("exercises completed:")

for student, exercises in students.items():
    print(f"{student}'s exercises: {exercises.how_many()}")
```

Yuqoridagini ishga tushirish quyidagicha ko'rinishi mumkin:

<sample-output>

let's do some exercises
student: **peter**
student: **sarah**
student: **andy**
student: **sarah**
student: **charlotte**
student: **charlotte**
student: **andy**
student: **sarah**
student:

exercises completed:
peter's exercises: 1
andy's exercises: 2
sarah's exercises: 3
charlotte's exercises: 2

</sample-output>

Yuqoridagi misolda e'tiborga olinadigan bir nechta jihat bor. Foydalanuvchi ism kiritganda, dastur avval ism dictionary-da allaqachon kalit ekanligini tekshiradi. Agar ism mavjud bo'lmasa, yangi object yaratiladi va dictionary-ga yozuv sifatida qo'shiladi:

```python
if not name in students:
    students[name] = ExerciseCounter()
```

Shundan keyin biz kalit sifatida ishlatilgan talaba ismiga biriktirilgan object mavjudligiga _amin_ bo'lishimiz mumkin. U yoki hozirgina yaratilgan, yoki loop-ning oldingi iteratsiyasidan allaqachon mavjud edi. Qanday bo'lmasin, endi object-ni kalit bilan olib, `done` method-ini chaqirishimiz mumkin:

```python
students[name].done()
```

Yuqoridagi qator aslida ikkita alohida hodisani o'z ichiga oladi. Biz yordamchi variable-dan foydalanib, uni ikki alohida kod qatoriga ham yozishimiz mumkin edi:

```python
students_counter = students[name]
students_counter.done()
```

Eslatma: object bu yerda yordamchi variable-ga biriktirilgan bo'lsa ham, object avvalgidek dictionary-da mavjud bo'lib qoladi. Yordamchi variable dictionary-dagi object-ga _reference (havola)_ni saqlaydi.

Agar yuqoridagi kodda aslida nima sodir bo'lishiga unchalik amin bo'lmasangiz, [vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#mode=edit) bilan sinab ko'ring.

<programming-exercise name='Telefon daftarini kengaytirish, 2-versiya' tmcname='part10-11_phone_book_v2'>

Ushbu mashqda siz `PhoneBookApplication`ning yana bir versiyasini yaratasiz. Ismga biriktirilishi mumkin bo'lgan ma'lumotlarga manzillarni qo'shasiz. Soddalik uchun faylga saqlash funksionalligi olib tashlangan va o'zgarishga yaxshiroq moslashish uchun ba'zi boshqa method-lar qayta nomlangan.

## Shaxs ma'lumotlari uchun alohida class

Iltimos, shaxs ma'lumotlarini qayta ishlash usulini o'zgartiring. Shaxslarning telefon raqamlari va manzillarini boshqaruvchi `Person` nomli class amalga oshiring. Class quyidagicha ishlashi kerak:

```python
person = Person("Eric")
print(person.name())
print(person.numbers())
print(person.address())
person.add_number("040-123456")
person.add_address("Mannerheimintie 10 Helsinki")
print(person.numbers())
print(person.address())
```

<sample-output>

Eric
[]
None
['040-123456']
Mannerheimintie 10 Helsinki

</sample-output>

## PhoneBook Person class-idan foydalanadi

Iltimos, dasturingizning ichki amalga oshirilishini `PhoneBook` class-ingiz telefon daftaridagi ma'lumotlarni saqlash uchun `Person` class object-laridan foydalanadigan qilib o'zgartiring. Ya'ni, `__persons` attribute-i hali ham dictionary-ni o'z ichiga olishi kerak, lekin qiymatlar list-lar emas, Person object-lari bo'lishi kerak. Dasturingiz foydalanuvchisi hech qanday farqni sezmasligi kerak; o'zgarishlar foydalanuvchi interfeysiga ta'sir qilmasligi kerak.

**OGOHLANTIRISH:** kodingizga ushbu mashqda tasvirlangandek tuzilmaviy o'zgartirishlar kiritganingizda, har doim kichik qadamlar bilan harakat qiling va har bir mumkin bo'lgan bosqichda sinab ko'ring. Barcha o'zgartirishlarni birdaniga kiritishga urinmang. Bu kodingizda **jiddiy muammolarga duch kelishning** aniq yo'li.

Mos birinchi qadam `PhoneBook` class-ining funksionalligini to'g'ridan-to'g'ri tekshirish uchun biroz kod yozish bo'lishi mumkin. Masalan, quyidagi kod hech bo'lmaganda hech qanday xatoga olib kelmasligi kerak:

```python
phonebook = PhoneBook()
phonebook.add_number("Eric", "02-123456")
print(phonebook.get_entry("Eric"))
print(phonebook.get_entry("Emily"))
```

Telefon daftaridan yozuvni olish method-ining yangi nomiga e'tibor bering. Avtomatik testlar `get_entry` method-ingizning chop etishi nima ekanligini tekshirmaydi, lekin yuqoridagi kod hech qanday xato ko'tarmasligiga va natija sizning amalga oshirishingizda mantiqqa ega ekaniga ishonch hosil qiladi.

Dasturingizga kerakli o'zgartirishlarni kiritib, `PhoneBook` class ichidagi funksionallikni albatta tekshirib bo'lganingizdan so'ng, foydalanuvchi interfeysiga o'tib, hammasi hali ham kutilganidek ishlashini ko'rishingiz mumkin.

## Manzil qo'shish

Iltimos, telefon daftaringizdagi yozuvga manzil qo'shish funksionalligini amalga oshiring. Dastur quyidagicha ishlashi kerak:

<sample-output>

commands:
0 exit
1 add number
2 search
3 add address

command: **1**
name: **Eric**
number: **02-123456**

command: **3**
name: **Emily**
address: **Viherlaaksontie 7, Espoo**

command: **2**
name: **Eric**
02-123456
address unknown

command: **2**
name: **Emily**
number unknown
Viherlaaksontie 7, Espoo

command: **3**
name: **Eric**
address: **Linnankatu 75, Turku**

command: 2
name: **Eric**
02-123456
Linnankatu 75, Turku

command: **2**
name: **Wilhelm**
address unknown
number unknown

command: **0**

</sample-output>

**OGOHLANTIRISH va maslahat:** oldingi mashqda aytilganidek, barcha o'zgartirishlarni birdaniga kiritishga urinmang. Bu kodingizda **jiddiy muammolarga duch kelishning** aniq yo'li.

Avval `PhoneBook` class-idan to'g'ridan-to'g'ri foydalanib manzillarni ishonchli qo'shishingiz mumkinligiga ishonch hosil qiling. Buni tekshirib bo'lganingizdan so'ng, foydalanuvchi interfeysiga kerakli o'zgartirishlarga o'tishingiz mumkin.

</programming-exercise>

## Yakuniy mulohazalar

Yuqoridagi PhoneBook misolining tuzilmasi object oriented programming asosiy tamoyillariga ancha yaxshi amal qiladi. Asosiy qoida dasturdagi turli mas'uliyatlarni aniqlash va ularni turli class va method-lar o'rtasida mantiqan taqsimlashdir. Bu bo'linishning asosiy sabablaridan biri murakkablikni boshqarishdir. Yana bir muhim sabab shundaki, mas'uliyatlarning mantiqiy bo'linishi - professional terminologiyada modullik (modularity) - ko'pincha kodni qo'llab-quvvatlash va kengaytirishni osonlashtiradi.

Keng dunyoda ishlab chiqilayotgan va foydalanilayotgan dasturiy ta'minot paketlarida ishlab chiqishning mutlaq eng qimmat jihati qo'llab-quvvatlash va kengaytirishdir, ya'ni mavjud dasturiy ta'minotdagi xatolarni tuzatish va yangi imkoniyatlarni amalga oshirish. To'g'ri amalga oshirilgan modullik dasturiy ta'minot ishlab chiqishda moliyaviy jihatdan juda muhim xususiyatdir.

Bu yerda ta'kidlashga arziydigan yana bir nechta object oriented programming tamoyillari bor. PhoneBook asosiy dastur mantig'ini _ham_ foydalanuvchi interfeysidan, _ham_ har qanday ma'lumot saqlash vositalaridan qanday ajratish mumkinligi (va ajratish kerakligi)ning yaxshi namunasidir. Bu bir necha sabab bilan muhim. Birinchidan, bu ajratish kodni kichikroq birliklarda, bir vaqtda bitta class va method bilan sinash imkonini beradi. Ikkinchidan, asosiy mantiq endi tashqi dunyo interfeyslaridan mustaqil bo'lgani uchun, butun dasturni buzmasdan asosiy mantiqning yoki interfeyslarning amalga oshirilishini ma'lum darajada o'zgartirish mumkin.

PhoneBook dasturidagi fayl bilan ishlash jarayoni quyidagicha kechadi: dastur faylni faqat bir marta, ishga tushganda o'qiydi. Shundan keyin barcha ma'lumotlar dasturdagi variable-larda saqlanadi. Dastur chiqayotganda u yana barcha ma'lumotlarni saqlaydi, amalda faylni qayta yozadi. Ko'p hollarda tashqi fayllar bilan ishlashning tavsiya etiladigan usuli aynan shu, chunki ma'lumotlarni joyida tahrirlash ko'pincha ancha murakkabroq.

Yaxshi dasturlash amaliyotlarini o'rganish uchun ko'plab yaxshi qo'llanmalar bor. Ulardan biri Robert Martinning [Clean Code](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882) kitobi. Biroq kitobdagi kod misollari Java'da amalga oshirilgan, shuning uchun dasturchilik faoliyatingizning hozirgi bosqichida misollar ustida ishlash ancha mashaqqatli bo'lishi mumkin, garchi kursning o'zi xodimlari kitobni juda tavsiya qilsa-da. Oson qo'llab-quvvatlanadigan, kengaytiriladigan, yuqori sifatli kod mavzulari quyidagi kurslarda yanada chuqurroq o'rganiladi:
[Dasturiy ta'minot ishlab chiqish metodlari](https://studies.helsinki.fi/courses/cu/hy-CU-118024742-2020-08-01) va [Dasturiy ta'minot injiniringi](https://studies.helsinki.fi/courses/cu/hy-CU-118024909-2020-08-01).

Belgilangan object oriented programming tamoyillariga muvofiq kod yozish o'z narxiga ega. Ehtimol, amalga oshirishni bir uzluksiz "spagetti kod" bilan yozganingizdan ko'ra ko'proq kod yozasiz. Dasturchining asosiy mahoratlaridan biri har bir vaziyat uchun eng yaxshi yondashuvni tanlashdir. Ba'zan darhol foydalanish uchun biror narsani tezda yig'ish zarur. Boshqa tomondan, agar yaqin kelajakda kod qayta ishlatilishi, qo'llab-quvvatlanishi yoki yanada rivojlantirilishi kutilsa, siz tomondan yoki, ayniqsa muhimi, butunlay boshqa kishi tomonidan, dastur kodining o'qilishi va mantiqiy modulligi muhim bo'lib qoladi. Ko'pincha, agar qilishga arziydigan ish bo'lsa, uni yaxshi qilishga arziydi, hatto ishlab chiqishning eng dastlabki bosqichlarida ham.

Materialning ushbu qismini yakunlash uchun yana bitta kattaroq dasturni amalga oshirasiz.

<programming-exercise name='Kurs yozuvlari' tmcname='part10-12_course_records'>

Iltimos, o'qishlaringizni kuzatib borish uchun interaktiv dastur yozing. Ichki tuzilma sizga bog'liq, lekin bu yuqoridagi PhoneBook misoliga o'xshash tuzilma yaratishni mashq qilish uchun yaxshi imkoniyat bo'ladi.

Dasturingiz quyidagicha ishlashi kerak:

<sample-output>

1 add course
2 get course data
3 statistics
0 exit

command: **1**
course: **ItP**
grade: **3**
credits: **5**

command: **2**
course: **ItP**
ItP (5 cr) grade 3

command: **1**
course: **ItP**
grade: **5**
credits: **5**

command: **2**
course: **ItP**
ItP (5 cr) grade 5

command: **1**
course: **ItP**
grade: **1**
credits: **5**

command: **2**
course: **ItP**
ItP (5 cr) grade 5

command: **2**
course: **Introduction to Java**
no entry for this course

command: **1**
course: **ACiP**
grade: **1**
credits: **10**

command: **1**
course: **ItAI**
grade: **2**
credits: **5**

command: **1**
course: **Algo101**
grade: **4**
credits: **1**

command: **1**
course: **CompModels**
grade: **5**
credits: **8**

command: **3**
5 completed courses, a total of 29 credits
mean 3.4
grade distribution
5: xx
4: x
3:
2: x
1: x

command: **0**

</sample-output>

Har bir kurs nomi yozuvlarda bitta yozuvga olib kelishi kerak. Baho kurs ma'lumotlarini qayta kiritish orqali oshirilishi mumkin, lekin baho hech qachon pasaytirilmasligi kerak.

Bu mashq ikki mashq balliga arziydi. Birinchisi dasturingizda 1, 2 va 0 buyruqlari to'g'ri ishlagandan keyin beriladi. Ikkinchisi 3-buyruq ham kutilganidek ishlasa beriladi.

</programming-exercise>

## Xotima

Materialning ushbu qismini yakunlash uchun, keling, bir lahzaga telefon daftari misolining foydalanuvchi interfeysiga qaytaylik.

```python
class PhoneBookApplication:
    def __init__(self):
        self.__phonebook = PhoneBook()
        self.__filehandler = FileHandler("phonebook.txt")

    # the rest of the program

application = PhoneBookApplication()
application.execute()
```

`PhoneBookApplication` object-i ham `PhoneBook` object-ini, ham `FileHandler` object-ini o'z ichiga oladi. FileHandler-ga uzatiladigan fayl nomi hozirda `PhoneBookApplication` class-iga qattiq yozib qo'yilgan. Bu dasturning _foydalanuvchi interfeysi_ nuqtai nazaridan mutlaqo ahamiyatsiz tafsilot. Aslida u _separation of concerns_ tamoyilini buzadi: `PhoneBook` object-i o'z mazmunini qayerga saqlashi `PhoneBookApplication`ga daxldor bo'lmasligi kerak, ammo joylashuvni o'zgartirmoqchi bo'lsak, `PhoneBookApplication` kodini o'zgartirishimiz kerak bo'lardi.

FileHandler object-ini `PhoneBookApplication` class-idan _tashqarida_ biror joyda yaratib, uni dasturga argument sifatida uzatish yaxshiroq g'oya bo'lardi:

```python
class PhoneBookApplication:
    def __init__(self, storage_service):
        self.__phonebook = PhoneBook()
        self.__storage_service = storage_service

    # the rest of the user interface

# create a FileHandler
storage_service = FileHandler("phonebook.txt")
# pass it as an argument to PhoneBookApplication's constructor
application = PhoneBookApplication(storage_service)
application.execute()
```

Bu `PhoneBookApplication` class-idan _keraksiz bog'liqlik_ (dependency)ni olib tashlaydi. Agar fayl nomi o'zgarsa, foydalanuvchi interfeysini endi o'zgartirish shart emas. Biz shunchaki constructor-ga boshqa argument uzatishimiz kerak:

```python
class PhoneBookApplication:
    def __init__(self, filename):
        self.__phonebook = PhoneBook()
        self.__filename = filename

    # the rest of the user interface

# use a different filename
storage_service = FileHandler("new_phonebook.txt")
application = PhoneBookApplication(storage_service)
application.execute()
```

Bu o'zgarish bizga ancha ekzotik saqlash joylarini, masalan internetdagi bulutli xizmatni ko'rib chiqish imkonini ham beradi. Biz shunchaki bulutli xizmatdan foydalanadigan va `PhoneBookApplication`ga `FileHandler` bilan aynan bir xil method-larni taklif qiladigan class amalga oshirishimiz kerak.

Bu yangi "cloud handler" class-ining instance (nusxa)ini constructor-ga argument sifatida uzatish mumkin va foydalanuvchi interfeysidagi birorta ham kod qatorini o'zgartirish shart emas:

```python
class CloudHandler:
    # code for saving the contents of the phone book
    # in a cloud service on the internet

storage_service = CloudHandler("amazon-cloud", "username", "passwrd")
application = PhoneBookApplication(storage_service)
application.execute()
```

Avval ko'rganingizdek, bunday texnikalardan foydalanish o'z narxiga ega, chunki ko'proq kod yozish kerak, shuning uchun dasturchi bu maqbul kelishuv ekanligini o'ylab ko'rishi kerak.

Yuqorida bayon etilgan texnika _dependency injection_ (bog'liqlikni kiritish) deb ataladi. Nomidan ko'rinib turibdiki, g'oya object talab qiladigan har qanday bog'liqlikni object-ning _tashqarisidan_ taqdim etishdir. Bu dasturchining asboblar to'plamidagi juda foydali vosita, chunki u dasturlarga yangi imkoniyatlarni amalga oshirishni osonlashtiradi va avtomatik testlashga yordam beradi. Bu mavzu yuqorida tilga olingan [Dasturiy ta'minot ishlab chiqish metodlari](https://studies.helsinki.fi/courses/cu/hy-CU-118024742-2020-08-01) va [Dasturiy ta'minot injiniringi](https://studies.helsinki.fi/courses/cu/hy-CU-118024909-2020-08-01) kurslarida yanada chuqurroq o'rganiladi.

Iltimos, kursning ushbu qismi bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="0341ead5-6a31-5ce5-92e8-215b8c990c32"></quiz>

