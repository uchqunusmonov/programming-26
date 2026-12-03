---
path: '/part-14/2-robot-and-boxes'
title: "Robot va qutilar"
hidden: false
---

Sokoban uslubidagi o'yinda amalga oshirish eng qiyin narsa odatda robotni qutilarni kerakli yo'nalishda itara oladigan qilib harakatlantirishdir. O'yin robot ko'rsatilgan yo'nalishda harakatlana olishini aniqlay bilishi va quti ham harakatlanishi kerak bo'lgan har qanday holatni qayta ishlay olishi kerak. Keling, endi shu vazifani hal qilamiz.

## Tugma event-larini qayta ishlash

O'yinchi robotni to'rtta strelka tugmasi bilan boshqaradi, shuning uchun bizning event handler-imiz (hodisa ishlovchisi) ham tegishli tugma event-lariga javob bera olishi kerak:

```python
    def check_events(self):
        for event in pygame.event.get():
            if event.type == pygame.KEYDOWN:
                if event.key == pygame.K_LEFT:
                    self.move(0, -1)
                if event.key == pygame.K_RIGHT:
                    self.move(0, 1)
                if event.key == pygame.K_UP:
                    self.move(-1, 0)
                if event.key == pygame.K_DOWN:
                    self.move(1, 0)

            if event.type == pygame.QUIT:
                exit()
```

Endi o'yinchi strelka tugmasini bosganda, `move` method-i (metod) mos argument (argument) juftligi bilan chaqiriladi. Birinchi argument vertikal yo'nalishdagi harakatni, ikkinchisi esa gorizontal yo'nalishdagi harakatni o'z ichiga oladi.

## Robotni qidirish

Robotni to'g'ri harakatlantirish uchun o'yin uning joylashuvini bilishi kerak. Keling, robot joylashuvini aniqlaydigan `find_robot` method-ini qo'shamiz:

```python
    def find_robot(self ):
        for y in range(self.height):
            for x in range(self.width):
                if self.map[y][x] in [4, 6]:
                    return (y, x)
```

Method o'yin maydonidagi barcha kataklarni ko'rib chiqadi va 4 raqamini (robotning o'zi) yoki 6 raqamini (nishon katagidagi robot) o'z ichiga olgan katakning koordinatalarini qaytaradi.

G'oya shundaki, o'yinchi strelka tugmasini bosganda, avval maydon kataklarini ko'rib chiqish orqali robotning joylashuvi aniqlanadi. Bu biroz sekin va ortiqcha tuyulishi mumkin, chunki robotning joylashuvini bir-ikkita alohida variable-da (o'zgaruvchi) ham saqlashimiz mumkin edi. Bu qidiruv yondashuvining afzalligi shundaki, biz robotning joylashuvini ikki xil joyda (o'yin maydonida _va_ alohida variable-larda) saqlamaymiz, buning o'rniga faqat bitta joy (o'yin maydoni) haqida qayg'urishimiz kerak, bu esa o'yinning kompyuter xotirasidagi holatini boshqarishni osonlashtiradi.

## O'yin maydonidagi o'zgarishlar

Yuqorida biz `move` method-ini chaqirdik, lekin uni hali aslida aniqlamadik. Keling, endi buni qilamiz.

`move` method-i o'yinchi borishni istagan yo'nalishni argument sifatida qabul qiladi. Keyin u o'yin maydonini shunga mos ravishda yangilaydi yoki yurish ruxsat etilmaganini aniqlaydi va maydonni o'zgartirmasdan qoldiradi.

```python
    def move(self, move_y, move_x):
        robot_old_y, robot_old_x = self.find_robot() 
        robot_new_y = robot_old_y + move_y
        robot_new_x = robot_old_x + move_x

        if self.map[robot_new_y][robot_new_x] == 1:
            return

        if self.map[robot_new_y][robot_new_x] in [3, 5]:
            box_new_y = robot_new_y + move_y
            box_new_x = robot_new_x + move_x

            if self.map[box_new_y][box_new_x] in [1, 3, 5]:
                return

            self.map[robot_new_y][robot_new_x] -= 3
            self.map[box_new_y][box_new_x] += 3

        self.map[robot_old_y][robot_old_x] -= 4
        self.map[robot_new_y][robot_new_x] += 4
```

Method ancha ko'p turli bosqichlarga ega, shuning uchun har birini navbatma-navbat ko'rib chiqamiz:

### Robotning eski va yangi joylashuvi

```python
        robot_old_y, robot_old_x = self.find_robot() 
        robot_new_y = robot_old_y + move_y
        robot_new_x = robot_old_x + move_x
```

Avval method yurishdan oldingi robotning joriy joylashuvini topish uchun `find_robot`-ni chaqiradi. Bu `robot_old_y` va `robot_old_x` variable-larida saqlanadi.

Keyin mumkin bo'lgan yurishdan keyingi robotning yangi joylashuvi `robot_new_y` va `robot_new_x` variable-larida saqlanadi. Yangi koordinatalarni argument sifatida berilgan qiymatlarni robotning eski joylashuviga qo'shib osongina hisoblash mumkin, chunki ikkalasi ham vertikal va gorizontal qiymatlarni o'z ichiga olgan.

### Robot devorga urildimi?

```python
        if self.map[robot_new_y][robot_new_x] == 1:
            return
```

Yuqoridagi `if` operatori (statement) robot yurish natijasida devorga urilishi mumkin bo'lgan holatni hal qiladi. Esda tuting, 1 rasmlar list-idagi (ro'yxat) devor katagining o'rni edi. Bu ruxsat etilmaydi, shuning uchun method ortiqcha gapsiz shunchaki qaytadi.

### Qutini harakatlantirish

```python
        if self.map[robot_new_y][robot_new_x] in [3, 5]:
            box_new_y = robot_new_y + move_y
            box_new_x = robot_new_x + move_x

            if self.map[box_new_y][box_new_x] in [1, 3, 5]:
                return

            self.map[robot_new_y][robot_new_x] -= 3
            self.map[box_new_y][box_new_x] += 3
```

Agar robotning mumkin bo'lgan yangi joylashuvida 3 raqami (qutining o'zi) yoki 5 raqami (nishon katagidagi quti) bo'lsa, robot qutini keyingi katakka o'tkazishga harakat qiladi. Buning uchun bizga ikkita yangi variable kerak: `box_new_y` va `box_new_x`, ular qutining yurishdan keyingi joylashuvini o'z ichiga oladi.

