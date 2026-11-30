try {
  const theme = localStorage.getItem('ar-theme')
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme
} catch {
  // Use the system theme when browser storage is unavailable.
}
