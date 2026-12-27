// The "copy the install line" buttons. Without JavaScript the line can still be selected.
for (const button of document.querySelectorAll('[data-copy]')) {
  const label = button.textContent
  button.addEventListener('click', async () => {
    const line = document.getElementById('prompt')
    try {
      await navigator.clipboard.writeText(line.textContent)
      button.textContent = button.dataset.done
      setTimeout(() => { button.textContent = label }, 2000)
    } catch {
      line.scrollIntoView({ block: 'center' })
      getSelection().selectAllChildren(line)
    }
  })
}
