---
path: '/part-3/3-more-loops'
title: 'Sikllar haqida batafsilroq'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz loop (sikl)lardan chiqish uchun `break` buyrug'i qachon kerak bo'lishini tushunasiz
- Siz keyingi iteratsiyaga o'tish uchun `continue` buyrug'idan foydalana olasiz
- Siz nested loop (ichma-ich sikl)lar qanday ishlashini tushunasiz

</text-box>

## break buyrug'i

Siz `break` buyrug'iga allaqachon duch kelgansiz. U siklning bajarilishini darhol to'xtatish uchun ishlatilishi mumkin. Uning odatiy qo'llanilish misoli — dastur foydalanuvchidan kiritish so'raydigan va bajarilish faqat ma'lum bir kiritish olinganda tugaydigan holat.

Xuddi shu funksionallikka `break` buyrug'isiz, mos shart yordamida erishish mumkin. Quyidagi ikkala dastur foydalanuvchidan sonlar kiritishni so'raydi va foydalanuvchi -1 kiritmaguncha sonlar yig'indisini hisoblaydi.

```python
# 1st version using the break command

sum = 0

while True:
    number = int(input("Please type in a number, -1 to exit: "))
    if number == -1:
        break
    sum += number

print (f"The sum is {sum}")
```

```python
# 2nd version without the break command

sum = 0
number = 0

while number != -1:
    number = int(input("Please type in a number, -1 to exit: "))
    if number != -1:
        sum += number

print (f"The sum is {sum}")
```

Ikkala dastur bir xil kiritishlar bilan bir xil narsani chiqaradi, masalan:

<sample-output>

Please type in a number, -1 to exit: **2**
Please type in a number, -1 to exit: **4**
Please type in a number, -1 to exit: **5**
Please type in a number, -1 to exit: **3**
Please type in a number, -1 to exit: **-1**
The sum is 14

</sample-output>

Demak, ikkala dastur funksional jihatdan deyarli bir xil. Biroq birinchi usul ko'pincha osonroq, chunki `number == -1` sharti faqat bir marta uchraydi va `number` o'zgaruvchisini sikldan tashqarida boshlang'ich qiymat bilan ta'minlash shart emas.

`break` buyrug'i va mos shartni while siklida birga ham ishlatish mumkin. Masalan, quyidagi sikl sonlar yig'indisi ko'pi bilan 100 bo'lguncha takrorlanadi, lekin foydalanuvchi -1 sonini kiritsa ham to'xtaydi.

```python
sum = 0

while sum <= 100:
    number = int(input("Please type in a number, -1 to exit: "))
    if number == -1:
        break
    sum += number

print (f"The sum is {sum}")
```

Dasturning bajarilishiga ba'zi misollar:

<sample-output>

Please type in a number, -1 to exit: **15**
Please type in a number, -1 to exit: **8**
Please type in a number, -1 to exit: **21**
Please type in a number, -1 to exit: **-1**
The sum is 44

</sample-output>

<sample-output>

Please type in a number, -1 to exit: **15**
Please type in a number, -1 to exit: **8**
Please type in a number, -1 to exit: **21**
Please type in a number, -1 to exit: **45**
Please type in a number, -1 to exit: **17**
The sum is 106

</sample-output>

Birinchi misolda siklning bajarilishi foydalanuvchi -1 sonini kiritgani uchun to'xtaydi. Ikkinchi misolda esa sonlar yig'indisi 100 dan oshgani uchun to'xtaydi.

Dasturlashda doim bo'lgani kabi, bir xil funksionallikka erishishning ko'plab usullari bor. Quyidagi dastur yuqoridagiga funksional jihatdan bir xil:

```python
sum = 0

while True:
    number = int(input("Please type in a number, -1 to exit: "))
    if number == -1:
        break
    sum += number
    if sum > 100:
        break

print (f"The sum is {sum}")
```
## continue buyrug'i

Siklning bajarilish usulini o'zgartirishning yana bir usuli — `continue` buyrug'i. U siklning bajarilishini to'g'ridan-to'g'ri siklning boshiga, ya'ni sikl sharti turgan joyga sakratadi. Keyin bajarilish odatdagidek shartni tekshirish bilan davom etadi:

<img src="3_3_1.png">

Masalan, quyidagi dastur kiritilgan sonlarni qo'shadi, lekin faqat 10 dan kichik sonlarni hisobga oladi. Agar son 10 yoki undan katta bo'lsa, bajarilish siklning boshiga sakraydi va son yig'indiga qo'shilmaydi.

