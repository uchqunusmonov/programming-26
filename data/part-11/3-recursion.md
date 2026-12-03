---
path: '/part-11/3-recursion'
title: "Rekursiya"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz recursion (rekursiya) nimani anglatishini bilib olasiz
- Siz oddiy rekursiv funksiya yoza olasiz

</text-box>

Avval ko'p marta ko'rganimizdek, funksiyalar (function) boshqa funksiyalarni chaqirishi mumkin. Masalan:

```python
def hello(name : str):
    print("Hello", name)

def hello_many_times(name : str, times : int):
    for i in range(times):
        hello(name)
```

Funksiya o'zini o'zi ham chaqirishi mumkin, lekin biz dasturchilar buni qilganda ehtiyot bo'lishimiz kerak. Funksiya chaqiruvlarining cheksiz siklga (endless loop) tushib qolish oson, xuddi `while` loop-larda tegishli to'xtash shartlarini qoldirib ketsak, cheksiz takrorlanishga tushib qolganimiz kabi. Shunday ekan, quyidagi ta'rifga ega `hello` funksiyasini chaqirishga urinish

```python
def hello(name : str):
    print("Hello", name)
    hello(name) # function calls itself
```

yangi turdagi xatoga (error) olib keladi:

<sample-output>

RecursionError: maximum recursion depth exceeded

</sample-output>

## Rekursiya nimani anglatadi?

Yuqoridagi xatoda tilga olingan _recursion_ biror narsani _o'zi orqali ta'riflashni_ bildiradi. Dasturlash kontekstida u odatda o'zini o'zi chaqiradigan funksiyani anglatadi. Bu hech qanday cheksiz sikllarni keltirib chiqarmasdan ishlashi uchun, funksiyaga uzatiladigan argumentlar (argument) har safar o'zgarishi kerak, shunda ichma-ich funksiya chaqiruvlari qaysidir nuqtada to'xtaydi. Bu yerdagi asosiy tamoyil `while` loop-lardagi bilan bir xil: har doim qandaydir to'xtash sharti (condition) bo'lishi kerak va bu shart bajarilish davomida qaysidir nuqtada ishga tushishi kerak.

Ro'yxatda (list) 10 tadan kam element bo'lguncha ro'yxatga nollar qo'shadigan oddiy funksiyani ko'rib chiqaylik. Biroq bu safar biz siklni ishlatmaymiz. Agar shart hali bajarilmagan bo'lsa, funksiya o'zini o'zi chaqiradi:

```python
def fill_list(numbers: list):
    """ If the length of the list is less than 10, add items to the list """
    if len(numbers) < 10:
        numbers.append(0)
        # call the function again
        fill_list(numbers)


if __name__ == "__main__":
    test_list = [1,2,3,4]
    fill_list(test_list)
    print(test_list)
```

<sample-output>

[1, 2, 3, 4, 0, 0, 0, 0, 0, 0]

</sample-output>

Xuddi shu funksionallikka oddiy `while` loop yordamida ham erishish mumkin edi:

```python
def fill_list(numbers: list):
    """ If the length of the list is less than 10, add items to the list """
    while len(numbers) < 10:
        numbers.append(0)

if __name__ == "__main__":
    test_list = [1,2,3,4]
    fill_list(test_list)
    print(test_list)
```

Yanada an'anaviy iterativ yondashuv qisqaroq dastur beradi va uni tushunish ham osonroq deyish mumkin. Rekursiv versiyada butun jarayon davomida aynan bir xil ro'yxat ustida ishlayotganimiz unchalik ravshan emas. Biroq shunday bo'ladi, aynan shu sababli rekursiv funksiya ham xuddi shunday yaxshi ishlaydi.

<text-box variant="hint" name="Iterativmi yoki rekursivmi?">

Kompyuter fanlari nazariyasi ko'pincha _iterativ_ va _rekursiv_ algoritmlarni (algorithm) bir-biridan farqlaydi, shuning uchun bu atamalar bilan boshidanoq tanishib olgan ma'qul. Iterativ yechimlar elementlarni ketma-ket qayta ishlashga asoslangan bo'lib, ko'pincha sikllardan foydalanadi. Hozirgacha biz deyarli faqat iterativ usullar bilan ishladik. Rekursiv usul esa funksiya parametr (parameter) qiymatlarini o'zgartirgan holda o'zini o'zi chaqiradigan usulni bildiradi.

