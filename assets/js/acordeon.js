const acordeonTriggers = document.querySelectorAll('.acordeon .trigger')

acordeonTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
        const acordion = trigger.parentElement
        acordion.classList.toggle('open')
    })
})