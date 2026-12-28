// Smooth scroll with Lenis defaults. Off with prefers-reduced-motion; without JS the page scrolls natively.
(function () {
  if (!window.Lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const lenis = new window.Lenis({ autoRaf: true })
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = event.target.closest('a[href^="#"]')
    const target = anchor && document.getElementById(anchor.hash.slice(1))
    if (!target) return
    // From the keyboard the browser follows the link itself, so the next Tab continues in that section.
    // A scroll that is still moving stops first, or it would pull the page back.
    if (event.detail === 0) return lenis.scrollTo(window.scrollY, { immediate: true, force: true })
    event.preventDefault()
    lenis.scrollTo(target) // respects scroll-margin-top, which clears the fixed bar
    history.pushState(null, '', anchor.hash)
  })
})()
