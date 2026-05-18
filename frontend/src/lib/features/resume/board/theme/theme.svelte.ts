const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

export default class Theme {
  darkTheme: boolean = $state(false);

  key: string = $state("");

  load(key: string) {
    const darkTheme = localStorage.getItem(key);

    this.darkTheme =
      darkTheme !== null ? darkTheme === "true" : prefersDarkScheme.matches;

    this.key = key;
  }

  changeTheme() {
    this.darkTheme = !this.darkTheme;

    localStorage.setItem(this.key, this.darkTheme.toString());

    this.setThemeAttribute();
  }

  setThemeAttribute() {
    document.documentElement.setAttribute(
      "data-theme",
      this.darkTheme ? "dark" : "light",
    );
  }
}