```python
sum = 0

while True:
    number = int(input("Please type in a number, -1 to exit: "))
    if number == -1:
        break
    if number >= 10:
        continue
    sum += number

print (f"The sum is {sum}")
```

<sample-output>

Please type in a number, -1 to exit: **4**
Please type in a number, -1 to exit: **7**
Please type in a number, -1 to exit: **99**
Please type in a number, -1 to exit: **5**
Please type in a number, -1 to exit: **-1**
The sum is 16

</sample-output>

## Ichma-ich sikllar

Xuddi `if` operator (statement)lari kabi, sikllarni ham boshqa sikllar ichiga joylashtirish mumkin. Masalan, quyidagi dastur foydalanuvchidan sonlar kiritishni so'rash uchun sikldan foydalanadi. So'ng birinchi sikl ichida boshqa siklni ishlatib, berilgan sondan 1 gacha teskari sanashni chiqaradi:

```python
while True:
    number = int(input("Please type in a number: "))
    if number == -1:
        break
    while number > 0:
        print(number)
        number -= 1
```

<sample-output>

Please type in a number: **4**
4
3
2
1
Please type in a number: **3**
3
2
1
Please type in a number: **6**
6
5
4
3
2
1
Please type in a number: **-1**

</sample-output>

Ichma-ich sikllar bo'lganda, `break` va `continue` buyruqlari faqat ular qismi bo'lgan eng ichki siklga ta'sir qiladi. Oldingi misolni quyidagicha ham yozish mumkin edi:

```python
while True:
    number = int(input("Please type in a number: "))
    if number == -1:
        break
    while True:
        if number <= 0:
            break
        print(number)
        number -= 1
```

Bu yerda keyingi `break` buyrug'i faqat sonlarni chiqarish uchun ishlatilgan eng ichki siklni to'xtatadi.

## Sikllarda ko'proq yordamchi o'zgaruvchilar

