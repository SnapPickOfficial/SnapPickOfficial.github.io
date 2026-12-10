// Progressive-enhancement responsive popover navbar
const header = document.querySelector(".site-header");
const inner = header?.querySelector(".header-inner");
const menu = document.getElementById("site-menu");

if (header && inner && menu) {
  let lastWideWidth = 0;

  const updateNavLayout = () => {
    const wasWide = header.classList.contains("is-wide");
    if (!wasWide && header.clientWidth <= lastWideWidth) {
      return;
    }

    const wasOpen = !wasWide && menu.matches(":popover-open");
    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    menu.removeAttribute("popover");

    const fits = inner.scrollWidth <= inner.clientWidth;

    if (fits) {
      lastWideWidth = header.clientWidth;
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && typeof menu.showPopover === "function") {
        menu.showPopover();
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  };

  const ro = new ResizeObserver(updateNavLayout);
  ro.observe(header);
  ro.observe(menu);
  updateNavLayout();
}
