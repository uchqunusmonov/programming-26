---
path: "/error_messages"
title: "Ko'p uchraydigan xato xabarlari"
hidden: false
information_page: true
sidebar_priority: 2000
separator_after: "Dasturlashga kirish"
---

Bu sahifada ushbu kursdagi programming exercise-larni (dasturlash mashqlarini) bajarishda duch kelishingiz mumkin bo'lgan eng ko'p uchraydigan error (xato) xabarlari haqida ma'lumot berilgan.

### Chiqarilgan natijam ko'rsatmadagi misol bilan bir xil ko'rinadi, lekin yechimim baribir testdan o'tmayapti

Program-ingiz (dasturingiz) ortiqcha bo'sh joy belgilarini, masalan, probel belgilarini chiqarmasligiga ishonch hosil qiling. E'tibor bering, `print` function-ining (funksiyasining) odatiy xatti-harakati vergul bilan ajratilgan string-lar (satrlar) orasiga probel qo'shishdir.

```python
    print("Hello","World!")    # This prints out: Hello World!
```

### SyntaxError: bad input on line [line number]

Bu error xabari odatda kodingizda Python interpretatori aniqroq tasniflay olmaydigan yozuv xatosi bo'lganda paydo bo'ladi. Masalan, `if` statement-ining (operatorining) oxirida ikki nuqta belgisi tushib qolgan bo'lishi yoki `while` kabi kalit so'z noto'g'ri yozilgan bo'lishi mumkin. Bu muammoni tuzatishning yagona yo'li error xabarida ko'rsatilgan qatorni tekshirishdir.

```python
    number1 = 1
    number1 = 2
    if number1 < number2    # ':' missing
        print('number2 is greater')
```

Agar error xabarida ko'rsatilgan qator to'g'ri ko'rinsa, xato ko'pincha ko'rsatilgan qatordan bir qator yuqorida yoki pastda bo'lishi mumkin, shuning uchun uning atrofini ham tekshiring.

**Eslatma: ushbu kursning dastlabki qismlaridagi dasturlash exercise-lari Python kodini brauzerda ishga tushirish uchun Skulpt deb ataladigan freymvorkdan foydalanadi.** Skulpt oddiy Python interpretatoriga nisbatan ancha cheklangan, shuning uchun u chiqaradigan error xabarlari ko'pincha kamroq ma'lumot beradi. Masalan, `bad input on line` error xabari ko'plab turli dasturlash xatolariga ishora qilishi mumkin va faqat shu xabar asosida xatoning haqiqiy sababini topish qiyin.

### SyntaxError: unindent does not match any outer indentation level on line [line number]

Kodingiz error xabarida ko'rsatilgan qatorda noto'g'ri chekinish (indentation) bilan yozilgan. Masalan, `if` blokidagi barcha qatorlar bir xil chekinishga ega bo'lishi kerak. Bu xatoni tuzatish uchun kod blokidagi barcha qatorlarni aynan bir xil miqdordagi bo'sh joy bilan cheking.
Quyidagi kod bu xatoga sabab bo'ladi:

```python
    if True:
        print('Indented correctly')
       print('Indented incorrectly!')
```

### NameError: name [variable name] is not defined on line [line number]

Siz program-ingizning aynan shu nuqtasida mavjud bo'lmagan variable (o'zgaruvchi) yoki object-ga (obyektga) murojaat qilmoqchisiz. Ehtimol, variable-ga hali qiymat berilmagan yoki variable nomida yozuv xatosi bor. Shuningdek, siz variable-ni function ichida e'lon qilgan bo'lishingiz va o'sha variable-ga function tashqarisida murojaat qilmoqchi bo'lishingiz ham mumkin.

```python
    person = input('Please type in your name: ')
    input('Please type in your age: ')

    print("Hi", pearson)                # error: person was typed pearson
    print("You are", age, "years old")  # error: the variable age has not been defined
```

### TypeError: unsupported operand type(s) for Add: 'int' and 'str' on line [line number]

Siz integer (butun son) va string-ni, avval string-ni butun son qiymatiga o'girmasdan, qo'shmoqchi bo'lishingiz mumkin. String-larni `int()` function-i yordamida integer-larga o'girish mumkin. Agar string-lar ustida bo'lish yoki ayirish kabi boshqa arifmetik amallarni bajarmoqchi bo'lsangiz ham, shunga o'xshash error xabari paydo bo'lishi mumkin.

Shuningdek, siz string va integer-ni birlashtirib yangi string yaratmoqchi bo'lishingiz ham mumkin. Avval integer-ni `str()` function-i yordamida string-ga o'girishingiz kerak.

```python
    my_age = input("Please type in your age: ")
    my_name = input("Please type in your name: ")

    print(my_age//2)   # error: the variable my_age has not been converted into an integer
```

### TypeError: cannot concatenate 'str' and 'int' objects on line [line number]

Yuqoriga qarang.

### Pylance ishdan chiqyapti

Bunga odatda TMC plagini bir vaqtning o'zida juda ko'p exercise-larni ochiq ushlab turishi sabab bo'ladi. VS code yon panelidagi TMC menyusidan foydalanilmayotgan exercise-larni yopib ko'rishingiz mumkin.
TMC menyusini oching, my courses ostida kurslaringizni oching va endi ustida ishlamayotgan qismlar uchun "close all" tugmasini bosing.
Agar qismga qaytishga qaror qilsangiz, exercise-larni har doim qayta ochishingiz mumkin.
