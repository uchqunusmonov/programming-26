---
path: '/part-11/2-more-comprehensions'
title: "Comprehension-lar haqida yana"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz comprehension-larni satrlar (string) bilan ishlata olasiz
- Siz comprehension-larni o'z sinflaringiz (class) bilan qanday ishlatishni bilib olasiz
- Siz dictionary comprehension-lar (lug'at comprehension-lari) yarata olasiz

</text-box>

Ro'yxatlar (list) comprehension-lar uchun ehtimol eng keng tarqalgan obyekt, ammo comprehension-lar istalgan elementlar ketma-ketligi, shu jumladan satrlar bilan ham ishlaydi. Xuddi oldingi bo'limdagi ro'yxat misollaridagi kabi, agar satr ustida list comprehension bajarilsa, satrdagi elementlar (ya'ni belgilar) birma-bir olinadi, berilgan ifoda (expression) bo'yicha qayta ishlanadi va ro'yxatda saqlanadi.

```python
name = "Peter Python"

uppercased = [character.upper() for character in name]
print(uppercased)
```

<sample-output>

['P', 'E', 'T', 'E', 'R', ' ', 'P', 'Y', 'T', 'H', 'O', 'N']

</sample-output>

Natija haqiqatan ham ro'yxat, buni comprehension atrofidagi qavs yozuvi belgilaydi. Agar buning o'rniga satr kerak bo'lsa, ro'yxatni satrga aylantirish uchun satr metodi (method) `join` dan foydalanishimiz mumkin. Esingizda bo'lsin, metod belgilar orasida "yelim" sifatida ishlatmoqchi bo'lgan satrimiz ustida chaqiriladi. Keling, bir nechta misolni ko'rib chiqaylik:

```python
name = "Peter"
char_list = list(name)
print(char_list)

print("".join(char_list))
print(" ".join(char_list))
print(",".join(char_list))
print(" and ".join(char_list))
```

<sample-output>

['P', 'e', 't', 'e', 'r']
Peter
P e t e r
P,e,t,e,r
P and e and t and e and r

</sample-output>

List comprehension-lar va `join` metodi boshqa satrlar asosida yangi satrlar yaratishni osonlashtiradi. Masalan, boshqa satrdagi faqat unli harflarni o'z ichiga olgan satr yaratishimiz mumkin:

```python
test_string = "Hello there, this is a test!"

vowels = [character for character in test_string if character in "aeiou"]
new_string = "".join(vowels)

print(new_string)
```

<sample-output>

eoeeiiae

</sample-output>

Yuqoridagi misolda list comprehension va `join` metodi alohida qatorlarda, lekin ularni bitta ifodaga birlashtirish mumkin:

```python
test_string = "Hello there, this is a test!"

vowel_string = "".join([character for character in test_string if character in "aeiou"])

print(vowel_string)
```

Ko'plab Python dasturchilari bunday bir qatorli yechimlarga qasam ichadi, shuning uchun ularni o'qishni o'rganishga arziydi. Hatto `split` metodini ham qo'shishimiz mumkin, shunda butun gaplarni bitta operator (statement) bilan samarali qayta ishlay olamiz. Quyidagi misolda gapdagi har bir so'zning birinchi harfi olib tashlanadi:

```python
sentence = "Sheila keeps on selling seashells on the seashore"

sentence_no_initials = " ".join([word[1:] for word in sentence.split()])
print(sentence_no_initials)
```

<sample-output>

heila eeps n elling eashells n he eashore

</sample-output>

Keling, buni bosqichma-bosqich ko'rib chiqaylik:

- `word[1:]` ikkinchi belgidan (indeks 1 dan) boshlab qism satrni ajratib oladi 
- `sentence.split()` gapni berilgan belgi bo'yicha bo'limlarga ajratadi. Bu holda metodga argument berilmagan, shuning uchun gap odatiy bo'yicha bo'sh joy belgilarida ajratiladi
- `" ".join()` ro'yxatdagi elementlarni orasiga bo'sh joy belgisi qo'yib, yangi satrga birlashtiradi

