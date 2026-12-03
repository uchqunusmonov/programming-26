---
path: '/part-10/2-access-modifiers'
title: 'Access modifier-lar'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Private va protected access modifier (kirish modifikatorlari)ni tushunasiz
- Python'da trait (xususiyat)-larning ko'rinishi qanday aniqlanishini bilib olasiz

</text-box>

Agar trait base class (asos sinf)-da private deb aniqlangan bo'lsa, oldingi bo'limda qisqacha aytib o'tilganidek, unga hech bir derived class (hosila sinf)-dan to'g'ridan-to'g'ri murojaat qilib bo'lmaydi. Keling, misolni ko'rib chiqamiz. Quyidagi `Notebook` class-ida yozuvlar list (ro'yxat)-da saqlanadi va bu list attribute (atribut) private hisoblanadi:

```python

class Notebook:
    """ A Notebook stores notes in string format """

    def __init__(self):
        # private attribute
        self.__notes = []

    def add_note(self, note):
        self.__notes.append(note)

    def retrieve_note(self, index):
        return self.__notes[index]

    def all_notes(self):
        return ",".join(self.__notes)

```

Agar class yaxlitligi muhim bo'lsa, `notes` list attribute-ni private qilish mantiqan to'g'ri. Axir class mijozga (client) yozuvlarni qo'shish va ko'rish uchun mos method (metod)-larni taqdim etadi. Bu yondashuv `Notebook` class-ini meros qilib oluvchi yangi `NotebookPro` class-ini aniqlaganimizda muammoli bo'lib qoladi. Private list attribute mijozga ko'rinmaydi, shuningdek derived class-larga ham ko'rinmaydi. Agar unga murojaat qilishga urinsak, quyidagi `find_notes` method-idagi kabi, xatoga duch kelamiz:

```python
class NotebookPro(Notebook):
    """ A better Notebook with search functionality """
    def __init__(self):
        # This is OK, the constructor is public despite the underscores
        super().__init__()

    # This causes an error
    def find_notes(self, search_term):
        found = []
        # the attribute __notes is private
        # the derived class can't access it directly
        for note in self.__notes:
            if search_term in note:
                found.append(note)

        return found
```

<sample-output>
    
AttributeError: 'NotebookPro' object has no attribute '_NotebookPro__notes'

</sample-output>

## Protected trait-lar

Ko'plab object oriented programming (obyektga yo'naltirilgan dasturlash) tillarida trait-larni _himoyalash_ uchun maxsus imkoniyat, odatda maxsus kalit so'z mavjud. Bu trait class mijozlaridan yashirilishi, lekin uning subclass-lariga ochiq qolishi kerakligini bildiradi. Python umuman kalit so'zlarni yoqtirmaydi, shuning uchun Python'da bunday imkoniyat to'g'ridan-to'g'ri mavjud emas. Buning o'rniga protected trait-larni ma'lum bir usulda belgilash bo'yicha _kelishuv_ (convention) bor.

Esingizda bo'lsin, trait nomi oldiga ikkita pastki chiziq qo'yish orqali yashirilishi mumkin:

```python
def __init__(self):
    self.__notes = []
```

Trait-ni _himoyalash_ uchun kelishilgan convention uning nomi oldiga _bitta_ pastki chiziq qo'yishdir. Bu _faqat_ kelishuv. Dasturchining bu kelishuvni buzishiga hech narsa to'sqinlik qilmaydi, lekin bu yomon dasturlash odati hisoblanadi.

```python
def __init__(self):
    self._notes = []
```

Quyida Notebook misolining to'liq varianti keltirilgan, unda private `__notes` o'rniga protected `_notes` ishlatilgan:

```python
class Notebook:
    """ A Notebook stores notes in string format """

    def __init__(self):
        # protected attribute
        self._notes = []

    def add_note(self, note):
        self._notes.append(note)

    def retrieve_note(self, index):
        return self._notes[index]

    def all_notes(self):
        return ",".join(self._notes)

class NotebookPro(Notebook):
    """ A better Notebook with search functionality """
    def __init__(self):
        # This is OK, the constructor is public despite the underscores
        super().__init__()

    # This works, the protected attribute is accessible to the derived class
    def find_notes(self, search_term):
        found = []
        for note in self._notes:
            if search_term in note:
                found.append(note)

        return found

```

Quyida turli access modifier-larga ega attribute-larning ko'rinishi bo'yicha qulay jadval keltirilgan:

Access modifier	| Misol | Mijozga ko'rinadi | Derived class-ga ko'rinadi
:--------:|:-------------:|:---:|:----:
Public    | `self.name`   | ha | ha
Protected | `self._name`  | yo'q  | ha
Private   | `self.__name` | yo'q  | yo'q

