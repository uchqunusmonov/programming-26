---
path: '/part-8/4-defining-methods'
title: 'Metodlarni aniqlash'
hidden: false
---

<text-box variant='learningObjectives' name="O'quv maqsadlari">

Ushbu bo'limdan so'ng

- Siz sinf metodlari qanday ishlashini bilib olasiz
- Siz o'z sinflaringizda yangi metodlar yoza olasiz
- Siz obyektga yo'naltirilgan dasturlashdagi encapsulation (inkapsulyatsiya) va client (mijoz) tushunchalarini anglab olasiz

</text-box>

Faqat ma'lumot atributlarini o'z ichiga olgan sinflar lug'atlardan unchalik farq qilmaydi. Quyida bank hisobini modellashtirishning ikki usulini topasiz: avval sinf ta'rifi bilan, so'ng lug'at yordamida.

```python
# Example 1: bank account with class definition
class BankAccount:

    def __init__(self, account_number: str, owner: str, balance: float, annual_interest: float):
        self.account_number = account_number
        self.owner = owner
        self.balance = balance
        self.annual_interest = annual_interest

peters_account = BankAccount("12345-678", "Peter Python", 1500.0, 0.015)
```

```python
# Example 2: bank account with dictionary
peters_account = {"account_number": "12345-678", "owner": "Peter Python", "balance": 1500.0, "annual_interest": 0.015}
```

Lug'at bilan amalga oshirish ancha qisqa va sodda. Biroq sinf bilan tuzilma "mustahkamroq bog'langan", shuning uchun barcha `BankAccount` obyektlari tuzilishi jihatidan o'xshash bo'lishini kutishimiz mumkin. Sinfning nomi ham bor. Yangi bank hisobi yaratilganda `BankAccount` sinfiga murojaat qilinadi va obyektning turi `dict` emas, `BankAccount` bo'ladi.

Sinflarning yana bir muhim afzalligi shundaki, ular ma'lumotlardan tashqari funksionallikni ham o'z ichiga olishi mumkin. Obyektga yo'naltirilgan dasturlashning asosiy tamoyillaridan biri shuki, obyekt ham o'ziga biriktirilgan ma'lumotlarga, ham bu ma'lumotlarni qayta ishlash funksionalligiga murojaat qilish uchun ishlatiladi.

## Sinflardagi metodlar

Metod bu muayyan sinfga bog'langan quyi dastur yoki funksiya. Odatda metod faqat bitta obyektga ta'sir qiladi. Metod sinf ta'rifi ichida aniqlanadi va u sinfning ma'lumot atributlariga xuddi boshqa o'zgaruvchilar kabi murojaat qila oladi.

Keling, yuqorida kiritilgan `BankAccount` sinfini davom ettiraylik. Quyida hisobga foiz qo'shadigan yangi metod keltirilgan:

```python
class BankAccount:

    def __init__(self, account_number: str, owner: str, balance: float, annual_interest: float):
        self.account_number = account_number
        self.owner = owner
        self.balance = balance
        self.annual_interest = annual_interest

    # This method adds the annual interest to the balance of the account
    def add_interest(self):
        self.balance += self.balance * self.annual_interest


peters_account = BankAccount("12345-678", "Peter Python", 1500.0, 0.015)
peters_account.add_interest()
print(peters_account.balance)
```

<sample-output>

1522.5

</sample-output>

`add_interest` metodi hisob balansini yillik foiz stavkasiga ko'paytiradi va natijani joriy balansga qo'shadi. Metod faqat o'zi chaqirilgan obyektga ta'sir qiladi.

Keling, sinfning bir nechta nusxasi yaratilganda bu qanday ishlashini ko'raylik:

```python
# The class BankAccount is defined in the previous example

peters_account = BankAccount("12345-678", "Peter Python", 1500.0, 0.015)
paulas_account = BankAccount("99999-999", "Paula Pythonen", 1500.0, 0.05)
pippas_account = BankAccount("1111-222", "Pippa Programmer", 1500.0, 0.001)

# Add interest on Peter's and Paula's accounts, but not on Pippa's
peters_account.add_interest()
paulas_account.add_interest()

# Print all account balances
print(peters_account.balance)
print(paulas_account.balance)
print(pippas_account.balance)
```