Yanada an'anaviy iterativ yondashuv quyidagicha ko'rinishi mumkin

```python
sentence = "Sheila keeps on selling seashells on the seashore"

word_list = []
words = sentence.split()
for word in words:
    word_no_initials = word[1:]
    word_list.append(word_no_initials)

sentence_no_initials = " ".join(word_list)

print(sentence_no_initials)
```

<programming-exercise name='Taqiqlanganlarni filtrlash' tmcname='part11-08_filter_forbidden'>

Iltimos, ikkita satrni argument sifatida qabul qiladigan `filter_forbidden(string: str, forbidden: str)` nomli funksiya yozing. Funksiya birinchi satrning yangi versiyasini qaytarishi kerak. U ikkinchi satrdagi hech qanday belgini o'z ichiga olmasligi kerak.

Funksiya list comprehension-lar yordamida amalga oshirilishi kerak. Funksiyaning maksimal uzunligi uch qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Iltimos, quyidagi misolga qarang.

```python
sentence = "Once! upon, a time: there was a python!??!?!"
filtered = filter_forbidden(sentence, "!?:,.")
print(filtered)
```

<sample-output>

Once upon a time there was a python

</sample-output>

</programming-exercise>

## O'z sinflarimiz va comprehension-lar

Comprehension-lar o'z sinflaringiz nusxalarini (instance) qayta ishlash yoki hosil qilish uchun foydali vosita bo'lishi mumkin, buni quyidagi misollarda ko'ramiz.

Avval `Country` sinfini ko'rib chiqaylik. Bu bitta mamlakatning oddiy modeli bo'lib, nom va aholi soni atributlariga (attribute) ega. Quyidagi asosiy funksiyada biz avval bir nechta Country obyektini (object) yaratamiz, so'ng list comprehension yordamida faqat aholisi besh milliondan ko'p bo'lganlarini tanlaymiz.

```python
class Country:
    """ This class models a single country with population """
    def __init__(self, name: str, population: int):
        self.name = name
        self.population = population

if __name__ == "__main__":
    finland = Country("Finland", 6000000)
    malta = Country("Malta", 500000)
    sweden = Country("Sweden", 10000000)
    iceland = Country("Iceland", 350000)

    countries = [finland, malta, sweden, iceland]

    bigger_countries = [country.name for country in countries if country.population > 5000000]
    for country in bigger_countries:
        print(country)

```

<sample-output>

Finland
Sweden

</sample-output>

Yuqoridagi list comprehension-da biz Country obyektlaridan faqat name atributini tanladik, shuning uchun ro'yxat mazmunini to'g'ridan-to'g'ri chop etish mumkin edi. Biz mamlakatlarning o'zlaridan iborat yangi ro'yxat yaratib, name atributiga `for` loop (sikl) ichida murojaat qilishimiz ham mumkin edi. Bu mamlakatlar ro'yxati dasturda keyinroq ham ishlatilsa yoki `for` siklida population atributi ham kerak bo'lsa foydali bo'ladi:

```python
if __name__ == "__main__":
    finland = Country("Finland", 6000000)
    malta = Country("Malta", 500000)
    sweden = Country("Sweden", 10000000)
    iceland = Country("Iceland", 350000)

    countries = [finland, malta, sweden, iceland]

    bigger_countries = [country for country in countries if country.population > 5000000]
    for country in bigger_countries:
        print(country.name, country.population)
```

Keyingi misolda bizda `RunningEvent` nomli sinf bor. U bitta yugurish musobaqasini modellashtiradi va masofa uzunligi hamda musobaqa nomi atributlariga ega. Biz list comprehension-lardan yugurish masofalari ro'yxati asosida `RunningEvent` obyektlarini yaratish uchun foydalanamiz.

`RunningEvent` sinfining konstruktorida (constructor) `name` parametri (parameter) standart qiymatga ega, shuning uchun nomni argument sifatida uzatishimiz shart emas.

