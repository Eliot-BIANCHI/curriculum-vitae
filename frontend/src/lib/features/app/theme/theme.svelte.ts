import LOCAL_STORAGE from "../../../storage-keys/local.json";

const darkThemeStorage = localStorage.getItem(
  LOCAL_STORAGE.APP_BOARD.DARK_THEME,
);

const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

export default class Theme {
  darkTheme: boolean = $state(
    darkThemeStorage !== null
      ? darkThemeStorage === "true"
      : prefersDarkScheme.matches,
  );

  changeTheme() {
    this.darkTheme = !this.darkTheme;

    localStorage.setItem(
      LOCAL_STORAGE.APP_BOARD.DARK_THEME,
      this.darkTheme.toString(),
    );

    this.setThemeAttribute();
  }

  setThemeAttribute() {
    document.documentElement.setAttribute(
      "data-theme",
      this.darkTheme ? "dark" : "light",
    );
  }
}