<sample-output>

1522.5
1575.0
1500.0

</sample-output>

Yuqorida ko'rganingizdek, yillik foiz faqat metod chaqirilgan hisoblarga qo'shiladi. Piter va Paula hisoblari uchun yillik foiz stavkalari har xil bo'lgani uchun, bu ikki hisobning natijalari ham turlicha. Pippa hisobidagi balans o'zgarmaydi, chunki `add_interest` metodi `pippas_account` obyektida chaqirilmagan.

## Inkapsulyatsiya

Obyektga yo'naltirilgan dasturlashda _client_ (mijoz) so'zi vaqti-vaqti bilan uchrab turadi. U obyekt yaratadigan va uning metodlari taqdim etadigan xizmatdan foydalanadigan kod qismiga ishora qilish uchun ishlatiladi. Obyektda saqlangan ma'lumotlardan faqat u taqdim etadigan metodlar orqali foydalanilganda, obyektning _ichki yaxlitligi_ kafolatlanadi. Amalda bu, masalan, `BankAccount` sinfi `balance` atributini qayta ishlash uchun metodlar taklif qilishini, shuning uchun mijoz balansga hech qachon to'g'ridan-to'g'ri murojaat qilmasligini bildiradi. Keyin bu metodlar, masalan, balans noldan pastga tushishiga ruxsat berilmasligini tekshirishi mumkin.

Bu qanday ishlashiga misol:

```python
class BankAccount:

    def __init__(self, account_number: str, owner: str, balance: float, annual_interest: float):
        self.account_number = account_number
        self.owner = owner
        self.balance = balance
        self.annual_interest = annual_interest

    # This method adds the annual interest to the balance of the account
    def add_interest(self):
        self.balance += self.balance * self.annual_interest

    # This method "withdraws" money from the account
    # If the withdrawal is successful the method returns True, and False otherwise
    def withdraw(self, amount: float):
        if amount <= self.balance:
            self.balance -= amount
            return True

        return False

peters_account = BankAccount("12345-678", "Peter Python", 1500.0, 0.015)

if peters_account.withdraw(1000):
    print("The withdrawal was successful, the balance is now", peters_account.balance)
else:
    print("The withdrawal was unsuccessful, the balance is insufficient")

# Yritetään uudestaan
if peters_account.withdraw(1000):
    print("The withdrawal was successful, the balance is now", peters_account.balance)
else:
    print("The withdrawal was unsuccessful, the balance is insufficient")
```

<sample-output>

The withdrawal was successful, the balance is now 500.0
The withdrawal was unsuccessful, the balance is insufficient

</sample-output>

Obyektning ichki yaxlitligini saqlash va buni ta'minlash uchun mos metodlarni taklif qilish _encapsulation_ (inkapsulyatsiya) deb ataladi. G'oya shundaki, obyektning ichki ishlashi mijozdan yashirilgan, ammo obyekt unda saqlangan ma'lumotlarga murojaat qilish uchun ishlatilishi mumkin bo'lgan metodlarni taklif qiladi.

Metod qo'shish atributni avtomatik ravishda yashirmaydi. `BankAccount` sinfi ta'rifi pul yechib olish uchun `withdraw` metodini o'z ichiga olsa ham, mijoz kodi baribir `balance` atributiga to'g'ridan-to'g'ri murojaat qilishi va uni o'zgartirishi mumkin:

```python
peters_account = BankAccount("12345-678", "Peter Python", 1500.0, 0.015)

# Attempt to withdraw 2000
if peters_account.withdraw(2000):
    print("The withdrawal was successful, the balance is now", peters_account.balance)
else:
    print("The withdrawal was unsuccessful, the balance is insufficient")

    # "Force" the withdrawal of 2000
    peters_account.balance -= 2000

print("The balance is now:", peters_account.balance)
```

<sample-output>

The withdrawal was unsuccessful, the balance is insufficient
The balance is now: -500.0

</sample-output>

Ma'lumot atributlarini mijoz kodidan yashirish mumkin, bu esa ushbu muammoni hal qilishga yordam beradi. Biz bu mavzuga keyingi qismda qaytamiz.

