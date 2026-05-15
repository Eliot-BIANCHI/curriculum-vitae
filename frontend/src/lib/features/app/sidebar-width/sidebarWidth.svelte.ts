import LOCAL_STORAGE from "../../../storage-keys/local.json";

export const MIN_WIDTH = 20;
export const MAX_WIDTH = 40;

const sidebarWidthStorage = localStorage.getItem(
  LOCAL_STORAGE.APP_BOARD.SIDEBAR_WIDTH,
);

const rootWidth = window
  .getComputedStyle(document.documentElement)
  .getPropertyValue("--sidebar-width");

export default class SidebarWidth {
  current: number = $state(
    sidebarWidthStorage !== null
      ? parseInt(sidebarWidthStorage)
      : parseInt(rootWidth.slice(0, 2)),
  );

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
    document.documentElement.style.setProperty(
      "--sidebar-width",
      `${this.current}%`,
    );

    localStorage.setItem(
      LOCAL_STORAGE.APP_BOARD.SIDEBAR_WIDTH,
      this.current.toString(),
    );
  }
}
