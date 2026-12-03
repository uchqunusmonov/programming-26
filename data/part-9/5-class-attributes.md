---
path: '/part-9/5-class-attributes'
title: "Class atribut-lari"
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Class variable (sinf o'zgaruvchisi) va class method (sinf metodi) atamalari bilan tanish bo'lasiz
- Static trait-lar instance-larning trait-laridan qanday farq qilishini bilib olasiz
- O'z class-laringizga static trait-lar qo'sha olasiz

</text-box>

Object (obyekt)-larning _trait_ (xususiyat)-lari object oriented programming (obyektga yo'naltirilgan dasturlash)ning markaziy tushunchasidir. Bu atama class (sinf) ta'rifida aniqlangan method (metod) va variable (o'zgaruvchi)-larni o'z ichiga oladi. Yana bir bor ta'kidlaymiz, barcha Python dasturchilari "trait" atamasini ishlatavermaydi, ba'zilari _attribute_, _feature_ yoki _member_ so'zlarini afzal ko'radi. Trait keng object oriented programming olamida ancha qabul qilingan, shuning uchun biz bu yerda aynan shu atamadan foydalanamiz.

Hozirgacha biz asosan _object-larning trait-lari_ bilan ishladik. Ularga class-ning istalgan instance (nusxa)-ida mavjud bo'lgan method va attribute (atribut)-lar kiradi. Aslida class-larning _o'zlari_ ham trait-larga ega bo'lishi mumkin, ularni ba'zan _static trait-lar_, aniqrog'i _class variable-lar_ va _class method-lar_ deb ataladi.

## Class variable-lar {#class-variables}

Class-ning har bir instance-i, oldingi bo'limlardagi misollarda ko'rganimizdek, class-da aniqlangan har bir attribute uchun o'ziga xos qiymatlarga ega. Lekin turli instance-lar o'rtasida umumiy bo'lgan ma'lumot kerak bo'lsa-chi? Bunda _class variable-lar_, ya'ni static variable-lar yordamga keladi. Class variable bu class asosida yaratilgan instance-lar orqali emas, balki class-ning o'zi orqali murojaat qilinadigan variable. Dastur bajarilishining istalgan paytida class variable class-ning nechta instance-i yaratilganidan qat'i nazar, bitta yagona qiymatga ega bo'ladi.

Class variable `self` prefiksisiz e'lon qilinadi va odatda hech qanday method ta'rifidan tashqarida bo'ladi, chunki unga class ichidagi istalgan joydan, hatto class tashqarisidan ham murojaat qilish mumkin bo'lishi kerak.

```python
class SavingsAccount:
    general_rate = 0.03

    def __init__(self, account_number: str, balance: float, interest_rate: float):
        self.__account_number = account_number
        self.__balance = balance
        self.__interest_rate = interest_rate

    def add_interest(self):
        # The total interest rate equals 
        # the general rate + the interest rate of the account
        total_interest = SavingsAccount.general_rate + self.__interest_rate
        self.__balance += self.__balance * total_interest

    @property
    def balance(self):
        return self.__balance
```

`general_rate` variable-i class ichida, lekin method ta'riflaridan tashqarida aniqlangani va `self` prefiksidan foydalanmagani uchun u class variable hisoblanadi.

Class variable-ga class nomi orqali murojaat qilinadi, masalan, mana bunday:

```python
# The general rate exists independently of any object instances
print("The general interest rate is", SavingsAccount.general_rate)

account = SavingsAccount("12345", 1000, 0.05)
# Add the total interest accrued to the balance on the account
account.add_interest()
print(account.balance)
```

<sample-output>

The general interest rate is 0.03
1080.0

</sample-output>

Demak, class variable-larga class nomi orqali murojaat qilinadi, masalan `SavingsAccount.general_rate` kabi, instance variable-larga esa object variable nomi orqali, masalan `account.balance` kabi murojaat qilinadi. Instance variable tabiiyki faqat class-ning instance-i yaratilganda mavjud bo'ladi, class variable esa class-ning o'zi mavjud bo'lgan har qanday joyda va har qanday vaqtda mavjud.

Class variable-lar class-ning barcha instance-lari uchun umumiy bo'lgan qiymatlar kerak bo'lganda foydalidir. Yuqoridagi misolda biz barcha jamg'arma hisoblarining umumiy foiz stavkasi ikki tarkibiy qismdan tashkil topadi deb faraz qildik: umumiy foiz stavkasi barcha hisoblar uchun bir xil, lekin har bir hisobning instance variable-ida o'zining foiz stavkasi ham bor. Umumiy stavka ham o'zgarishi mumkin, ammo bu o'zgarish class-ning barcha instance-lariga bir xilda ta'sir qiladi.

```python
class SavingsAccount:
    general_rate = 0.03

    def __init__(self, account_number: str, balance: float, interest_rate: float):
        self.__account_number = account_number
        self.__balance = balance
        self.__interest_rate = interest_rate

    def add_interest(self):
        # The total interest rate equals 
        # the general rate + the interest rate of the account
        total_interest = SavingsAccount.general_rate + self.__interest_rate
        self.__balance += self.__balance * total_interest

    @property
    def balance(self):
        return self.__balance

    @property
    def total_interest(self):
        return self.__interest_rate + SavingsAccount.general_rate
```

```python
account1 = SavingsAccount("12345", 100, 0.03)
account2 = SavingsAccount("54321", 200, 0.06)

print("General interest rate:", SavingsAccount.general_rate)
print(account1.total_interest)
print(account2.total_interest)

# The general rate of interest is now 10 percent
SavingsAccount.general_rate = 0.10

print("General interest rate:", SavingsAccount.general_rate)
print(account1.total_interest)
print(account2.total_interest)
```

<sample-output>

General interest rate: 0.03
0.06
0.09
General interest rate: 0.1
0.13
0.16

</sample-output>

Umumiy foiz stavkasi o'zgarganda, class-ning barcha instance-lari uchun jami foiz stavkasi ham o'zgaradi. Yuqorida ko'rganingizdek, class-da shu nomli attribute bo'lmasa ham, `@property` decorator (dekorator) yordamida getter method qo'shish mumkin. Bu method umumiy foiz stavkasi va hisobga xos foiz stavkasi yig'indisini qaytaradi.

Keling, yana bir misolni ko'rib chiqamiz. `PhoneNumber` class-i bitta telefon raqamini aniqlash uchun ishlatiladi, lekin u dictionary (lug'at)da ba'zi mamlakat kodlarini ham o'z ichiga oladi. Bu dictionary class variable bo'lib, class-ning barcha instance-lari uchun umumiy, chunki bir mamlakatdagi telefon raqamlarining mamlakat kodi doimo bir xil.

```python
class PhoneNumber:
    country_codes = {"Finland": "+358", "Sweden": "+46", "United States": "+1"}

    def __init__(self, name: str, phone_number: str, country: str):
        self.__name = name
        self.__phone_number = phone_number
        self.__country = country

    @property
    def phone_number(self):
        # When the country code prefix is added 
        # the initial zero is removed from the phone number
        return PhoneNumber.country_codes[self.__country] + " " + self.__phone_number[1:]
```

```python
paulas_no = PhoneNumber("Paula Pythons", "050 1234 567", "Finland")
print(paulas_no.phone_number)
```

<sample-output>

+358 50 1234 567

</sample-output>

Har bir PhoneNumber object-i egasining ismini, raqamning o'zini va telefon raqami tegishli mamlakatni o'z ichiga oladi. Telefon raqamini saqlovchi attribute getter method bilan olinganda, country attribute-iga qarab class variable dictionary-dan mos mamlakat kodi olinadi va natija raqam oldiga qo'shiladi.

Yuqoridagi misol amalga oshirilishi boshqa jihatlardan hali unchalik funksional emas. Quyidagi misolda biz barcha attribute-lar uchun getter va setter-larni qo'shdik:

```python
class PhoneNumber:
    country_codes = {"Finland": "+358", "Sweden": "+46", "United States": "+1"}

    def __init__(self, name: str, phone_number: str, country: str):
        self.__name = name
        # This is a call to the phone_number.setter method
        self.phone_number = phone_number
        # This is a call to the country.setter method
        self.country = country

    # the getter method for phone_number combines the country code 
    # and the attribute phone_number
    @property
    def phone_number(self):
        # the initial zero is removed as the country code is prefixed
        return PhoneNumber.country_codes[self.__country] + " " + self.__phone_number[1:]

    @phone_number.setter
    def phone_number(self, number):
        # Making sure the number contains only numbers and space characters
        for character in number:
            if character not in "1234567890 ":
                raise ValueError("A phone number can only contain numbers and spaces")
        self.__phone_number = number

    # a getter for only the number itself without the country code
    @property
    def local_number(self):
        return self.__phone_number

    @property
    def country(self):
        return self.__country

    @country.setter
    def country(self, country):
        # Making sure the country is a key in the dictionary of country codes
        if country not in PhoneNumber.country_codes:
            raise ValueError("This country is not on the list.")
        self.__country = country

    @property
    def name(self):
        return self.__name

    @name.setter
    def name(self, name):
        self.__name = name

    def __str__(self):
        return f"{self.phone_number} ({self.__name})"
```

```python
if __name__ == "__main__":
    pn = PhoneNumber("Peter Pythons", "040 111 1111", "Sweden")
    print(pn)
    print(pn.phone_number)
    print(pn.local_number)
```

<sample-output>

+46 40 111 1111 (Peter Pythons)
+46 40 111 1111
040 111 1111

</sample-output>

<programming-exercise name='Pochta indekslari' tmcname='part09-13_postcodes'>

Mashq shablonida bitta shaharning modeli bo'lgan `City` class ta'rifi mavjud.

Iltimos, dictionary-ga havola qiluvchi `postcodes` nomli class variable qo'shing. Dictionary kalitlari shahar nomlari, ularga biriktirilgan qiymatlar esa shu shaharlarning pochta indekslari. Ikkalasi ham string (satr)lar.

Dictionary (kamida) quyidagi pochta indekslarini o'z ichiga olishi kerak:

* Helsinki 00100
* Turku 20100
* Tampere 33100
* Rovaniemi 96100
* Oulu 90100

Boshqa hech qanday funksionallikni amalga oshirishingiz shart emas.

</programming-exercise>

## Class method-lar

Class method, static method deb ham ataladi, class-ning birorta ham instance-iga bog'lanmagan method. Class method-ni class-ning birorta ham instance-ini yaratmasdan chaqirish mumkin.

Class method-lar odatda class maqsadiga qandaydir aloqador bo'lgan, lekin ularni chaqirish uchun class instance-larini yaratish shart bo'lmasligi ma'nosida mustaqil vositalardir. Class method-lar odatda public bo'ladi, shunda ularni class tashqarisidan ham, class ichidan, shu jumladan class instance-lari ichidan ham chaqirish mumkin.

Class method `@classmethod` annotation (izoh belgisi) bilan aniqlanadi. Birinchi parameter (parametr) doimo `cls` bo'ladi. `cls` variable nomi `self` parametriga o'xshaydi. Farqi shundaki, `cls` class-ning o'ziga, `self` esa class-ning instance-iga ishora qiladi. Function (funksiya) chaqirilganda ikkala parametr ham argument (argument) ro'yxatiga kiritilmaydi, Python mos qiymatni avtomatik to'ldiradi.

Quyidagi misolda transport vositalarini ro'yxatdan o'tkazishni modellashtiruvchi class bor. `Registration` class-i avtomobil raqami yaroqli yoki yo'qligini tekshirish uchun static method-ni o'z ichiga oladi. Bu method static class method, chunki birorta ham Registration object-i yaratilmasdan oldin ham avtomobil raqami yaroqli ekanligini tekshira olish foydali:

```python
class Registration:
    def __init__(self, owner: str, make: str, year: int, license_plate: str):
        self.__owner = owner
        self.__make = make
        self.__year = year

        # Call the license_plate.setter method
        self.license_plate = license_plate

    @property
    def license_plate(self):
        return self.__license_plate

    @license_plate.setter
    def license_plate(self, plate):
        if Registration.license_plate_valid(plate):
            self.__license_plate = plate
        else:
            raise ValueError("The license plate is not valid")

    # A class method for validating the license plate
    @classmethod
    def license_plate_valid(cls, plate: str):
        if len(plate) < 3 or "-" not in plate:
            return False

        # Check the beginning and end sections of the plate separately
        letters, numbers = plate.split("-")

        # the beginning section can have only letters
        for character in letters:
            if character.lower() not in "abcdefghijklmnopqrstuvwxyzåäö":
                return False

        # the end section can have only numbers
        for character in numbers:
            if character not in "1234567890":
                return False

        return True
```

```python
registration = Registration("Mary Motorist", "Volvo", "1992", "abc-123")

if Registration.license_plate_valid("xyz-789"):
    print("This is a valid license plate!")
```

<sample-output>

This is a valid license plate!

</sample-output>

Avtomobil raqamining yaroqliligini class-ning birorta ham instance-ini yaratmasdan ham tekshirish mumkin, masalan `Registration.license_plate_valid("xyz-789")` bilan. Xuddi shu method class-ning constructor (konstruktor)i ichida ham chaqiriladi. Eslatma: constructor ichida ham bu method-ga `self` orqali emas, class nomi orqali murojaat qilinadi!

<programming-exercise name="Ro'yxat yordamchisi" tmcname='part09-14_list_helper'>

Iltimos, quyidagi ikkita class method-ni o'z ichiga olgan `ListHelper` nomli class yarating.

* `greatest_frequency(my_list: list)` list (ro'yxat)dagi eng ko'p uchraydigan elementni qaytaradi
* `doubles(my_list: list)` list-da kamida ikki marta uchraydigan noyob elementlar sonini qaytaradi

Bu method-lardan class-ning instance-ini yaratmasdan foydalanish mumkin bo'lishi kerak. Method-lardan qanday foydalanish mumkinligiga misol:

```python
numbers = [1, 1, 2, 1, 3, 3, 4, 5, 5, 5, 6, 5, 5, 5]
print(ListHelper.greatest_frequency(numbers))
print(ListHelper.doubles(numbers))
```

<sample-output>

5
3

</sample-output>

</programming-exercise>