```python
class RunningEvent:
    """ The class models a foot race event of a length of n metres  """
    def __init__(self, length: int, name: str = "no name"):
        self.length = length
        self.name = name

    def __repr__(self):
        return f"{self.length} m. ({self.name})"

if __name__ == "__main__":
    lengths = [100, 200, 1500, 3000, 42195]
    events = [RunningEvent(length) for length in lengths]

    # Print out all events
    print(events)

    # Pick one from the list and give it a name
    marathon = events[-1] # the last item in the list
    marathon.name = "Marathon"

    # Print out everything again, including the new name
    print(events)
```

<sample-output>

[100 m. (no name), 200 m. (no name), 1500 m. (no name), 3000 m. (no name), 42195 m. (no name)]
[100 m. (no name), 200 m. (no name), 1500 m. (no name), 3000 m. (no name), 42195 m. (Marathon)]

</sample-output>

Endi elementlar ketma-ketligini nima "comprehension uchun yaroqli" qilishini aniqlaymiz. Oldingi qismda biz o'z sinflarimizni iteratsiya qilinadigan qilishni o'rgandik. Aynan shu xususiyat list comprehension-larga ham imkon beradi. Agar sizning sinfingiz iteratsiya qilinadigan bo'lsa, u list comprehension ifodasi uchun asos bo'la oladi. Quyidagi sinf ta'riflari to'g'ridan-to'g'ri [10-qismdan](/part-10/3-oo-programming-techniques#iterators) ko'chirilgan:

```python
class Book:
    def __init__(self, name: str, author: str, page_count: int):
        self.name = name
        self.author = author
        self.page_count = page_count

class Bookshelf:
    def __init__(self):
        self._books = []

    def add_book(self, book: Book):
        self._books.append(book)

    # This is the iterator initialization method
    # The iteration variable(s) should be initialized here
    def __iter__(self):
        self.n = 0
        # the method returns a reference to the object itself as 
        # the iterator is implemented within the same class definition
        return self

    # This method returns the next item within the object
    # If all items have been traversed, the StopIteration event is raised
    def __next__(self):
        if self.n < len(self._books):
            # Select the current item from the list within the object
            book = self._books[self.n]
            # increase the counter (i.e. iteration variable) by one
            self.n += 1
            # return the current item
            return book
        else:
            # All books have been traversed
            raise StopIteration

# Test your classes
if __name__ == "__main__":
    b1 = Book("The Life of Python", "Montague Python", 123)
    b2 = Book("The Old Man and the C", "Ernest Hemingjavay", 204)
    b3 = Book("A Good Cup of Java", "Caffee Coder", 997)

    shelf = Bookshelf()
    shelf.add_book(b1)
    shelf.add_book(b2)
    shelf.add_book(b3)

    # Create a list containing the names of all books
    book_names = [book.name for book in shelf]
    print(book_names)

```

<programming-exercise name="Xaridlar ro'yxatidagi mahsulotlar" tmcname='part11-09_products_in_shopping_list'>

