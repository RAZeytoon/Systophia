// منوی کناری در صفحه‌ی باریک به دکمه‌ی نوار بالا تبدیل می‌شود: ستون راست (اکسپلورر و فهرست مطالب) کشو می‌شود.
document.addEventListener("nav", () => {
  const btn = document.querySelector<HTMLButtonElement>(".topbar-menu-btn")
  if (!btn) return
  const root = document.body

  const setOpen = (open: boolean) => {
    root.classList.toggle("menu-open", open)
    btn.setAttribute("aria-expanded", String(open))
  }
  setOpen(false)

  // اکسپلورر: پوشه‌های مسیر صفحه‌ی جاری باز و خود صفحه مشخص می‌شود (مثل فهرست فصل‌ها)
  const syncExplorer = () => {
  const slug = document.body.dataset.slug ?? ""
  const current = [...document.querySelectorAll<HTMLAnchorElement>(".explorer a[data-for]")].find(
    (a) => a.getAttribute("data-for") === slug,
  )
  if (current) {
    current.classList.add("is-current")
    let el: HTMLElement | null = current
    while (el) {
      if (el.classList?.contains("folder-outer")) el.classList.add("open")
      el = el.parentElement
    }
    current.scrollIntoView({ block: "nearest" })
  }
  }
  // اکسپلورر خودش بعد از nav حالت ذخیره‌شده را برمی‌گرداند؛ بعد از آن اعمال می‌کنیم
  const timer = window.setTimeout(syncExplorer, 60)
  window.addCleanup(() => window.clearTimeout(timer))

  const toggle = () => setOpen(!root.classList.contains("menu-open"))
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false)
  }
  const onClick = (e: MouseEvent) => {
    const t = e.target as HTMLElement
    if (!root.classList.contains("menu-open")) return
    // کلیک روی پس‌زمینه‌ی تیره یا روی یک پیوند داخل کشو آن را می‌بندد
    if (t.closest(".sidebar.right a") || t.classList.contains("menu-scrim")) setOpen(false)
  }
  const onResize = () => {
    if (window.innerWidth > 1180) setOpen(false)
  }

  btn.addEventListener("click", toggle)
  document.addEventListener("keydown", onKey)
  document.addEventListener("click", onClick)
  window.addEventListener("resize", onResize)
  window.addCleanup(() => {
    btn.removeEventListener("click", toggle)
    document.removeEventListener("keydown", onKey)
    document.removeEventListener("click", onClick)
    window.removeEventListener("resize", onResize)
    setOpen(false)
  })
})
