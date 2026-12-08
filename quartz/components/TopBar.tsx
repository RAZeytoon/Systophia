import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

// @ts-ignore
import script from "./scripts/topbar.inline"

interface Options {
  // کنترل‌هایی که کنار دکمه‌ی منو در نوار بالا می‌نشینند (جست‌وجو، زبان، حالت تاریک)
  items: QuartzComponent[]
}

export default ((opts?: Partial<Options>) => {
  const items = opts?.items ?? []

  const TopBar: QuartzComponent = (props: QuartzComponentProps) => {
    const { fileData, cfg } = props
    const isEn = cfg.locale?.startsWith("en")
    const root = pathToRoot(fileData.slug!)
    const home = isEn ? "Contents" : "فهرست"
    const menu = isEn ? "Open menu and table of contents" : "باز کردن منو و فهرست مطالب"

    return (
      <div class="topbar" role="banner">
        <div class="topbar-inner">
          <a class="topbar-brand" href={root}>
            <img class="site-logo" src={`${root}/static/logo.svg`} alt="" width="28" height="28" />
            {cfg.pageTitle}
          </a>
          <a class="topbar-home" href={root}>
            {home}
          </a>
          <div class="topbar-controls">
            {items.map((Item) => (
              <Item {...props} />
            ))}
            <button type="button" class="topbar-menu-btn" aria-label={menu} aria-expanded="false">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none" />
              </svg>
            </button>
          </div>
        </div>
        <div class="menu-scrim" aria-hidden="true"></div>
      </div>
    )
  }

  // کامپوننت‌های داخلی را خود Quartz نمی‌بیند؛ استایل و اسکریپتشان را اینجا به ارث می‌بریم
  TopBar.css = items.map((i) => i.css ?? "").join("\n")
  TopBar.beforeDOMLoaded = items.map((i) => i.beforeDOMLoaded ?? "").join("\n") + (script ? "" : "")
  TopBar.afterDOMLoaded = [...items.map((i) => i.afterDOMLoaded ?? ""), script].join("\n")
  return TopBar
}) satisfies QuartzComponentConstructor
