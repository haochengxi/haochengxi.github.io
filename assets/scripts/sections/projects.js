// Keep filtered cards in normal grid flow so every row stays aligned.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.research-section').forEach((section) => {
    const buttons = section.querySelectorAll('.research-filters button')
    const cards = section.querySelectorAll('[data-category]')

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter
        cards.forEach((card) => {
          const categories = card.dataset.category.split(',')
          card.hidden = filter !== 'all' && !categories.includes(filter)
        })
        section.querySelectorAll('.publication-year').forEach((group) => {
          group.hidden = !group.querySelector('[data-category]:not([hidden])')
        })
        buttons.forEach((control) => {
          const selected = control === button
          control.classList.toggle('active', selected)
          control.setAttribute('aria-pressed', String(selected))
        })
      })
    })
  })
})