<programming-exercise name='Decreasing counter' tmcname='part08-10_decreasing_counter'>

Ushbu mashq bir necha qismdan iborat. Qismlarni alohida topshirishingiz mumkin. Har bir qism bitta mashq ballini beradi.

Mashq shablonida qisman tugallangan `DecreasingCounter` sinfi bor:

```python
class DecreasingCounter:
    def __init__(self, initial_value: int):
        self.value = initial_value

    def print_value(self):
        print("value:", self.value)

    def decrease(self):
        pass

    # define the rest of your methods here
```

Sinfdan endi quyida ko'rsatilganidek foydalanish mumkin va mashqning birinchi qismini tugatgandan so'ng quyidagi chiqishni berishi kerak:

```python
counter = DecreasingCounter(10)
counter.print_value()
counter.decrease()
counter.print_value()
counter.decrease()
counter.print_value()
```

<sample-output>

value: 10
value: 9
value: 8

</sample-output>


### Hisoblagich qiymatini kamaytirish

Iltimos, shablonda aniqlangan `decrease` metodini hisoblagichda saqlangan qiymatni bittaga kamaytiradigan qilib tugallang. Kutilgan xatti-harakat uchun yuqoridagi misolga qarang.

### Hisoblagich manfiy qiymatga ega bo'lmasligi kerak

Iltimos, `decrease` metodingizga hisoblagich qiymati hech qachon manfiy qiymatlarga yetmaydigan qilib funksionallik qo'shing. Agar hisoblagich qiymati 0 bo'lsa, u boshqa kamaytirilmaydi.

```python
counter = DecreasingCounter(2)
counter.print_value()
counter.decrease()
counter.print_value()
counter.decrease()
counter.print_value()
counter.decrease()
counter.print_value()
```

<sample-output>

value: 2
value: 1
value: 0
value: 0

</sample-output>

### Qiymatni nolga o'rnatish

Iltimos, hisoblagich qiymatini 0 ga o'rnatadigan `set_to_zero` metodini qo'shing:

```python
counter = DecreasingCounter(100)
counter.print_value()
counter.set_to_zero()
counter.print_value()
```

<sample-output>

value: 100
value: 0

</sample-output>

### Hisoblagichni qayta o'rnatish

Iltimos, hisoblagichni dastlabki holatiga qaytaradigan `reset_original_value()` metodini qo'shing:

```python
counter = DecreasingCounter(55)
counter.decrease()
counter.decrease()
counter.decrease()
counter.decrease()
counter.print_value()
counter.reset_original_value()
counter.print_value()
```

<sample-output>

value: 51
value: 55

</sample-output>

</programming-exercise>

Ushbu bo'limni yakunlash uchun o'yinchining shaxsiy rekordini modellashtiradigan sinfni ko'raylik. Sinf ta'rifi berilgan argumentlar to'g'ri ekanini aniqlaydigan alohida validator metodlarini o'z ichiga oladi. Metodlar konstruktorning o'zida chaqiriladi. Bu yaratilgan obyektning ichki jihatdan sog'lom bo'lishini ta'minlaydi.

```python
from datetime import date

class PersonalBest:

    def __init__(self, player: str, day: int, month: int, year: int, points: int):
        # Default values
        self.player = ""
        self.date_of_pb = date(1900, 1, 1)
        self.points = 0

        if self.name_ok(player):
            self.player = player

        if self.date_ok(day, month, year):
            self.date_of_pb = date(year, month, day)

        if self.points_ok(points):
            self.points = points

    # Helper methods to check the arguments are valid
    def name_ok(self, name: str):
        return len(name) >= 2 # Name should be at least two characters long

    def date_ok(self, day, month, year):
        try:
            date(year, month, day)
            return True
        except:
            # an exception is raised if the arguments are not valid
            return False

    def points_ok(self, points):
        return points >= 0

if __name__ == "__main__":
    result1 = PersonalBest("Peter", 1, 11, 2020, 235)
    print(result1.points)
    print(result1.player)
    print(result1.date_of_pb)

    # The date was not valid
    result2 = PersonalBest("Paula", 4, 13, 2019, 4555)
    print(result2.points)
    print(result2.player)
    print(result2.date_of_pb) # Tulostaa oletusarvon 1900-01-01
```