Access modifier-lar barcha trait-lar bilan bir xil ishlaydi. Masalan, quyidagi `Person` class-ida protected `capitalize_initials` method-i mavjud. Undan `Footballer` derived class-ida foydalanish mumkin:

```python
class Person:
    def __init__(self, name: str):
        self._name = self._capitalize_initials(name)

    def _capitalize_initials(self, name):
        name_capitalized = []
        for n in name.split(" "):
            name_capitalized.append(n.capitalize())

        return " ".join(name_capitalized)

    def __repr__(self):
        return self.__name

class Footballer(Person):

    def __init__(self, name: str, nickname: str, position: str):
        super().__init__(name)
        # the method is available as it is protected in the base class
        self.__nickname = self._capitalize_initials(nickname)
        self.__position = position

    def __repr__(self):
        r =  f"Footballer - name: {self._name}, nickname: {self.__nickname}"
        r += f", position: {self.__position}"
        return r

# Test the classes
if __name__ == "__main__":
    jp = Footballer("peter pythons", "pyper", "forward")
    print(jp)

```

<sample-output>

Footballer - name: Peter Pythons, nickname: Pyper, position: forward

</sample-output>


<programming-exercise name='Superguruh' tmcname='part10-05_supergroup'>

Mashq shablonida `SuperHero` uchun class ta'rifi mavjud.

Superqahramonlar guruhini ifodalovchi `SuperGroup` nomli class aniqlang. Class quyidagi a'zolarni o'z ichiga olishi kerak:

* **Protected** attribute-lar: name (str), location (str) va members (list)
* Guruhning nomi va joylashuvini argument sifatida shu tartibda qabul qiluvchi constructor (konstruktor)
* Name va location attribute-lari uchun getter method-lar
* Guruhga yangi a'zo qo'shadigan `add_member(hero: SuperHero)` nomli method
* Guruh va uning a'zolari haqidagi ma'lumotni quyida ko'rsatilgan formatda chop etuvchi `print_group` nomli method

Class ishlashiga misol:

```python
superperson = SuperHero("SuperPerson", "Superspeed, superstrength")
invisible = SuperHero("Invisible Inca", "Invisibility")
revengers = SuperGroup("Revengers", "Emerald City")

revengers.add_member(superperson)
revengers.add_member(invisible)
revengers.print_group()
```

<sample-output>

Revengers, Emerald City
Members:
SuperPerson, superpowers: Superspeed, superstrength
Invisible Inca, superpowers: Invisibility

</sample-output>

Agar getter va setter method-lar haqida eslatma kerak bo'lsa, materialning [oldingi qismidagi ushbu bo'limga](/part-9/3-encapsulation#getters-and-setters) qarang.

</programming-exercise>

<programming-exercise name="Maxfiy sehrli iksir" tmcname='part10-06_secret_magic_potion'>

Mashq shablonida sehrli iksir retseptini saqlash imkonini beruvchi `MagicPotion` uchun class ta'rifi mavjud. Class ta'rifi constructor-ni hamda quyidagi method-larni o'z ichiga oladi:

* `add_ingredient(ingredient: str, amount: float)` and
* `print_recipe()`

`SecretMagicPotion` nomli class aniqlang, u `MagicPotion` class-idan meros oladi va retseptni parol bilan himoyalash imkonini ham beradi.

Yangi class-ning constructor-i parol satrini ham argument sifatida qabul qilishi kerak.

Class shuningdek quyidagi method-larni ham o'z ichiga olishi kerak:

* `add_ingredient(ingredient: str, amount: float, password: str)`
* `print_recipe(password: str)`

Bu method-lardan biriga berilgan parol argument noto'g'ri bo'lsa, method-lar `ValueError` exception (istisno)ni ko'tarishi kerak.

Agar parol to'g'ri bo'lsa, har bir method parent class (ota sinf)-dagi tegishli method-ni chaqirishi kerak. MagicPotion class-idan hech narsani nusxalab qo'ymang.

Bu qanday ishlashiga misol:

```python
diminuendo = SecretMagicPotion("Diminuendo maximus", "hocuspocus")
diminuendo.add_ingredient("Toadstool", 1.5, "hocuspocus")
diminuendo.add_ingredient("Magic sand", 3.0, "hocuspocus")
diminuendo.add_ingredient("Frogspawn", 4.0, "hocuspocus")
diminuendo.print_recipe("hocuspocus")

diminuendo.print_recipe("pocushocus") # WRONG password!
```

<sample-output>

Diminuendo maximus:
Toadstool 1.5 grams
Magic sand 3.0 grams
Frogspawn 4.0 grams
Traceback (most recent call last):
  File "secret_magic_potion.py", line 98, in <module>
    raise ValueError("Wrong password!")
ValueError: Wrong password!

</sample-output>

</programming-exercise>
