export function formatCount(count) {
  return `${count} ${count > 1 ? "vérifications" : "vérification"}`
}

export function bindCheckCounter(button, output) {
  let count = 0
  output.textContent = formatCount(count)

  button.addEventListener("click", () => {
    count += 1
    output.textContent = formatCount(count)
  })
}
