// Scroll to a section on the home page, navigating there first if needed.
export function goToSection(navigate, pathname, id) {
  if (pathname === "/") {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    window.history.replaceState(null, "", id === "home" ? "/" : `/#${id}`)
  } else {
    navigate(id === "home" ? "/" : `/#${id}`)
  }
}

export const openPalette = () => window.dispatchEvent(new Event("open-palette"))
