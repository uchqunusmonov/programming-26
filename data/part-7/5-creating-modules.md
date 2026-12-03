---
path: '/part-7/5-creating-modules'
title: "O'z modullaringizni yaratish"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz o'z modullaringizni yoza olasiz
- Siz Python variable (o'zgaruvchi)si `__name__` va `__main__` qiymati nimani bildirishini bilib olasiz

</text-box>

O'z Python modullaringizni yozish oson. To'g'ri Python kodini o'z ichiga olgan har qanday fayl modul sifatida import qilinishi mumkin. Aytaylik, bizda quyidagi mazmundagi `words.py` nomli fayl bor:

```python
def first_word(my_string: str):
    parts = my_string.split(" ")
    return parts[0]

def last_word(my_string: str):
    parts = my_string.split(" ")
    return parts[-1]

def number_of_words(my_string: str):
    parts = my_string.split(" ")
    return len(parts)
```

Faylda aniqlangan funksiyalarga faylni import qilish orqali murojaat qilish mumkin:

```python
import words

my_string = "Sheila sells seashells by the seashore"

print(words.first_word(my_string))
print(words.last_word(my_string))
print(words.number_of_words(my_string))
```

<sample-output>

Sheila
seashore
6

</sample-output>

Eslatma: Python modulini o'z ichiga olgan fayl uni import qiladigan dastur bilan bir papkada yoki Python'ning standart papkalaridan birida joylashgan bo'lishi kerak, aks holda `import` operatori bajarilganda Python interpretatori uni topa olmaydi.

O'z modullarimizdan xuddi Python standart kutubxonasidagi modullardan foydalanishni o'rganganimizdek foydalanishimiz mumkin:

```python
from words import first_word, last_word

sentence = input("Please type in a sentence: ")

print("The first word was: " + first_word(sentence))
print("The last word was: " + last_word(sentence))
```

<sample-output>

Please type in a sentence: **Python is a swell programming language**
The first word was: Python
The last word was: language

</sample-output>

## Type hint-lardan foydalanish

Modullardan foydalanganda type hinting (tur ko'rsatmalari) ayniqsa foydali bo'ladi. Agar type hinting uchun o'rnatilgan qo'llab-quvvatlashga ega muharrirdan foydalansangiz, turli modullardan foydalanish ancha osonlashadi.

Masalan, Visual Studio Code kod yozayotganingizda type hint-larni ko'rsatadi:

<img src="7_vihje.png">

## Moduldagi asosiy funksiya kodi

Agar modul funksiya ta'rifi ichida bo'lmagan biror kodni o'z ichiga olsa (ya'ni modul o'zining asosiy qismida kod o'z ichiga olsa), bu kod modul import qilinganda har safar avtomatik bajariladi.

Aytaylik, `words.py` faylimiz ba'zi test holatlarini ham o'z ichiga olsin:

```python
def first_word(my_string: str):
    parts = my_string.split(" ")
    return parts[0]

def last_word(my_string: str):
    parts = my_string.split(" ")
    return parts[-1]

def number_of_words(my_string: str):
    parts = my_string.split(" ")
    return len(parts)

print(first_word("This is a test"))
print(last_word("Here we are still testing"))
print(number_of_words("One two three four five"))
```

Endi modulni `import` operatori bilan import qilsak, moduldagi aniqlangan funksiyalardan tashqaridagi barcha kod avtomatik bajariladi:

```python
import words

my_string = "Sheila sells seashells by the seashore"

print(words.first_word(my_string))
print(words.last_word(my_string))
print(words.number_of_words(my_string))
```

<sample-output>

This
testing
5
Sheila
seashore
6

</sample-output>

Yuqorida ko'rganingizdek, bu yaxshi natija emas, chunki biz yozmoqchi bo'lgan dasturga modulning o'zidagi test holatlari xalaqit bermoqda.

Yaxshiyamki, yechim bor va u shu kursdagi mashqlarda siz ko'p marta foydalangan yechimdir. Biz faqat dastur o'zi mustaqil bajarilayotganini yoki kod `import` operatori bilan import qilinganini tekshirishimiz kerak. Python'da bajarilayotgan dastur nomini o'z ichiga olgan o'rnatilgan `__name__` o'zgaruvchisi bor. Agar dastur mustaqil bajarilayotgan bo'lsa, o'zgaruvchining qiymati `__main__` bo'ladi. Agar dastur import qilingan bo'lsa, o'zgaruvchining qiymati import qilingan modulning nomi bo'ladi (bu holda `words`).

Buni bilgan holda, biz conditional statement (shartli operator) qo'shishimiz mumkin, u test holatlarini faqat dastur mustaqil bajarilgandagina ishga tushiradi. Quyida ko'rib turganingizdek, tuzilma tanish ko'rinadi:

```python
def first_word(my_string: str) -> str:
    parts = my_string.split(" ")
    return parts[0]

def last_word(my_string: str) -> str:
    parts = my_string.split(" ")
    return parts[-1]

def number_of_words(my_string: str) -> int:
    parts = my_string.split(" ")
    return len(parts)

if __name__ == "__main__":
    # testing functionality
    print(first_word("This is a test"))
    print(last_word("Here we are still testing"))
    print(number_of_words("One two three four five"))
```

Agar modulni mustaqil bajarsangiz, test holatlari chiqariladi:

<sample-output>

This
testing
5

</sample-output>

Modul boshqa dasturga import qilinganda test holatlari bajarilmaydi:

```python
import words

my_string = "Sheila sells seashells by the seashore"

print(words.first_word(my_string))
print(words.last_word(my_string))
print(words.number_of_words(my_string))
```

<sample-output>

Sheila
seashore
6

</sample-output>

Ushbu kursdagi mashqlarda funksiyalar yozish so'ralganda, odatda test holatlarini aynan yuqoridagi kabi `if __name__ == "__main__"` blokiga o'rash ham kutilgan edi. Endi buning sababini bilasiz.

<programming-exercise name='String helper' tmcname='part07-17_string_helper'>

Iltimos, quyidagi funksiyalarni o'z ichiga olgan `string_helper` nomli modul yozing:

`change_case(orig_string: str)` funksiyasi parametr satrining yangi versiyasini yaratadi va qaytaradi. Asl satrdagi kichik harflar katta, katta harflar esa kichik bo'lishi kerak.

`split_in_half(orig_string: str)` funksiyasi parametr satrini ikkiga bo'ladi va natijalarni kortejda qaytaradi. Agar asl satrdagi belgilar soni toq bo'lsa, birinchi yarmi qisqaroq bo'lishi kerak.

`remove_special_characters(orig_string: str)` funksiyasi parametr satrining barcha maxsus belgilar olib tashlangan yangi versiyasini qaytaradi. Qaytarilgan satrda faqat kichik va katta harflar, raqamlar va bo'sh joylarga ruxsat beriladi.

Modulning ishlatilishiga ba'zi misollar:

```python
import string_helper

my_string = "Well hello there!"

print(string_helper.change_case(my_string))

p1, p2 = string_helper.split_in_half(my_string)

print(p1)
print(p2)

m2 = string_helper.remove_special_characters("This is a test, lets see how it goes!!!11!")
print(m2)
```

<sample-output>

wELL HELLO THERE!
Well hel
lo there!
This is a test lets see how it goes11

</sample-output>

</programming-exercise>

<!---
<quiz id="2203412c-628c-54a3-bd77-edebd5ce4f67"></quiz>
-->

Iltimos, ushbu haftaning materiallari bo'yicha qisqa so'rovnomaga javob bering.

<quiz id="953a13c1-b365-557e-b3f5-da39f8814f3e"></quiz>
