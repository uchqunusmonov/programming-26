---
path: '/part-6/4-scope-of-variables'
title: "Lokal va global o'zgaruvchilar"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Lokal variable (o'zgaruvchi) nimani anglatishini bilib olasiz
- Variable-ning scope (ko'rinish sohasi) uning qo'llanilishiga qanday ta'sir qilishini bilib olasiz
- Python-dagi `global` kalit so'zi nimani anglatishini bilib olasiz
- Lokal va global variable-lardan to'g'ri kontekstlarda foydalana olasiz

</text-box>

Variable-ning _scope_-i (ko'rinish sohasi) dasturning qaysi qismlarida variable-ga murojaat qilish mumkinligini bildiradi. _Lokal_ variable faqat dasturning belgilangan qismidagina mavjud bo'ladi, _global_ variable esa dasturning istalgan qismida ishlatilishi mumkin.

## Lokal variable-lar

Python function (funksiya) ichida aniqlangan variable-lar lokal variable-lar bo'lib, ular faqat function ichida mavjud bo'ladi. Bu function parameter-lariga ham, function ta'rifi ichida aniqlangan boshqa variable-larga ham tegishli. Function uchun lokal bo'lgan variable _function tashqarisida mavjud emas_.

Quyidagi misolda biz main function-da `x` variable-iga murojaat qilmoqchi bo'lamiz, lekin bu xatoga olib keladi:

```python
def testing():
    x = 5
    print(x)

testing()
print(x)
```

<sample-output>

5
NameError: name 'x' is not defined

</sample-output>

`x` variable-i faqat `testing` function-i bajarilayotgan vaqtdagina mavjud bo'ladi. Boshqa function-lar yoki main function bu variable-ga murojaat qila olmaydi.

## Global variable-lar

Main function ichida aniqlangan variable-lar global variable-lardir. Main function-ni avval Python dasturining boshqa hech bir function ichiga kirmaydigan kod qismlari sifatida aniqlagan edik. Global variable-da saqlangan qiymatga dasturdagi istalgan boshqa function-dan murojaat qilish mumkin, shuning uchun quyidagi kod hech qanday xatoga olib kelmaydi:

```python
def testing():
    print(x)

x = 3
testing()
```

<sample-output>

3

</sample-output>

Global variable-ni boshqa function ichidan to'g'ridan-to'g'ri o'zgartirib bo'lmaydi. Quyidagi function global variable-da saqlangan qiymatga _hech qanday ta'sir ko'rsatmaydi_:

```python
def testing():
    x = 5
    print(x)

x = 3
testing()
print(x)
```

<sample-output>

5
3

</sample-output>

Bu yerda `testing` function-i _yangi, lokal_ `x` variable-ini yaratadi va u function bajarilayotgan vaqtda global variable-ni "to'sib qo'yadi". Bu variable-ning qiymati 5, lekin u main function-da aniqlangan global `x`-dan boshqa variable.

Ammo quyidagi kod nima qiladi?

```python
def testing():
    print(x)
    x = 5

x = 3
testing()
print(x)
```

<sample-output>

UnboundLocalError: local variable 'x' referenced before assignment

</sample-output>


`testing` function-i `x` variable-iga qiymat beradi, shuning uchun Python `x`-ni xuddi shu nomdagi global variable emas, balki lokal variable deb hisoblaydi. Function variable-ga u aniqlanmasdan oldin murojaat qilmoqchi bo'ladi, shuning uchun xato yuz beradi.

Agar function ichida aynan global variable-ni o'zgartirmoqchi ekanligimizni ko'rsatmoqchi bo'lsak, Python-ning `global` kalit so'zi kerak bo'ladi:

```python
def testing():
    global x
    x = 3
    print(x)

x = 5
testing()
print(x)
```

<sample-output>

3
3

</sample-output>

Endi function ichidagi `x = 3` qiymat berish operatsiyasi main function-ga ham ta'sir qiladi. Dasturning barcha qismlari bitta global `x` variable-idan foydalanmoqda.

## Global variable-lardan qachon foydalanish kerak?

Global variable-lar function parameter-lari yoki return value (qaytariladigan qiymat)-larni chetlab o'tish usuli emas va ulardan bunday maqsadda foydalanmaslik kerak. Ya'ni, natijalarini to'g'ridan-to'g'ri global variable-da saqlaydigan function yozish _mumkin_:

```python
def calculate_sum(a, b):
    global result
    result = a + b

calculate_sum(2, 3)
print(result)
```

Hozirgacha o'rganib kelganimizdek, return value-ga ega function yozgan ma'qulroq:

```python
def calculate_sum(a, b):
    return a + b

result = calculate_sum(2, 3)
print(result)
```

Ikkinchi yondashuvning afzalligi shundaki, function _mustaqil_ butunlikka aylanadi. U aniq, belgilangan parameter-larga ega va natija qaytaradi. Uning yon ta'sirlari (side effects) yo'q, shuning uchun uni dasturning boshqa qismlaridan mustaqil ravishda test qilish va o'zgartirish mumkin.

Global variable-lar dasturdagi barcha function-lar uchun umumiy, "yuqori darajadagi" ma'lumot kerak bo'lgan holatlarda foydalidir. Quyida aynan shunday vaziyatga misol keltirilgan:

```python
def calculate_sum(a, b):
    global count
    count += 1
    return a + b

def calculate_difference(a, b):
    global count
    count += 1
    return a - b


count = 0
print(calculate_sum(2, 3))
print(calculate_sum(5, 5))
print(calculate_difference(5, 2))
print(calculate_sum(1, 0))
print("There were", count, "function calls")
```

<sample-output>

5
10
3
1
There were 4 function calls

</sample-output>

Bu holatda biz dastur bajarilishi davomida function-lardan qaysi biri necha marta chaqirilganini kuzatib borishni xohlaymiz. Global `count` variable-i bu yerda foydali, chunki biz uni function-larning o'zidan, ular bajarilayotgan vaqtda oshirib borishimiz va shunga qaramay yakuniy qiymatga main function-dan murojaat qilishimiz mumkin.

## Ma'lumotni bir function-dan boshqasiga uzatish, takror

<!--- see also section 4-6, some significant overlap-->
Agar dastur bir nechta function-dan iborat bo'lsa, ma'lumotni bir function-dan boshqasiga uzatish masalasi tez-tez paydo bo'ladi.

Bu mavzuga [avval](/part-4/6-strings-and-lists#passing-data-from-one-function-to-another) to'xtalganimizda, foydalanuvchidan bir nechta butun son so'raydigan, ularni chiqaradigan va sonlar ustida statistik tahlil o'tkazadigan dasturga ega edik. Dastur uchta alohida function-ga bo'lingan edi:

```python
def input_from_user(how_many: int):
    print(f"Please type in {how_many} numbers:")
    numbers = []

    for i in range(how_many):
        number = int(input(f"Number {i+1}: "))
        numbers.append(number)

    return numbers

def print_result(numbers: list):
    print("The numbers are: ")
    for number in numbers:
        print(number)

def analyze(numbers: list):
    mean = sum(numbers) / len(numbers)
    return f"There are altogether {len(numbers)} numbers, the mean is {mean}, the smallest is {min(numbers)} and the greatest is {max(numbers)}"

# the main function using these functions
inputs = input_from_user(5)
print_result(inputs)
analysis_result = analyze(inputs)
print(analysis_result)
```

Dastur bajarilishiga misol:

<sample-output>

Please type in 5 numbers:
Number 1: 10
Number 2: 34
Number 3: -32
Number 4: 99
Number 5: -53
The numbers are:
10
34
-32
99
-53
There are altogether 5 numbers, the mean is 11.6, the smallest is -53 and the greatest is 99

</sample-output>

Bu yerdagi asosiy tamoyil shundaki, main function dastur qayta ishlayotgan ma'lumotni "saqlaydi". Bu holda bu foydalanuvchi kiritgan sonlar bo'lib, ular `inputs` variable-ida saqlanadi.

Agar biror function-ga sonlar kerak bo'lsa, variable argument sifatida uzatiladi, yuqorida `print_result` va `analyze` function-lari chaqirilganda ko'rganimizdek. Agar function dasturning boshqa joyida muhim bo'lgan natija hosil qilsa, function uni `return` operatori bilan qaytaradi, yuqoridagi `input_from_user` va `analyse` function-larida ko'rganimizdek.

Dasturlashda doim bo'lgani kabi, bir xil funksionallikka erishishning ko'plab yo'llari bor. `global` kalit so'zidan foydalanib, function-larga main function-da aniqlangan `inputs` variable-iga to'g'ridan-to'g'ri murojaat qildirish ham mumkin edi. Biroq [bu aqlli qaror emasligining](https://softwareengineering.stackexchange.com/questions/148108/why-is-global-state-so-evil) yaxshi sabablari bor. Ko'plab turli function-lar variable-ga to'g'ridan-to'g'ri murojaat qila olsa va uni o'zgartirishi mumkin bo'lsa, dastur holatini ishonchli kuzatib borish qiyinlashadi va bu dasturni oldindan aytib bo'lmaydigan qilib qo'yishi mumkin. Bu ayniqsa ishtirok etayotgan function-lar soni ortganda yaqqol seziladi, katta dasturiy ta'minot loyihalarida esa bu odatiy holdir.

Xulosa qilib aytganda, ma'lumotni function-larga uzatish va ulardan qaytarish uchun argument va return value-lardan foydalanish eng yaxshi usuldir.

Yuqoridagi misoldagi yashirin main function-ni alohida, aniq `main` function-ga ajratish ham mumkin. Shunda `inputs` variable-i endi global variable bo'lmaydi, balki `main` function ichidagi lokal variable bo'ladi:

```python
# your main function goes here
def main():
    inputs = input_from_user(5)
    print_result(inputs)
    analysis_result = analyze(inputs)

    print(analysis_result)

# run the main function
main()
```

<!---
A quiz to review the contents of this section:

<quiz id="69694e01-4c47-5b9d-8a00-b0d96a477dc7"></quiz>
-->

Iltimos, ushbu haftaning materiallari bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="413a67e5-2eb9-5652-9ab0-58dfc4ebb021"></quiz>