<sample-output>

235
Peter
2020-11-01
4555
Paula
1900-01-01

</sample-output>

Yuqoridagi misolda yordamchi metodlar ham konstruktorda ishlatilganda `self` parametr nomi orqali chaqirildi. Sinf ta'riflariga _static_ (statik) metod ta'riflarini ham kiritish mumkin. Bular sinfning nusxasini hech qachon yaratmasdan chaqirilishi mumkin bo'lgan metodlardir. Biz bu mavzuga keyingi qismda qaytamiz.

`self` parametr nomi faqat _obyektning sinf nusxasi sifatidagi_ xususiyatlariga murojaat qilishda ishlatiladi. Bularga obyektga biriktirilgan ma'lumot atributlari ham, metodlar ham kiradi. Terminologiyani yanada chalkashtirish uchun, ma'lumot atributlari va metodlar birgalikda ba'zan oddiygina obyektning _atributlari_ deb ataladi, shuning uchun ham ushbu materialda sinf ichida aniqlangan o'zgaruvchilarni nazarda tutganda ko'pincha _ma'lumot atributlari_ deb aniqlashtirdik. Bu yerda ba'zi Python dasturchilarining terminologiyasi obyektga yo'naltirilgan dasturlashda kengroq qo'llaniladigan terminologiyadan biroz farq qiladi, u yerda _atributlar_ odatda faqat obyektning ma'lumot atributlariga ishora qiladi.

Metod ta'riflari ichida `self`ga murojaat qilmasdan lokal o'zgaruvchilar yaratish ham mumkin. O'zgaruvchilarga metoddan tashqarida murojaat qilish kerak bo'lmasa, shunday qilishingiz kerak. Metodlar ichidagi lokal o'zgaruvchilar uchun maxsus kalit so'zlar yo'q, ular hozirgacha uchratgan har qanday oddiy o'zgaruvchilar kabi ishlatiladi.

Demak, masalan, quyidagi ishlaydi:

```python
class BonusCard:
    def __init__(self, name: str, balance: float):
        self.name = name
        self.balance = balance

    def add_bonus(self):
        # The variable bonus below is a local variable.
        # It is not a data attribute of the object.
        # It can not be accessed directly through the object.
        bonus = self.balance * 0.25
        self.balance += bonus

    def add_superbonus(self):
        # The superbonus variable is also a local variable.
        # Usually helper variables are local variables because
        # there is no need to access them from the other
        # methods in the class or directly through an object.
        superbonus = self.balance * 0.5
        self.balance += superbonus

    def __str__(self):
        return f"BonusCard(name={self.name}, balance={self.balance})"
```

<programming-exercise name="First and last name" tmcname='part08-11_first_and_last_name'>

Iltimos, konstruktorga berilgan argument bilan o'rnatiladigan _yagona atribut_ `name` ga ega `Person` nomli sinf yozing.

Shuningdek, ikkita metod qo'shing:

`return_first_name` metodi shaxsning ismini qaytarishi kerak, `return_last_name` metodi esa shaxsning familiyasini qaytarishi kerak.

Konstruktorga berilgan ism bo'sh joy belgisi bilan ajratilgan aynan ikkita ism elementidan iborat bo'ladi deb hisoblashingiz mumkin.

Foydalanish misoli:

```python
if __name__ == "__main__":
    peter = Person("Peter Pythons")
    print(peter.return_first_name())
    print(peter.return_last_name())

    paula = Person("Paula Pythonnen")
    print(paula.return_first_name())
    print(paula.return_last_name())
```

<sample-output>

Peter
Pythons
Paula
Pythonnen

</sample-output>


</programming-exercise>

<programming-exercise name='Statistics on numbers' tmcname='part08-12_number_stats'>

Ushbu mashqda sizdan sonlar bilan ishlash uchun dastur yaratish so'raladi, Dasturlashga kirish kursining [2-qismi oxirida](/part-2/4-simple-loops#programming-exercise-working-with-numbers) bajarilgan mashqqa o'xshash. Bu safar buning uchun sinf aniqlaysiz.

