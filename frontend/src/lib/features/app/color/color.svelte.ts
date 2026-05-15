import LOCAL_STORAGE from "../../../storage-keys/local.json";

export const COLORS = [
  "#4ebc4e",
  "#cc0000",
  "#4d4dff",
  "#aa00d4",
  "#ffac1c",
  "#954535",
];

export default class Color {
  current: string = $state(
    localStorage.getItem(LOCAL_STORAGE.APP_BOARD.COLOR) || COLORS[0],
  );

  changeCurrent(newColor: string) {
    this.current = newColor;

    localStorage.setItem(LOCAL_STORAGE.APP_BOARD.COLOR, newColor);

    this.setThemeAttribute();
  }

  setThemeAttribute() {
    document.documentElement.style.setProperty("--app-color", this.current);
  }
}
