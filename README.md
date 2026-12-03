# Python dasturlash kursi: o'zbekcha tarjima

Bu repozitoriy University of Helsinki (Xelsinki universiteti) / MOOC.fi tomonidan yaratilgan "Python Programming" (Python dasturlash) kursi materialining notijorat, faqat ta'limiy maqsaddagi o'zbekcha tarjimasini o'z ichiga oladi.

* Asl kurs: https://programming-26.mooc.fi
* Asl manba kodi: https://github.com/rage/programming-26
* Tarjima sayti: https://uchqunusmonov.github.io/programming-26/

Asl kontentning litsenziya shartlari, ya'ni MOOC.fi ko'rsatgan [Creative Commons BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) litsenziyasi, ushbu tarjimaga ham tatbiq etiladi. Tarjimadan tijorat maqsadlarida foydalanish mumkin emas.

Tarjima qoidalari: kod va dasturlash atamalari tarjima qilinmaydi. Atama har bir sahifada birinchi marta uchraganda inglizcha yoziladi va qavs ichida o'zbekcha ekvivalenti beriladi, masalan "variable (o'zgaruvchi)". Hozircha sayt faqat o'qish uchun mo'ljallangan: testlar, tizimga kirish va mashqlarni yuborish keyinroq qo'shiladi.

### Deploy qanday ishlaydi

`main` branch-ga har bir push (yoki Actions sahifasidan qo'lda `workflow_dispatch`) `.github/workflows/main.yml` workflow-ini ishga tushiradi. U Node 16 bilan `npm ci --legacy-peer-deps` va `npx gatsby build --prefix-paths` buyruqlarini bajaradi (`gatsby-config.js` dagi `pathPrefix` qiymati `/programming-26`), so'ng `public/` papkasini rasmiy `actions/upload-pages-artifact` va `actions/deploy-pages` action-lari orqali GitHub Pages-ga joylaydi. Repozitoriy sozlamalarida Pages manbai "GitHub Actions" bo'lishi kerak.

Mahalliy tekshirish:

```sh
npm ci --legacy-peer-deps
npx gatsby build --prefix-paths
npx gatsby serve --prefix-paths   # http://localhost:9000/programming-26/
```

# Material template

This repository contains both the source code of this course's webpage and the source for the content of the course. The content is located in the `data` folder and everything else is for the website.

## Contributing to the content

If you spot a mistake, feel free to open an issue in this repo after consulting with the course assistants.

If you'd help us making the correction, you can open a pull request with your proposed changes. You may find these resources helpful for doing this:

* [About pull requests](https://help.github.com/en/github/collaborating-with-issues-and-pull-requests/about-pull-requests)
* [Markdown tutorial](https://commonmark.org/help/tutorial/)
* [Markdown specification](https://spec.commonmark.org/current/)

## Development environment

Below are instructions on how to setup a development environment on your own machine. These instructions are only relevant to you if you wish to chage how the course's website works or looks like. If you don't know how to program or only wish to contribute to the content of the course, please skip this section.

Requirements: recent Node

```sh
npm ci
npm run develop
```

Content is in the `data` folder.

Custom markdown components are located in `src/partials`

If you want to use local, unpublished version of moocfi-quizzes for testing, run `./use-local-quizzes.sh` before running the application.
If your configuration differs from the default, add the path to the moocfi-quizzes as the first argument to the script.
An illustration of the default configuration:

```
  (parent directory)
  /                \ 
(this repo)      [quizzes](https://github.com/rage/quizzes)
                      |
                  packages
                      |
                  moocfi-quizzes
```

Sometimes when making certain type of changes to the queries, you may wish to restart Gatsby automatically each time the development server exits. To accomplish this you can run the script: `./develop-loop.sh`.

## Authors

Material template created by [Henrik Nygren](https://github.com/nygrenh) and [Antti Leinonen](https://github.com/Redande).

# License

## Material template

Copyright 2018 [Henrik Nygren](https://github.com/nygrenh), [Antti Leinonen](https://github.com/Redande), and the [Agile Education Research group](https://www.helsinki.fi/en/researchgroups/data-driven-education).

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this project except in compliance with the License. You may obtain a copy of the License at

http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

## Course material

The course material is licensed under a [Creative Commons BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed) license.