### Sonlarni sanash

Iltimos, quyidagi metodlarga ega `NumberStats` nomli sinf yozing:

- `add_number` metodi statistik yozuvga yangi son qo'shadi
- `count_numbers` metodi nechta son qo'shilganini qaytaradi

Bu bosqichda sonlarning o'zini biror ma'lumotlar strukturasida saqlash shart emas. Nechta son qo'shilganini eslab qolishning o'zi yetarli. `add_number` metodi argument qabul qiladi, ammo hozircha haqiqiy qiymatni biron-bir tarzda qayta ishlash shart emas.

Mashq shablonida sinf ta'rifi uchun quyidagi skelet bor:

```python
class  NumberStats:
    def __init__(self):
        self.numbers = 0

    def add_number(self, number:int):
        pass

    def count_numbers(self):
        pass
```

```python
stats = NumberStats()
stats.add_number(3)
stats.add_number(5)
stats.add_number(1)
stats.add_number(2)
print("Numbers added:", stats.count_numbers())
```

<sample-output>

Numbers added: 4

</sample-output>

### Yig'indi va o'rtacha qiymat

Iltimos, sinf ta'rifingizga quyidagi metodlarni qo'shing:

- `get_sum` metodi qo'shilgan sonlar yig'indisini qaytarishi kerak (agar hech qanday son qo'shilmagan bo'lsa, metod 0 qaytarishi kerak)
- `average` metodi qo'shilgan sonlarning o'rtacha qiymatini qaytarishi kerak (agar hech qanday son qo'shilmagan bo'lsa, metod 0 qaytarishi kerak)

```python
stats = NumberStats()
stats.add_number(3)
stats.add_number(5)
stats.add_number(1)
stats.add_number(2)
print("Numbers added:", stats.count_numbers())
print("Sum of numbers:", stats.get_sum())
print("Mean of numbers:", stats.average())
```

<sample-output>

Numbers added: 4
Sum of numbers: 11
Mean of numbers: 2.75

</sample-output>

### Foydalanuvchi kiritishi

Iltimos, foydalanuvchi -1 kiritmaguncha undan butun sonlarni so'rayveradigan asosiy dastur yozing. Keyin dastur kiritilgan sonlarning yig'indisi va o'rtachasini chiqarishi kerak.

Dasturingiz qo'shilgan sonlar yozuvini yuritish uchun `NumberStats` obyektidan foydalanishi kerak.

Diqqat: agar `NumberStats` sinfi mashqning oldingi qismi testlaridan o'tgan bo'lsa, mashqning ushbu qismida uni o'zgartirishingiz shart emas. Ushbu qismni bajarish uchun sinfning nusxasidan foydalaning.

Diqqat 2: asosiy dasturingiz `if __name__ == "__main__"` bloki ichida bo'lmasligi kerak, aks holda testlar ishlamaydi.

<sample-output>

Please type in integer numbers:
**4**
**2**
**5**
**2**
**-1**
Sum of numbers: 13
Mean of numbers: 3.25

</sample-output>

### Bir nechta yig'indi

Iltimos, asosiy dasturingizni qo'shilgan juft va toq sonlar yig'indisini alohida ham sanaydigan qilib to'ldiring.

Diqqat: mashqning ushbu qismida ham `NumberStats` sinf ta'rifingizni o'zgartirmang. Buning o'rniga uchta `NumberStats` obyektini aniqlang. Ularning biri barcha sonlarni, ikkinchisi juft sonlarni, uchinchisi esa kiritilgan toq sonlarni kuzatishi kerak.

Diqqat 2: asosiy dasturingiz `if __name__ == "__main__"` bloki ichida bo'lmasligi kerak, aks holda testlar ishlamaydi.

Asosiy funksiyangiz qanday ishlashi kerakligiga ushbu misolga qarang:

<sample-output>

Please type in integer numbers:
**4**
**2**
**5**
**2**
**-1**
Sum of numbers: 13
Mean of numbers: 3.25
Sum of even numbers: 8
Sum of odd numbers: 5

</sample-output>



</programming-exercise>
