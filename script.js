const root = document.querySelector('#root')

let slider = 0

const images = [
"https://artworld.ru/images/cms/content/catalog2/kartina_v_interier_pejzazh_maslom_v_lesnoj_tishi_ki200106.jpg",
"https://ar.culture.ru/attachments/attachment/preview/5d318a999679aa1b2cd218f6-preview.jpg",
"https://avatarko.ru/img/kartinka/33/multfilm_lyagushka_32117.jpg",
"https://fotogora.ru/img/blog/big/2019/12/3/15987.jpg",
"https://artworld.ru/images/cms/content/catalog2/kartina_v_interier_pejzazh_maslom_rannej_vesnoj_v_lesu_ki200102.jpg",
];

const frame = document.createElement('div') //общий контейнер
const cards = document.createElement('div') //родитель эл-тов
const triggers  = document.createElement('div') 
const left_button = document.createElement('button')
const right_button = document.createElement('button')

frame.classList.add('frame')
cards.classList.add('cards')
triggers.classList.add('triggers')

left_button.innerText = "<"
right_button.innerText = ">"

triggers.append(left_button,right_button)
// frame.append(triggers)

images.forEach((item) => {
    const card = document.createElement('div')
    card.classList.add('card')
    card.style.backgroundImage = `url("${item}")`
    cards.append(card)
})

frame.append(cards,triggers)
root.append(frame)

const updatedActiveRounds = () => {
    const rounds = frame.querySelector('.rounds')
    if(!rounds) return //если rounds не получен, то ф-я заканчивает своё выполнение
    const buttons = rounds.children
    Array.from(buttons).forEach((item,index) => {
        if(index === slider) {
            item.classList.add('active')
        }else{
            item.classList.remove('active')
        }
    })
}

const createRounds = () => {
   const rounds = document.createElement('div')
   rounds.classList.add('rounds')
   
   images.forEach((item,index) => {
    const button = document.createElement('button')
    if(index === 0){
        button.classList.add('active')
    }
    rounds.append(button)

    button.addEventListener('click', () => {
        slider = index
        cards.style.left = `${-1 * slider * 500}px`

        updatedActiveRounds()
   })
})
   frame.append(rounds)
}
createRounds()

left_button.addEventListener('click', () => {
    if (slider !==0){ //поменять условие 
        slider--
        cards.style.left = `${-1 * slider * 500}px`
        updatedActiveRounds()
    }
})
right_button.addEventListener('click', () => {
    if (slider < images.length -1){ //
        slider++
        cards.style.left = `${-1 * slider * 500}px`
        updatedActiveRounds()
    }
})