Robotga o'xshab, quti ham 1 identifikatorli devor katagiga o'tkazilishi mumkin emas. Quti boshqa qutiga yoki ustida quti turgan nishon katagiga ham o'ta olmaydi. Agar yurish natijasida shunday bo'lsa, method yana hech qanday o'zgartirishsiz shunchaki qaytadi.

Boshqa har qanday holatda quti harakatlanishi mumkin. Qutining joriy maydon joylashuvidagi qiymat 3 ga kamaytiriladi, yangi joylashuvidagi qiymat esa 3 ga oshiriladi. `images` list-idagi elementlarning aqlli tartibi tufayli, bu ishtirok etayotgan kataklar pol katagi bo'lganda ham, nishon katagi bo'lganda ham to'g'ri ishlaydi.

### Robotni harakatlantirish

```python
        self.map[robot_old_y][robot_old_x] -= 4
        self.map[robot_new_y][robot_new_x] += 4
```

Agar method bajarilishi qaytmasdan shu nuqtaga yetgan bo'lsa, robotni ham harakatlantirish vaqti keldi. Tartib qutini harakatlantirishga o'xshaydi, lekin bu safar maydonning tegishli joylaridan ayiriladigan va qo'shiladigan qiymat 4 bo'ladi. Bu yana `images` list-idagi elementlarning aqlli tartibi orqali, yurishda pol katagi ham, nishon katagi ham ishtirok etganda maydondagi yakuniy natija to'g'ri bo'lishini ta'minlaydi.

## Refactoring?

O'yin holatini doimo faqat maydonning o'zida saqlash shu ma'noda juda qulayki, butun jarayonda doimiy ravishda faqat bitta variable ishtirok etadi, va maydon holatini oddiy qo'shish va ayirish orqali yangilash nisbatan oson.

Salbiy tomoni shundaki, o'yinning dastur kodini tushunish biroz qiyin bo'lishi mumkin. Agar ishlatilgan mantiq bilan tanish bo'lmagan kishi quyidagi kod qatorini ko'rsa, u ehtimol biroz hayron bo'lardi:

```python
            if self.map[box_new_y][box_new_x] in [1, 3, 5]:
```

Yuqoridagi kod parchasi maydondagi kataklarni ifodalash uchun _magic numbers_-dan (sehrli sonlar) foydalanadi. Kodni o'qigan har kim 1 devorni, 3 qutini va 5 nishon katagidagi qutini bildirishini bilishi kerak.

Aqlli ayirish va qo'shishni o'z ichiga olgan qatorlar yanada hayratlanarli ko'rinardi:

```python
            self.map[robot_new_y][robot_new_x] -= 3
```

3 raqami hozirgina qutini bildirgan edi, endi esa u maydondagi katak qiymatidan ayirilmoqda. Bu bizning raqamlash sxemamiz kontekstida ishlaydi, chunki u qutini (3) oddiy pol katagiga (0), yoki qutili nishon katagini (5) bo'sh nishon katagiga (2) aylantiradi, lekin buni tushunish uchun ishlatilgan raqamlash sxemasi bilan dastlabki tanishuv kerak.

Biz amalga oshirishimizni _refactoring_ (kodni qayta tuzish) qilib, kodni o'qigan har bir kishiga osonlashtirishimiz mumkin edi. Bu kodning tuzilishi va o'qilishini yaxshilashni anglatadi. Buning bir usuli 0 dan 6 gacha bo'lgan raqamlar o'rniga kataklarning nomlaridan foydalanish bo'lardi, garchi bu hali ham maydonning yaxlitligini saqlagan holda raqamlarni nima uchun va qanday qo'shish va ayirish mumkinligini tushuntirmasa ham. 

Dastur kodini haqiqatan tushunarli qilish uchun ehtimol ancha chuqurroq o'zgartiruvchi refactoring kerak bo'lardi. Masalan, biz o'yin xaritasining tuzilishini bir joyda saqlab, robot va qutilarning joylashuvini boshqa alohida ma'lumotlar tuzilmasida saqlashimiz mumkin edi. _Bunisining_ salbiy tomoni shundaki, bu ehtimol ancha ko'proq kodga olib kelardi va o'yinning ichki tuzilishi ancha murakkablashardi.

Refactoring va kod sifati keyingi ba'zi kurslarning mavzusi, masalan, _Software Development Methods_ va _Software Engineering_ kurslari.
