import { retrieveString } from "../../../field.svelte";

export const COLORS = [
  "#4ebc4e",
  "#e62020",
  "#4169e1",
  "#aa00d4",
  "#ffac1c",
  "#814141",
];

export default class Color {
  current: string = $state("");

  key: string = $state("");

  load(key: string) {
    this.current = retrieveString(key, COLORS[0]);

    this.setThemeAttribute();

    this.key = key;
  }

  changeCurrent(newColor: string) {
    this.current = newColor;

    localStorage.setItem(this.key, newColor);

    this.setThemeAttribute();
  }

  setThemeAttribute() {
    document.documentElement.style.setProperty("--app-color", this.current);
  }
}
