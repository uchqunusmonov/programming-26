---
path: '/part-4/3-lists'
title: 'Ro''yxatlar'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz Python-da list (ro'yxat)lar nima ekanini bilib olasiz
- Siz ro'yxat ichidagi ko'rsatilgan elementga murojaat qila olasiz
- Siz ro'yxatga elementlarni qanday qo'shishni va ularni qanday olib tashlashni bilib olasiz
- Siz ro'yxatlar uchun o'rnatilgan function (funksiya) va method (metod)-lar bilan tanishasiz

</text-box>

Hozirgacha dasturlarimizda ma'lumotlarni variable (o'zgaruvchi)-lar yordamida saqladik, ma'lumotning har bir bo'lagi odatda o'zining nomli o'zgaruvchisiga ega edi. Bu, albatta, ba'zi cheklovlarga ega, chunki ishlov berish kerak bo'lgan ma'lumot ko'p bo'lganda, har bir narsa uchun alohida o'zgaruvchi aniqlash noqulay bo'lib qoladi.

Python _list (ro'yxat)_i — bitta o'zgaruvchi nomi orqali murojaat qilinadigan qiymatlar to'plamidir. Ro'yxat mazmuni kvadrat qavslar ichida yoziladi. Ro'yxatda mavjud qiymatlar _items (elementlar)_ yoki ba'zan _elements_ deb ataladi.

Quyidagi buyruq yangi, bo'sh ro'yxat yaratadi

```python
my_list = []
```

bu buyruq esa beshta elementi bor ro'yxat yaratadi:

```python
my_list = [7, 2, 2, 5, 2]
```

## Ro'yxat elementlariga murojaat qilish

Ro'yxat elementlari satr (string)dagi belgilar bilan aynan bir xil tarzda indekslanadi. Indekslash noldan boshlanadi va oxirgi index (indeks) ro'yxat uzunligidan 1 ayirilganiga teng:

<img src="4_3_1.png" alt="Ro'yxatlar 0 dan boshlab indekslanadi">

Ro'yxatning alohida elementiga satrdagi alohida belgiga murojaat qilgandek, kvadrat qavslar yordamida murojaat qilish mumkin:

```python
my_list = [7, 2, 2, 5, 2]

print(my_list[0])
print(my_list[1])
print(my_list[3])

print("The sum of the first two items:", my_list[0] + my_list[1])
```

<sample-output>

7
2
5
The sum of the first two items: 9

</sample-output>

Ro'yxatning butun mazmunini ham chiqarish mumkin:

```python
my_list = [7, 2, 2, 5, 2]
print(my_list)
```

<sample-output>

[7, 2, 2, 5, 2]

</sample-output>

Satrlardan farqli o'laroq, ro'yxatlar mutable (o'zgaruvchan), ya'ni ularning mazmuni o'zgarishi mumkin. Ro'yxat ichidagi elementga yangi qiymat tayinlash mumkin, xuddi o'zgaruvchiga yangi qiymat tayinlagandek:

```python
my_list = [7, 2, 2, 5, 2]
print(my_list)
my_list[1] = 3
print(my_list)
```

<sample-output>

[7, 2, 2, 5, 2]
[7, 3, 2, 5, 2]

</sample-output>

`len` funksiyasi ro'yxatdagi elementlar sonini beradi:

```python
my_list = [7, 2, 2, 5, 2]
print(len(my_list))
```

<sample-output>

5

</sample-output>


<programming-exercise name="Element qiymatini o'zgartirish" tmcname='part04-12_change_value_of_item'>

Iltimos, `[1, 2, 3, 4, 5]` qiymatlari bilan ro'yxatni boshlang'ich holatga keltiradigan program (dastur) yozing. So'ng dastur foydalanuvchidan indeks va yangi qiymatni so'rashi, berilgan indeksdagi qiymatni almashtirishi va ro'yxatni qayta chiqarishi kerak. Bu foydalanuvchi indeks uchun -1 kiritmaguncha takrorlanishi kerak. Barcha berilgan indeks qiymatlari ro'yxatingiz ichida bo'ladi deb hisoblashingiz mumkin.

Dasturning bajarilishiga misol:

<sample-output>

Index: **0**
New value: **10**
[10, 2, 3, 4, 5]
Index: **2**
New value: **250**
[10, 2, 250, 4, 5]
Index: **4**
New value: **-45**
[10, 2, 250, 4, -45]
Index: **-1**

</sample-output>

**Eslatma:** bu mashqda hech qanday funksiya yozish talab qilinmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` blokiga joylashtirmasligingiz __kerak__.

</programming-exercise>

## Ro'yxatga elementlar qo'shish

`append` metod-i ro'yxat oxiriga elementlar qo'shadi. U quyidagicha ishlaydi:

```python
numbers = []
numbers.append(5)
numbers.append(10)
numbers.append(3)
print(numbers)
```

<sample-output>

[5, 10, 3]

</sample-output>

Quyidagi misol ikkita alohida ro'yxatdan foydalanadi:

```python
numbers = []
shoe_sizes = []

numbers.append(5)
numbers.append(10)
numbers.append(3)

shoe_sizes.append(37)
shoe_sizes.append(44)
shoe_sizes.append(40)
shoe_sizes.append(28)

print("Numbers:")
print(numbers)

print("Shoe sizes:")
print(shoe_sizes)
```

Element metod chaqirilgan ro'yxatga qo'shiladi:

<sample-output>

Numbers:
[5, 10, 3]
Shoe sizes:
[37, 44, 40, 28]

</sample-output>

<programming-exercise name="Ro'yxatga elementlar qo'shish" tmcname='part04-13_add_items_to_list'>

Iltimos, avval foydalanuvchidan qo'shiladigan elementlar sonini so'raydigan dastur yozing. So'ng dastur berilgan sondagi qiymatlarni birma-bir so'rashi va ularni kiritilgan tartibda ro'yxatga qo'shishi kerak. Nihoyat, ro'yxat chiqariladi.

Kutilayotgan natijaga misol:

<sample-output>

How many items: **3**
Item 1: **10**
Item 2: **250**
Item 3: **34**
[10, 250, 34]

</sample-output>

**Eslatma:** bu mashqda hech qanday funksiya yozish talab qilinmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` blokiga joylashtirmasligingiz __kerak__.

</programming-exercise>

## Ma'lum bir joyga qo'shish

Agar ro'yxatda elementni qo'shish kerak bo'lgan joyni ko'rsatmoqchi bo'lsangiz, `insert` metod-idan foydalanishingiz mumkin. Metod elementni ko'rsatilgan indeksga qo'shadi. Ro'yxatda allaqachon mavjud bo'lgan, indeksi ko'rsatilgan indeksga teng yoki undan katta bo'lgan barcha elementlar bir indeksga "o'ngga" siljiydi:

<img src="4_3_2.png" alt = "Ro'yxatga element kiritish">

Demak, masalan, bu dastur

```python
numbers = [1, 2, 3, 4, 5, 6]
numbers.insert(0, 10)
print(numbers)
numbers.insert(2, 20)
print(numbers)
```

quyidagini chiqaradi:

<sample-output>

[10, 1, 2, 3, 4, 5, 6]
[10, 1, 20, 2, 3, 4, 5, 6]

</sample-output>

## Ro'yxatdan elementlarni olib tashlash {#removing-items-from-a-list}

Ro'yxatdan elementni olib tashlashning ikki xil yondashuvi bor:

* Agar elementning _indeksi_ ma'lum bo'lsa, `pop` metod-idan foydalanishingiz mumkin.
* Agar elementning _mazmuni_ ma'lum bo'lsa, `remove` metod-idan foydalanishingiz mumkin.

Demak, `pop` metod-i olib tashlamoqchi bo'lgan elementingiz indeksini argument (argument) sifatida oladi. Quyidagi dastur ro'yxatdan 2 va 3 indeksdagi elementlarni olib tashlaydi. E'tibor bering, bittasi olib tashlanganda qolgan elementlarning indekslari qanday o'zgaradi.

```python
my_list = [1, 2, 3, 4, 5, 6]

my_list.pop(2)
print(my_list)
my_list.pop(3)
print(my_list)
```

<sample-output>

[1, 2, 4, 5, 6]
[1, 2, 4, 6]

</sample-output>

`pop` metod-i olib tashlangan elementni ham _qaytarishini_ esda tutish foydali:

```python
my_list = [4, 2, 7, 2, 5]

number = my_list.pop(2)
print(number)
print(my_list)
```

<sample-output>

7
[4, 2, 2, 5]

</sample-output>

`remove` metod-i esa, aksincha, olib tashlanadigan element qiymatini argument sifatida oladi. Masalan, bu dastur

```python
my_list = [1, 2, 3, 4, 5, 6]

my_list.remove(2)
print(my_list)
my_list.remove(5)
print(my_list)
```

quyidagini chiqaradi:

<sample-output>

[1, 3, 4, 5, 6]
[1, 3, 4, 6]

</sample-output>

Metod ro'yxatdagi qiymatning _birinchi_ uchragan joyini olib tashlaydi, xuddi `find` satr funksiyasi qism satrning birinchi uchragan joyini qaytargani kabi:

```python
my_list = [1, 2, 1, 2]

my_list.remove(1)
print(my_list)
my_list.remove(1)
print(my_list)
```

<sample-output>

[2, 1, 2]
[2, 2]

</sample-output>

<programming-exercise name="Qo'shish va olib tashlash" tmcname='part04-14_addition_and_removal'>

Iltimos, foydalanuvchidan qo'shish va olib tashlash o'rtasida tanlov qilishni so'raydigan dastur yozing. Tanlovga qarab, dastur ro'yxat oxiriga _element qo'shadi_ yoki oxiridan _element olib tashlaydi_. Qo'shiladigan element doim ro'yxatdagi oxirgi elementdan bittaga katta bo'lishi kerak. Qo'shiladigan birinchi element 1 bo'lishi kerak.

Ro'yxat boshida va har bir amaldan so'ng chiqariladi. Quyidagi bajarilish misoliga qarang:

<sample-output>

The list is now []
a(d)d, (r)emove or e(x)it: **d**
The list is now [1]
a(d)d, (r)emove or e(x)it: **d**
The list is now [1, 2]
a(d)d, (r)emove or e(x)it: **d**
The list is now [1, 2, 3]
a(d)d, (r)emove or e(x)it: **r**
The list is now [1, 2]
a(d)d, (r)emove or e(x)it: **d**
The list is now [1, 2, 3]
a(d)d, (r)emove or e(x)it: **x**
Bye!

</sample-output>

Agar ro'yxat bo'sh bo'lsa, elementlarni olib tashlashga urinish bo'lmaydi deb hisoblashingiz mumkin.

**Eslatma:** bu mashqda hech qanday funksiya yozish talab qilinmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` blokiga joylashtirmasligingiz __kerak__.

</programming-exercise>

Agar ko'rsatilgan element ro'yxatda bo'lmasa, `remove` funksiyasi xatoga (error) sabab bo'ladi. Satrlardagi kabi, elementning mavjudligini `in` operator (operator)i bilan tekshirishimiz mumkin:

```python
my_list = [1, 3, 4]

if 1 in my_list:
    print("The list contains item 1")

if 2 in my_list:
    print("The list contains item 2")
```

<sample-output>

The list contains item 1

</sample-output>

<programming-exercise name="Bir xil so'z ikki marta" tmcname='part04-15_same_word_twice'>

Iltimos, foydalanuvchidan so'zlarni so'raydigan dastur yozing. Agar foydalanuvchi so'zni ikkinchi marta kiritsa, dastur kiritilgan turli so'zlar sonini chiqarishi va tugatishi kerak.

<sample-output>

Word: **once**
Word: **upon**
Word: **a**
Word: **time**
Word: **upon**
You typed in 4 different words

</sample-output>

**Eslatma:** bu mashqda hech qanday funksiya yozish talab qilinmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` blokiga joylashtirmasligingiz __kerak__.

</programming-exercise>

## Ro'yxatlarni saralash

Ro'yxat elementlarini `sort` metod-i bilan eng kichigidan eng kattasigacha _saralash_ mumkin.

```python
my_list = [2,5,1,2,4]
my_list.sort()
print(my_list)
```

<sample-output>

[1, 2, 2, 4, 5]

</sample-output>

E'tibor bering, metod ro'yxatning o'zini o'zgartiradi. Ba'zan asl ro'yxatni o'zgartirishni xohlamaymiz, shuning uchun o'rniga `sorted` funksiyasidan foydalanamiz. U saralangan ro'yxatni _qaytaradi_:

```python
my_list = [2,5,1,2,4]
print(sorted(my_list)))
```

<sample-output>

[1, 2, 2, 4, 5]

</sample-output>

Ikkalasi o'rtasidagi farqni eslab qoling: `sort` asl ro'yxat tartibini joyida o'zgartiradi, `sorted` esa ro'yxatning yangi, tartiblangan nusxasini yaratadi. `sorted` yordamida ro'yxatning asl tartibini saqlab qolishimiz mumkin:

```python
original = [2, 5, 1, 2, 4]
in_order = sorted(original)
print(original)
print(in_order)
```

<sample-output>

[2, 5, 1, 2, 4]
[1, 2, 2, 4, 5]

</sample-output>

<programming-exercise name="Ro'yxat ikki marta" tmcname='part04-16_list_twice'>

Iltimos, foydalanuvchidan qiymatlarni kiritishni so'rab, ularni ro'yxatga qo'shadigan dastur yozing. Har bir qo'shishdan so'ng ro'yxat ikki xil usulda chiqariladi:
- elementlar qo'shilgan tartibda
- eng kichigidan eng kattasigacha tartiblangan holda

Foydalanuvchi 0 kiritganda dastur tugaydi.

Kutilayotgan natijaga misol:

<sample-output>

New item: **3**
The list now: [3]
The list in order: [3]
New item: **1**
The list now: [3, 1]
The list in order: [1, 3]
New item: **9**
The list now: [3, 1, 9]
The list in order: [1, 3, 9]
New item: **5**
The list now: [3, 1, 9, 5]
The list in order: [1, 3, 5, 9]
New item: **0**
Bye!

</sample-output>

**Eslatma:** bu mashqda hech qanday funksiya yozish talab qilinmaydi, shuning uchun hech qanday kodni `if __name__ == "__main__"` blokiga joylashtirmasligingiz __kerak__.

</programming-exercise>

## Maksimum, minimum va yig'indi

Maksimum va minimum so'zlarining qisqartmasi bo'lgan `max` va `min` funksiyalari mos ravishda ro'yxatdagi eng katta va eng kichik elementni qaytaradi. `sum` funksiyasi ro'yxatdagi barcha elementlar yig'indisini qaytaradi.

```python
my_list = [5, 2, 3, 1, 4]

greatest = max(my_list)
smallest = min(my_list)
list_sum = sum(my_list)

print("Smallest:", smallest)
print("Greatest:", greatest)
print("Sum:", list_sum)
```

<sample-output>

Smallest: 1
Greatest: 5
Sum: 15

</sample-output>

## Metodlar va funksiyalar

Python-da ro'yxatlarga ishlov berishning ikki xil usuli bor, bu chalkash bo'lishi mumkin. Ko'p hollarda siz `append` va `sort` kabi ro'yxat _metodlari_dan foydalanasiz. Ular ro'yxat o'zgaruvchisida nuqta `.` operator-i bilan ishlatiladi:

```python
my_list = []

# method calls
my_list.append(3)
my_list.append(1)
my_list.append(7)
my_list.append(2)

# another method call
my_list.sort()
```

Ba'zi _funksiyalar_ argument sifatida ro'yxatni mamnuniyat bilan qabul qiladi. Yuqorida biz `max`, `min`, `len` va `sorted` funksiyalarini aynan shunday ishlashini ko'rdik:

```python
my_list = [3, 2, 7, 1]

# function calls take the list as an argument
greatest = max(my_list)
smallest = min(my_list)
length = len(my_list)

print("Smallest:", smallest)
print("Greatest:", greatest)
print("Length of the list:", length)

# another function call 
# the list itself is an argument, the function returns a sorted copy
in_order = sorted(my_list)
print(in_order)
```

<sample-output>

Smallest: 1
Greatest: 7
Length of the list: 4
[1, 2, 3, 7]

</sample-output>

## Argument yoki qaytariladigan qiymat sifatida ro'yxat {#a-list-as-an-argument-or-a-return-value}

Yuqoridagi o'rnatilgan funksiyalar kabi, bizning o'z funksiyalarimiz ham argument sifatida ro'yxatni qabul qilishi va return value (qaytariladigan qiymat) sifatida ro'yxat hosil qilishi mumkin. Quyidagi funksiya tartiblangan ro'yxatning markaziy qiymatini, ya'ni _median_ qiymatni hisoblaydi:

```python
def median(my_list: list):
    ordered = sorted(my_list)
    list_centre = len(ordered) // 2
    return ordered[list_centre]
```

Funksiya argument sifatida berilgan ro'yxatning tartiblangan versiyasini yaratadi va aynan o'rtadagi elementni qaytaradi. Bu yerda ishlatilgan `//` butun songa bo'lish operator-iga e'tibor bering. Ro'yxat indeksi doim butun son bo'lishi kerak.

Funksiya quyidagicha ishlaydi:

```python
shoe_sizes = [45, 44, 36, 39, 40]
print("The median of the shoe sizes is", median(shoe_sizes))

ages = [1, 56, 34, 22, 5, 77, 5]
print("The median of the ages is", median(ages))
```

<sample-output>

The median of the shoe sizes is 40
The median of the ages is 22

</sample-output>

Funksiya ro'yxat ham qaytarishi mumkin. Quyidagi funksiya foydalanuvchidan butun sonlar kiritishni so'raydi va kiritilganlarni ro'yxat sifatida qaytaradi:

```python
def input_numbers():
    numbers = []
    while True:
        user_input = input("Please type in an integer, leave empty to exit: ")
        if len(user_input) == 0:
            break
        numbers.append(int(user_input))
    return numbers
```

Funksiya ro'yxat bo'lgan yordamchi `numbers` o'zgaruvchisidan foydalanadi. Foydalanuvchi kiritgan barcha sonlar ro'yxatga qo'shiladi. Sikl (loop)dan chiqilganda, funksiya `return numbers` operatori bilan ro'yxatni qaytaradi.

Funksiyani quyidagicha chaqirish

```python 
numbers = input_numbers()

print("The greatest number is", max(numbers))
print("The median of the numbers is", median(numbers))
```

masalan, buni chiqarishi mumkin:

<sample-output>

Please type in an integer, leave empty to exit: **5**
Please type in an integer, leave empty to exit: **-22**
Please type in an integer, leave empty to exit: **4**
Please type in an integer, leave empty to exit: **35**
Please type in an integer, leave empty to exit: **1**
Please type in an integer, leave empty to exit:
The greatest number is 35
The median of the numbers is 4

</sample-output>

Bu kichik misol funksiyalarning eng muhim qo'llanilishlaridan birini ko'rsatadi: ular kodingizni kichikroq, oson tushuniladigan va mantiqiy butunliklarga bo'lishga yordam beradi.

Albatta, xuddi shu funksionallikka o'z funksiyalarimizni yozmasdan ham erishish mumkin:

```python
numbers = []
while True:
    user_input = input("Please type in an integer, leave empty to exit: ")
    if len(user_input) == 0:
        break
    numbers.append(int(user_input))

ordered = sorted(numbers)
list_centre = len(ordered) // 2
median = ordered[list_centre]

print("The greatest number is", max(numbers))
print("The median of the numbers is", median)
```

Bu versiyada dasturlash mantig'ini kuzatish qiyinroq, chunki qaysi buyruqlar qaysi funksionallikning qismi ekani endi aniq emas. Kod xuddi shu maqsadlarni bajaradi: kiritishni o'qish, median qiymatni hisoblash va hokazo, lekin tuzilma kamroq aniq.

Kodingizni alohida funksiyalarga tashkil qilish dasturingizning o'qilishini yaxshilaydi, shuningdek mantiqiy butunliklar bilan ishlashni osonlashtiradi. Bu o'z navbatida dastur mo'ljallanganidek ishlayotganini tekshirishga yordam beradi, chunki har bir funksiyani alohida test qilish mumkin.

Funksiyalarning yana bir muhim qo'llanilishi — kodni _qayta ishlatiladigan_ qilishdir. Agar dasturingizda qandaydir funksionallikka bir necha marta erishish kerak bo'lsa, o'z funksiyangizni yaratib, unga mos nom berish yaxshi fikrdir:

```python
print("Shoe sizes:")
shoe_sizes = input_numbers()

print("Weights:")
weights = input_numbers()

print("Heights:")
heights = input_numbers()
```

<programming-exercise name="Ro'yxat uzunligi" tmcname='part04-17_length_of_list'>

Iltimos, argument sifatida ro'yxatni oladigan va ro'yxat uzunligini qaytaradigan `length` nomli funksiya yozing.

```python
my_list = [1, 2, 3, 4, 5]
result = length(my_list)
print("The length is", result)

# the list given as an argument doesn't need to be stored in any variable
result = length([1, 1, 1, 1])
print("The length is", result)
```

<sample-output>

The length is 5
The length is 4

</sample-output>

</programming-exercise>

<programming-exercise name="O'rtacha arifmetik" tmcname='part04-18_mean'>

Iltimos, argument sifatida butun sonlar ro'yxatini oladigan `mean` nomli funksiya yozing. Funksiya ro'yxatdagi qiymatlarning o'rtacha arifmetigini qaytaradi.

```python
my_list = [1, 2, 3, 4, 5]
result = mean(my_list))
print("mean value is", result)
```

<sample-output>

mean value is 3.0

</sample-output>

</programming-exercise>

<programming-exercise name="Ro'yxat diapazoni" tmcname='part04-19_range_of_list'>

Iltimos, argument sifatida butun sonlar ro'yxatini oladigan `range_of_list` nomli funksiya yozing. Funksiya ro'yxatdagi eng kichik va eng katta qiymat o'rtasidagi farqni qaytaradi.


```python
my_list = [1, 2, 3, 4, 5]
result = range_of_list(my_list))
print("The range of the list is", result)
```

<sample-output>

The range of the list is 4

</sample-output>

</programming-exercise>


Python-da ro'yxatlardan foydalanishning yana ko'p usullari bor. Agar ko'proq bilmoqchi bo'lsangiz, Python [hujjatlari](https://docs.python.org/3/tutorial/datastructures.html) boshlash uchun yaxshi joy.

<!---
A quiz to review the contents of this section:

<quiz id="4849cd69-1938-5f4f-8805-8445f0f5c015"></quiz>
-->