10-qismda siz [iteratsiya qilinadigan xaridlar ro'yxatini](/part-10/3-oo-programming-techniques#programming-exercise-iteratsiya-qilinadigan-xaridlar-royxati) yaratdingiz va biz hozirgina iteratsiya qilinadigan sinfdan yaratilgan obyektni list comprehension-lar bilan ishlatish mumkinligini o'rgandik. Mashq shablonida `ShoppingList` sinfining soddalashtirilgan versiyasi bor, u ushbu mashq talablarini bajarish uchun yetarli funksionallikka ega.

Iltimos, ShoppingList obyekti va butun sonni argument sifatida qabul qiladigan `products_in_shopping_list(shopping_list, amount: int)` nomli funksiya yozing. Funksiya mahsulot nomlari ro'yxatini qaytaradi. Ro'yxatga faqat `amount` parametrida ko'rsatilgan miqdordan kam bo'lmagan mahsulotlar kiritilishi kerak.

Funksiya list comprehension-lar yordamida amalga oshirilishi kerak. Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi. `ShoppingList` sinf ta'rifini o'zgartirish _mumkin emas_.

Funksiya quyidagicha ishlashi kerak:

```python
my_list = ShoppingList()
my_list.add("bananas", 10)
my_list.add("apples", 5)
my_list.add("alcohol free beer", 24)
my_list.add("pineapple", 1)

print("the shopping list contains at least 8 of the following items:")
for product in products_in_shopping_list(my_list, 8):
    print(product)
```

<sample-output>

the shopping list contains at least 8 of the following items:
bananas
alcohol free beer

</sample-output>

</programming-exercise>

<programming-exercise name="Arzonroq ko'chmas mulklarning narx farqi" tmcname='part11-10_cheaper_properties'>

Bu mashq 9-qismdagi [Mulklarni solishtirish](/part-9/1-objects-and-references#programming-exercise-mulklarni-solishtirish) mashqining ozgina o'zgartirilgan versiyasi.

Iltimos, mulklar ro'yxatini va bitta RealProperty obyektini argument sifatida qabul qiladigan `cheaper_properties(properties: list, reference: RealProperty)` nomli funksiya yozing. Funksiya asl ro'yxatdagi faqat andoza mulkdan (reference) arzonroq bo'lgan mulklarni, narx farqi bilan birga o'z ichiga olgan ro'yxatni qaytarishi kerak. Qaytariladigan ro'yxatdagi elementlar tuple (kortej) bo'lishi kerak, ularning birinchi elementi mulkning o'zi, ikkinchisi esa narx farqi.

Funksiya list comprehension-lar yordamida amalga oshirilishi kerak. Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

`RealProperty` sinfining kodi mashq shablonida mavjud va uni o'zgartirmaslik kerak.

Funksiyaning ishlashiga misol:

```python
a1 = RealProperty(1, 16, 5500, "Central studio")
a2 = RealProperty(2, 38, 4200, "Two bedrooms downtown")
a3 = RealProperty(3, 78, 2500, "Three bedrooms in the suburbs")
a4 = RealProperty(6, 215, 500, "Farm in the middle of nowhere")
a5 = RealProperty(4, 105, 1700, "Loft in a small town")
a6 = RealProperty(25, 1200, 2500, "Countryside mansion")

properties = [a1, a2, a3, a4, a5, a6]

print(f"cheaper options when compared to {a3.description}:")
for item in cheaper_properties(properties, a3):
    print(f"{item[0].description:35} price difference {item[1]} euros")
```

<sample-output>

cheaper options when compared to Three bedrooms in the suburbs:
Central studio                                    price difference 107000 euros
Two bedrooms downtown               price difference 35400 euros
Farm in the middle of nowhere       price difference 87500 euros
Loft in a small town                           price difference 16500 euros

</sample-output>

</programming-exercise>

## Comprehension-lar va lug'atlar

Comprehension-larda tabiatan "ro'yxatga xos" hech narsa yo'q. Natija ro'yxat bo'ladi, chunki comprehension ifodasi Python ro'yxatini bildiruvchi kvadrat qavslar ichiga olingan. Agar buning o'rniga figurali qavslardan foydalansangiz, comprehension-lar Python lug'atlari (dictionary) bilan ham xuddi shunday yaxshi ishlaydi. Shuni esdan chiqarmangki, lug'atlar kalit-qiymat juftliklarini talab qiladi. Lug'at yaratilganda, comprehension-lar bilan ham, ikkalasi ham ko'rsatilishi kerak.

Comprehension asosi istalgan iteratsiya qilinadigan ketma-ketlik bo'lishi mumkin: ro'yxat, satr, tuple, lug'at, o'zingizning istalgan iteratsiya qilinadigan sinfingiz va hokazo.

Quyidagi misolda biz satrni lug'at uchun asos sifatida ishlatamiz. Lug'at satrdagi barcha noyob belgilarni va ularning necha marta uchraganini o'z ichiga oladi:

```python
sentence = "hello there"

char_counts = {character : sentence.count(character) for character in sentence}
print(char_counts)
```

<sample-output>

{'h': 2, 'e': 3, 'l': 2, 'o': 1, ' ': 1, 't': 1, 'r': 1}

</sample-output>

Comprehension ifodasining tamoyili ro'yxatlardagi bilan aynan bir xil, ammo endi ifoda bitta qiymat o'rniga kalit va qiymatdan iborat. Umumiy sintaksis quyidagicha ko'rinadi:

`{<key expression> : <value expression> for <item> in <series>}`

Ushbu bo'limni yakunlash uchun faktoriallarga yana bir nazar tashlaymiz. Bu safar natijalarni lug'atda saqlaymiz. Sonning o'zi kalit, qiymat esa funksiyamiz hisoblagan faktorial natijasi:

```python
def factorial(n: int):
    """ The function calculates the factorial n! for integers above zero """
    k = 1
    while n >= 2:
        k *= n
        n -= 1
    return k

if __name__ == "__main__":
    numbers = [-2, 3, 2, 1, 4, -10, 5, 1, 6]
    factorials = {number : factorial(number) for number in numbers if number > 0}
    print(factorials)
```

<sample-output>

{3: 6, 2: 2, 1: 1, 4: 24, 5: 120, 6: 720}

</sample-output>

<programming-exercise name='Satrlar uzunliklari' tmcname='part11-11_lengths_of_strings'>

Iltimos, satrlar ro'yxatini argument sifatida qabul qiladigan `lengths(strings: list)` nomli funksiya yozing. Funksiya ro'yxatdagi satrlarni kalit, ularning uzunliklarini qiymat sifatida o'z ichiga olgan _lug'atni_ qaytarishi kerak.

Funksiya dictionary comprehension yordamida amalga oshirilishi kerak. Funksiyaning maksimal uzunligi ikki qator kod, `def` kalit so'zi bilan boshlanuvchi sarlavha qatori ham shunga kiradi.

Funksiya quyidagicha ishlashi kerak:

```python
word_list = ["once", "upon" , "a", "time", "in"]

word_lengths = lengths(word_list)
print(word_lengths)
```

<sample-output>

{'once': 4, 'upon': 4, 'a': 1, 'time': 4, 'in': 2}

</sample-output>


</programming-exercise>

<programming-exercise name="Eng ko'p uchraydigan so'zlar" tmcname='part11-12_most_common_words'>

Iltimos, fayl nomini va quyi chegara uchun butun qiymatni argument sifatida qabul qiladigan `most_common_words(filename: str, lower_limit: int)` nomli funksiya yozing. Funksiya `lower_limit` parametrida ko'rsatilgan martadan kam bo'lmagan holda uchraydigan so'zlarning uchrashlar sonini o'z ichiga olgan lug'atni qaytarishi kerak.

Masalan, funksiya quyidagi mazmunga ega _comprehensions.txt_ nomli faylni qayta ishlash uchun ishlatilgan deylik:

```txt
List comprehension is an elegant way to define and create lists based on existing lists.
List comprehension is generally more compact and faster than normal functions and loops for creating list.
However, we should avoid writing very long list comprehensions in one line to ensure that code is user-friendly.
Remember, every list comprehension can be rewritten in for loop, but every for loop can’t be rewritten in the form of list comprehension.
```

Funksiya `most_common_words("comprehensions.txt", 3)` argumentlari bilan chaqirilganda u quyidagini qaytarishi kerak

<sample-output>

{'comprehension': 4, 'is': 3, 'and': 3, 'for': 3, 'list': 4, 'in': 3}

</sample-output>

Eslatma: harflar registri natijalarga ta'sir qiladi va ushbu mashqda so'zning barcha shakllari alohida so'z hisoblanadi. Ya'ni `List`, `lists` va `list` so'zlari bu yerda alohida so'zlar, va faqat `list` qaytariladigan lug'atga kirish uchun yetarli marta uchraydi. Uchrashlarni sanashdan oldin barcha tinish belgilarini olib tashlash kerak.

Buni qanday amalga oshirishni o'zingiz hal qilasiz. Eng oson yo'li, ehtimol, list va dictionary comprehension-lardan foydalanish bo'ladi.

</programming-exercise>