Siklning har bir iteratsiyasi bilan oshadigan yoki kamayadigan yordamchi variable (o'zgaruvchi)-lardan biz avval ko'p marta foydalanganmiz, shuning uchun quyidagi dastur tuzilishi jihatidan ancha tanish ko'rinishi kerak. Dastur foydalanuvchi belgilagan chegaraga yetguncha noldan katta barcha juft sonlarni chiqaradi:

```python
limit = int(input("Please type in a number: "))
i = 0
while i < limit:
    print(i)
    i += 2
```

<sample-output>

Please type in a number: **8**
0
2
4
6

</sample-output>

`i` yordamchi o'zgaruvchisi sikldan oldin 0 ga o'rnatiladi va har bir iteratsiyada ikkiga oshadi.

Ichma-ich sikllardan foydalanish ba'zan ichki sikl uchun alohida yordamchi o'zgaruvchini talab qiladi. Quyidagi dastur foydalanuvchi bergan songa asoslanib "sonlar piramidasi"ni chiqaradi:

```python
number = int(input("Please type in a number: "))
while number > 0:
    i = 0
    while i < number:
        print(f"{i} ", end="")
        i += 1
    print()
    number -= 1
```

<sample-output>

Please type in a number: **5**
0 1 2 3 4
0 1 2 3
0 1 2
0 1
0

</sample-output>

Bu dasturda tashqi sikl `number` yordamchi o'zgaruvchisidan foydalanadi, u har bir iteratsiyada 0 ga yetguncha 1 ga kamayadi. `i` yordamchi o'zgaruvchisi tashqi sikl har takrorlanganda ichki siklga kirishdan oldin 0 ga o'rnatiladi.

Ichki sikl `i` yordamchi o'zgaruvchisidan foydalanadi, u ichki siklning har bir iteratsiyasida 1 ga oshadi. Ichki sikl `i` `number` ga teng bo'lguncha takrorlanadi va `i` ning har bir qiymatini bir qatorda, probel belgisi bilan ajratib chiqaradi. Ichki sikl tugaganda, tashqi sikldagi `print` buyrug'i yangi qator boshlaydi.

Endi esda tuting: tashqi siklning har bir iteratsiyasida `number` qiymati kamayadi, shuning uchun ichki sikl takrorlanadigan marta ham kamayadi. Har bir takrorlanish bilan sonlar qatori qisqaradi va shunday qilib piramida shakli hosil bo'ladi.

Ichma-ich sikllar tezda chalkashib ketishi mumkin, lekin ularning ishlash usulini tushunish juda muhim. Bu misol qanday ishlashini tushunishda Python Tutor [vizualizatsiya vositasi](http://www.pythontutor.com/visualize.html#mode=edit) sizga foydali bo'lishi mumkin. Yuqoridagi kodni vositaning kod oynasiga nusxalang va bajarilish davom etar ekan, chiqarilayotgan matn shakllanishini va yordamchi o'zgaruvchilar qiymatlarining o'zgarishini kuzating.

<in-browser-programming-exercise name="Ko'paytirish" tmcname="part03-23_multiplication">

Iltimos, foydalanuvchidan musbat butun son so'raydigan program (dastur) yozing. So'ng dastur ikkala operand foydalanuvchi bergan songa yetguncha ko'paytirish amallari ro'yxatini chiqaradi. Tafsilotlar uchun quyidagi misollarga qarang:

<sample-output>

Please type in a number: 2
1 x 1 = 1
1 x 2 = 2
2 x 1 = 2
2 x 2 = 4

</sample-output>

<sample-output>

Please type in a number: 3
1 x 1 = 1
1 x 2 = 2
1 x 3 = 3
2 x 1 = 2
2 x 2 = 4
2 x 3 = 6
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9

</sample-output>

</in-browser-programming-exercise>


<in-browser-programming-exercise name="So'zlarning birinchi harflari" tmcname="part03-24_first_letters_of_words">

Iltimos, foydalanuvchidan gap kiritishni so'raydigan dastur yozing. So'ng dastur gapdagi har bir so'zning birinchi harfini chiqaradi, har bir harf alohida qatorda.

Kutilayotgan natijaga misol:

<sample-output>

Please type in a sentence: **Humpty Dumpty sat on a wall**
H
D
s
o
a
w

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Faktorial" tmcname="part03-25_factorial">

Iltimos, foydalanuvchidan butun son kiritishni so'raydigan dastur yozing. Agar foydalanuvchi 0 ga teng yoki undan kichik son kiritsa, bajarilish tugaydi. Aks holda dastur sonning faktorialini chiqaradi.

Sonning faktoriali sonni o'zidan kichik barcha musbat butun sonlarga ko'paytirishni o'z ichiga oladi. Boshqacha aytganda, bu songa teng yoki undan kichik barcha musbat butun sonlarning ko'paytmasi. Masalan, 5 ning faktoriali 1 * 2 * 3 * 4 * 5 = 120.

Kutilayotgan natijaga bir nechta misol:

<sample-output>

Please type in a number: **3**
The factorial of the number 3 is 6
Please type in a number: **4**
The factorial of the number 4 is 24
Please type in a number: **-1**
Thanks and bye!

</sample-output>

<sample-output>

Please type in a number: **1**
The factorial of the number 1 is 1
Please type in a number: **0**
Thanks and bye!

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Juftliklarni almashtirish" tmcname="part03-26_flip_the_pairs">

Iltimos, foydalanuvchidan son kiritishni so'raydigan dastur yozing. So'ng dastur 1 dan shu songacha bo'lgan barcha musbat butun qiymatlarni chiqaradi. Biroq sonlar tartibi har bir juftlik almashtirilgan holda o'zgartiriladi. Ya'ni, 2 soni 1 dan oldin, 4 soni 3 dan oldin keladi va hokazo. Tafsilotlar uchun quyidagi misollarga qarang.

<sample-output>

Please type in a number: **5**
2
1
4
3
5

</sample-output>

<sample-output>

Please type in a number: **6**
2
1
4
3
6
5

</sample-output>

</in-browser-programming-exercise>

<in-browser-programming-exercise name="Navbatma-navbat" tmcname="part03-27_taking_turns">

Iltimos, foydalanuvchidan son kiritishni so'raydigan dastur yozing. So'ng dastur 1 va sonning o'zi orasidagi musbat butun sonlarni quyidagi misollardagidek diapazonning ikki uchi o'rtasida navbatma-navbat almashtirib chiqaradi.

<sample-output>

Please type in a number: **5**
1
5
2
4
3

</sample-output>

<sample-output>

Please type in a number: **6**
1
6
2
5
3
4

</sample-output>

</in-browser-programming-exercise>

<!---
A quiz to review the contents of this section:

<quiz id="b1118ae8-8dd4-563a-b6a5-0c274136535c"></quiz>
-->