Prinsip jihatdan har qanday muammoni iterativ yoki rekursiv usullar bilan hal qilish mumkin bo'lishi kerak. Biroq amalda, odatda, har bir muammoga ulardan biri aniq ravishda ko'proq mos keladi. Qaysi biri yaxshiroq ekanini aniqlash qobiliyati asosan amaliyot bilan keladi.

</text-box>

<programming-exercise name="Ro'yxatga sonlar qo'shish" tmcname='part11-13_add_numbers_to_list'>

Iltimos, `add_numbers_to_list(numbers: list)` nomli _rekursiv funksiya_ yozing. Funksiya sonlar ro'yxatini argument sifatida qabul qiladi va ro'yxat uzunligi beshga bo'linguncha ro'yxatga yangi sonlar qo'shadi. Ro'yxatga qo'shilgan har bir son ro'yxatdagi oxirgi sondan bittaga katta bo'lishi kerak.

Funksiya o'zini rekursiv tarzda chaqirishi shart. Iltimos, quyidagi misolga qarang.

```python
numbers = [1,3,4,5,10,11]
add_numbers_to_list(numbers)
print(numbers)
```

<sample-output>

[1, 3, 4, 5, 10, 11, 12, 13, 14, 15]

</sample-output>

</programming-exercise>

## Rekursiya va qaytariladigan qiymatlar

Rekursiv funksiyalar qaytariladigan qiymatga (return value) ham ega bo'lishi mumkin. Oxirgi bir necha bo'limda biz faktoriallar bilan ishladik, shuning uchun rekursiv faktorial funksiyasini yozaylik:

```python

def factorial(n: int):
    """ The function calculates the factorial n! for n >= 0 """
    if n < 2:
        # The factorial for 0 and 1 is 1
        return 1

    # Call the function again with an argument that is one smaller
    return n * factorial(n - 1)

if __name__ == "__main__":
    # Tesing our function
    for i in range(1, 7):
        print(f"The factorial of {i} is {factorial(i)}")

```

<sample-output>

The factorial of 1 is 1
The factorial of 2 is 2
The factorial of 3 is 6
The factorial of 4 is 24
The factorial of 5 is 120
The factorial of 6 is 720

</sample-output>

Agar rekursiv faktorial funksiyasining parametri 0 yoki 1 bo'lsa, funksiya 1 qaytaradi, chunki faktorial amali shunday ta'riflangan. Boshqa har qanday holatda funksiya `n * factorial(n - 1)` qiymatini qaytaradi, ya'ni `n` parametrining qiymati `factorial(n - 1)` funksiya chaqiruvining qaytariladigan qiymatiga ko'paytirilgan holda.

Bu yerda eng muhim jihat shuki, funksiya ta'rifi to'xtash shartini o'z ichiga oladi. Agar bu shart bajarilsa, rekursiya tugaydi. Bu holda shart `n < 2`. Biz bilamizki, unga oxir-oqibat erishiladi, chunki funksiyaga argument sifatida uzatilgan qiymat rekursiyaning har bir darajasida bittaga kamayadi.

[Vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#mode=edit) rekursiv dasturlarni tushunishda katta yordam bo'lishi mumkin.

Agar yordamchi o'zgaruvchilardan (variable) foydalansak, yuqoridagi misol biroz tushunarliroq bo'lishi mumkin:

```python
def factorial(n: int):
    if n < 2:
        return 1

    factorial_one_level_down = factorial(n - 1)
    factorial_now = n * factorial_one_level_down
    return factorial_now
    
factorial(5)
```

[Vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#code=def%20factorial%28n%3A%20int%29%3A%0A%20%20%20%20if%20n%20%3C%202%3A%0A%20%20%20%20%20%20%20%20return%201%0A%0A%20%20%20%20factorial_one_level_down%20%3D%20factorial%28n%20-%201%29%0A%20%20%20%20factorial_now%20%3D%20n%20*%20factorial_one_level_down%0A%20%20%20%20return%20factorial_now%0A%20%20%20%20%0Afactorial%285%29&cumulative=false&curInstr=5&heapPrimitives=nevernest&mode=display&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false) rekursiya jarayonini qanday ko'rsatayotganiga e'tibor bering.

Vizualizatsiya vositasi chaqiruvlar steki (call stack) bilan ishlashda kichik o'ziga xoslikka ega, chunki u pastga qarab "o'sayotganday" tuyuladi. Odatda chaqiruvlar steki aynan stek sifatida tasvirlanadi, ya'ni yangi chaqiruvlar tepaga qo'yiladi. Vizualizatsiya vositasida hozirda faol bo'lgan funksiya chaqiruvi pastdagi soyalangan blok bo'lib, uning o'zgaruvchilarining o'z nusxalari ko'rinib turadi. 

Rekursiv faktorial funksiyasi chaqirilganda, `n < 2` qo'ygan chegaraga yetguncha chaqiruvlar steki quriladi. Keyin stekdagi oxirgi funksiya chaqiruvi qiymat bilan qaytadi, bu `1`, chunki `n` endi 2 dan kichik. Bu qaytariladigan qiymat stekdagi oldingi funksiya chaqiruviga uzatiladi, u yerda shu chaqiruvning qaytariladigan qiymatini hisoblash uchun ishlatiladi va hokazo, stekdan orqaga qaytilguncha.

Har bir funksiya chaqiruvining qaytariladigan qiymati `factorial_now` yordamchi o'zgaruvchisida saqlanadi. Iltimos, har bir qadamda nima sodir bo'lishini tushunmaguningizcha vizualizatsiyani diqqat bilan ko'rib chiqing va har bir qadamda qaytarilgan qiymatga alohida e'tibor bering.

<img src="11_1_1.png">

Keling, yana bir keng tarqalgan rekursiv misolni ko'raylik: Fibonachchi soni. Fibonachchi ketma-ketligida har bir son o'zidan oldingi ikki sonning yig'indisiga teng. Birinchi ikki son bu yerda 1 va 1 deb belgilangan, ketma-ketlik keyin shunday boshlanadi: 1, 1, 2, 3, 5, 8, 13, 21, 34.

```python
def fibonacci(n: int):
    """ The function returns the nth number in the Fibonacci sequence (1, 1, 2, 3, 5, 8 etc.); n > 0"""

    if n <= 2:
        # the first two are ones
        return 1

    # All other numbers equal the sum of the two preceding numbers in the sequence
    return fibonacci(n - 1) + fibonacci(n - 2)

# Test that everything works
if __name__ == "__main__":
    for i in range(1, 11):
        print(f"The {i}. number in the Fibonacci sequence is {fibonacci(i)}")
```

<sample-output>

The 1. number in the Fibonacci sequence is 1
The 2. number in the Fibonacci sequence is 1
The 3. number in the Fibonacci sequence is 2
The 4. number in the Fibonacci sequence is 3
The 5. number in the Fibonacci sequence is 5
The 6. number in the Fibonacci sequence is 8
The 7. number in the Fibonacci sequence is 13
The 8. number in the Fibonacci sequence is 21
The 9. number in the Fibonacci sequence is 34
The 10. number in the Fibonacci sequence is 55

</sample-output>

Bu safar to'xtash sharti parametr 2 dan kichik yoki unga teng bo'lishi, chunki butun ketma-ketlik birinchi ikki sondan boshlab ta'riflanadi va biz birinchi ikki sonni 1 ga teng deb belgilaganmiz.

Xo'sh, bu funksiya amalda qanday ishlaydi?

Agar funksiya argument sifatida 1 yoki 2 bilan chaqirilsa, `n <= 2` sharti bo'yicha u 1 qaytaradi.

Agar argument 3 yoki undan katta bo'lsa, funksiya `fibonacci(n - 1) + fibonacci(n - 2)` qiymatini qaytaradi. Agar argument aynan 3 bo'lsa, bu qiymat `fibonacci(2) + fibonacci(1)` ga teng, va biz ularning ikkalasining natijasini oldingi qadamdan allaqachon bilamiz. `1 + 1` 2 ga teng, bu haqiqatan ham Fibonachchi ketma-ketligining uchinchi soni.

Agar argument 4 bo'lsa, qaytariladigan qiymat `fibonacci(3) + fibonacci(2)`, biz endi uning `2 + 1` ekanini bilamiz, bu 3 ga teng.

Agar argument 5 bo'lsa, qaytariladigan qiymat `fibonacci(4) + fibonacci(3)`, biz endi uning `3 + 2` ekanini bilamiz, bu 5 ga teng.

Va hokazo, va hokazo.

Biz har bir qadamda funksiya to'g'ri natijalar berayotganini tekshirishimiz mumkin, bu oddiy dasturlash vazifalarida ko'pincha yetarli. Algoritmlarning rasmiy tekshirilishi (verifiability) esa [Ma'lumotlar tuzilmalari va algoritmlar](https://studies.helsinki.fi/courses/cur/hy-opt-cur-2122-808d3413-3db0-4ab9-89d9-e816e94bf51d) kabi ilg'or kurslar mavzusidir.

<programming-exercise name="Rekursiv yig'indi" tmcname='part11-14_recursive_sum'>

Iltimos, `1 + 2 + ... + number` yig'indisini hisoblaydigan `recursive_sum(number: int)` nomli rekursiv funksiya yozing. Mashq shablonida quyidagi tayyor ko'rinish bor:

```python
def recursive_sum(number: int):
    # if the number is 1, there is nothing else to add
    if number <= 1:
        return number

    # fill in the rest of the function
```

Ba'zi misollar:

```python
result = recursive_sum(3)
print(result)

print(recursive_sum(5))
print(recursive_sum(10))
```

<sample-output>

6
15
55

</sample-output>

</programming-exercise>

<programming-exercise name="Barcha qavslarni muvozanatlash" tmcname='part11-15_balanced_brackets'>

Mashq shablonida `balanced_brackets` funksiyasi bor, u satrni (string) argument sifatida qabul qiladi. U satr ichidagi _dumaloq_ qavslar (parentheses) muvozanatli ekanini tekshiradi. Ya'ni, har bir ochuvchi `(` qavs uchun yopuvchi `)` qavs bo'lishi kerak va barcha qavs juftliklari tartib bilan mos kelishi kerak, ya'ni qavs juftliklari kesishmasligi kerak.

```python
def balanced_brackets(my_string: str):
    if len(my_string) == 0:
        return True
    if not (my_string[0] == '(' and my_string[-1] == ')'):
        return False

    # remove first and last character
    return balanced_brackets(my_string[1:-1])

ok = balanced_brackets("(((())))")
print(ok)

# there is one closing bracket too many, so this produces False
ok = balanced_brackets("()())")
print(ok)

# this one starts with a closing bracket, False again
ok = balanced_brackets(")()")
print(ok)

# this produces False because the function only handles entirely nested brackets
ok = balanced_brackets("()(())")
print(ok)
```

<sample-output>

True
False
False
False

</sample-output>

Iltimos, funksiyani kvadrat qavslar `[]` bilan ham ishlaydigan qilib kengaytiring. Funksiya qavs `()` yoki `[]` bo'lmagan barcha belgilarni ham e'tiborsiz qoldirishi kerak. Turli xil qavslar tartib bilan to'g'ri mos kelishi kerak.

Iltimos, quyidagi misollarga qarang::

```python
ok = balanced_brackets("([([])])")
print(ok)

ok = balanced_brackets("(python version [3.7]) please use this one!")
print(ok)

# this is no good, the closing bracket doesn't match
ok = balanced_brackets("(()]")
print(ok)

# different types of brackets are mismatched
ok = balanced_brackets("([bad egg)]")
print(ok)
```

Eslatma: funksiya faqat to'liq ichma-ich joylashgan qavslarni qayta ishlashi kerak. `(x + 1)(y + 1)` satri `False` natija berishi kerak, chunki qavslar bir-birining ichida joylashmagan.

<sample-output>

True
True
False
False


</sample-output>

</programming-exercise>

## Binary search (ikkilik qidiruv)

Binary search-da bizda saralangan elementlar ro'yxati bor va biz uning ichidan ma'lum bir elementni topishga harakat qilamiz. Elementlar tartibi, masalan, sonlar kichikdan kattagacha yoki satrlar alifbo bo'yicha birinchisidan oxirgisigacha bo'lishi mumkin. Saralash usuli muhim emas, faqat u ma'lum bo'lsa va biz qidirayotgan elementga tegishli bo'lsa bas.

Binary search g'oyasi har doim ro'yxatning aynan o'rtasidagi elementga qarashdan iborat. Shunda uchta mumkin bo'lgan holat bor. Agar o'rtadagi element
- biz qidirayotgan element bo'lsa: elementni topganimizni bildiruvchi natijani qaytarishimiz mumkin
- biz qidirayotgandan kichik bo'lsa: qidiruvni ro'yxatning kattaroq yarmida qayta bajarishimiz mumkin
- biz qidirayotgandan katta bo'lsa: qidiruvni ro'yxatning kichikroq yarmida qayta bajarishimiz mumkin.

Agar ro'yxat bo'sh bo'lsa, elementning topilmaganini aniqlab, buni bildiruvchi natijani qaytarishimiz mumkin.

Quyidagi rasmda binary search 24 sonini qidirayotganda qanday davom etishini ko'rishimiz mumkin:

<img src="11_3_1.png">

Mana binary search uchun rekursiv algoritm:

```python
def binary_search(target: list, item: int, left : int, right : int):
    """ The function returns True if the item is contained in the target list, False otherwise """
    # If the search area is empty, item was not found
    if left > right:
        return False

    # Calculate the centre of the search area, integer result
    centre = (left+right)//2

    # If the item is found at the centre, return
    if target[centre] == item:
        return True

    # If the item is greater, search the greater half
    if target[centre] < item:
        return binary_search(target, item, centre+1, right)
    # Else the item is smaller, search the smaller half
    else:
        return binary_search(target, item, left, centre-1)


if __name__ == "__main__":
    # Test your function
    target = [1, 2, 4, 5, 7, 8, 11, 13, 14, 18]
    print(binary_search(target, 2, 0, len(target)-1))
    print(binary_search(target, 13, 0, len(target)-1))
    print(binary_search(target, 6, 0, len(target)-1))
    print(binary_search(target, 15, 0, len(target)-1))
```

<sample-output>

True
True
False
False

</sample-output>

`binary_search` funksiyasi to'rtta argument qabul qiladi: qidiruv ro'yxati, qidirilayotgan element hamda qidiruv sohasining chap va o'ng chegaralari. Funksiya birinchi marta chaqirilganda qidiruv sohasi butun ro'yxatni qamrab oladi. Chap chegara `0` indeksda (index), o'ng chegara esa `len(target)-1` indeksda. Funksiya markaziy indeksni hisoblaydi va ro'yxatdagi shu pozitsiyani tekshiradi. Yo element topiladi, yoki qidiruv ro'yxatning kichikroq yoki kattaroq yarmida davom etadi.

Buni oddiy linear search (chiziqli qidiruv) bilan solishtiraylik. Chiziqli qidiruvda qidiruv sohasi boshidan boshlab, element topilguncha yoki qidiruv sohasi tugaguncha bosib o'tiladi. Butun qidiruv sohasini qamrab olish uchun kerak bo'ladigan qadamlar soni qidiruv sohasi hajmi bilan bir xil sur'atda _chiziqli_ o'sadi. Har bir qidiruv qadami qidiruv sohasi boshidan faqat bitta nomzodni qamrab oladi. Faraz qilaylik, qidirilayotgan element topilmaydi. Agar qidiruv sohasi million elementdan iborat bo'lsa, element qidiruv sohasida yo'qligiga ishonch hosil qilish uchun million qidiruv qadamini bajarishimizga to'g'ri keladi. 

Binary search-da esa kerak bo'ladigan qadamlar soni _logarifmik_ o'sadi. Yana faraz qilaylik, qidirilayotgan element topilmaydi. Qidiruv sohasi har bir qadamda ikkiga bo'linadi, chunki biz elementning markazdagi joriy nomzoddan kichik yoki katta ekanini bilamiz. 2 ning 20-darajasi (2^20) allaqachon 1 milliondan ancha ko'p, shuning uchun binary search yordamida butun qidiruv sohasini qamrab olish uchun ko'pi bilan 20 qadam kerak bo'ladi. Demak, biz saralangan qidiruv sohalari bilan ishlaganimizda, kompyuterlar va avtomatik qayta ishlanishi mo'ljallangan materiallar bilan ishlashda ko'pincha shunday bo'lgani kabi, binary search chiziqli qidiruvdan ancha samaraliroq. 
