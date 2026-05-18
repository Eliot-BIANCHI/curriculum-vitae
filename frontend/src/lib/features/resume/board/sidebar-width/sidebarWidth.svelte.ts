export const MIN_WIDTH = 20;
export const MAX_WIDTH = 40;

const rootWidth = window
  .getComputedStyle(document.documentElement)
  .getPropertyValue("--sidebar-width");

export default class SidebarWidth {
  current: number = $state(0);

  key: string = $state("");

  load(key: string) {
    const current = localStorage.getItem(key);

    this.current =
      current !== null ? parseInt(current) : parseInt(rootWidth.slice(0, 2));

    this.setThemeAttribute();

    this.key = key;
  }

  decreaseWidth() {
    if (this.current === MIN_WIDTH) return;
    this.current--;
    this.changeWidth();
  }

  increaseWidth() {
    if (this.current === MAX_WIDTH) return;
    this.current++;
    this.changeWidth();
  }

  changeWidth() {
    localStorage.setItem(this.key, this.current.toString());

    this.setThemeAttribute();
  }

  setThemeAttribute() {
    document.documentElement.style.setProperty(
      "--sidebar-width",
      `${this.current}%`,
    );
  }
}
