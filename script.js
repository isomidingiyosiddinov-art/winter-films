
const parent = document.getElementById('parent')
const next = document.getElementById('next')
const prev = document.getElementById('prev')
const number = document.getElementById('number')

const films = [
    {
        title: 'Home Alone',
        year: '1990',
        genre: 'Comedy / Family',
        image: 'https://image.tmdb.org/t/p/w500/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg',
        about: 'Kevin is accidentally left home alone during Christmas. He must protect his house from two burglars.',
        why: 'It is funny, exciting and full of Christmas atmosphere.'
    },
    {
        title: 'Harry Potter',
        year: '2001',
        genre: 'Fantasy / Adventure',
        image: 'https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg',
        about: 'Harry discovers that he is a wizard and starts studying at Hogwarts School.',
        why: 'It has magic, friendship and an amazing winter atmosphere.'
    },
    {
        title: 'Spider-Man: No Way Home',
        year: '2021',
        genre: 'Action / Superhero',
        image: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
        about: 'Peter Parker asks Doctor Strange for help, but a spell creates unexpected problems.',
        why: 'It is full of action, surprises and exciting moments.'
    },
    {
        title: 'Frozen',
        year: '2013',
        genre: 'Animation / Musical',
        image: 'https://image.tmdb.org/t/p/w500/itAKcobTYGpYT8Phwjd8c9hleTo.jpg',
        about: 'Anna goes on a journey to find her sister Elsa, who has magical ice powers.',
        why: 'It has beautiful snowy scenes, great songs and a story about family.'
    },
    {
        title: 'The Grinch',
        year: '2018',
        genre: 'Animation / Comedy',
        image: 'https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blt68d2ccae97df7244/695ec53798e97ec77f2ecf50/IlluminationPresentsDrSeussTheGrinch_Digital_Poster_2000x3000.jpg',
        about: 'The Grinch plans to steal Christmas from the people of Whoville.',
        why: 'It is funny, colourful and perfect for Christmas holidays.'
    }
]

const slides = [
    {
        cover: true
    },
    ...films.map(film => film),
    {
        ending: true
    }
]

let current = 0

function showSlide() {
    parent.innerHTML = ''

    let slide = document.createElement('div')
    slide.className = 'slide active'

    if (slides[current].cover) {
        slide.innerHTML = `
            <h1>5 FILMS TO WATCH</h1>
            <h2>IN WINTER HOLIDAYS ❄</h2>
            <p>Enjoy your winter break with these amazing movies!</p>
            <h3>🎬 Let's get started!</h3>
        `
    }
    else if (slides[current].ending) {
        slide.innerHTML = `
            <h1>THANK YOU!</h1>
            <h2>MY TEACHER SAID ONLY 5 FILMS!</h2>
            <p>I"m NO FREE PROGRAMMER</p>
        `
    }
    else {
        let film = slides[current]

        slide.innerHTML = `
            <h1>${film.title}</h1>
            <h2>${film.year} | ${film.genre}</h2>

            <div class="slide-content">
                <img src="${film.image}" alt="${film.title} poster">

                <div class="description">
                    <h3>WHAT IS IT ABOUT?</h3>
                    <p>${film.about}</p>

                    <h3>WHY WATCH IT?</h3>
                    <p>${film.why}</p>
                </div>
            </div>
        `
    }

    parent.appendChild(slide)

    number.innerHTML =
        `0${current + 1} / 07`

    prev.disabled = current === 0
    next.disabled = current === slides.length - 1
}

next.addEventListener('click', function () {
    if (current < slides.length - 1) {
        current++
        showSlide()
    }
})

prev.addEventListener('click', function () {
    if (current > 0) {
        current--
        showSlide()
    }
})

document.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight' && current < 6) {
        current++
        showSlide()
    }

    if (event.key === 'ArrowLeft' && current > 0) {
        current--
        showSlide()
    }
})

showSlide()

