import LOCAL_STORAGE from "../../storage-keys/local.json";
import Color from "./color/color.svelte";
import SidebarWidth from "./sidebar-width/sidebarWidth.svelte";
import Theme from "./theme/theme.svelte";

const showSettingsStorage =
  localStorage.getItem(LOCAL_STORAGE.APP_BOARD.SHOW_SETTINGS) || "true";

const showSettings = showSettingsStorage === "true";

export default class AppBoard {
  showSettings: boolean = $state(showSettings);
  theme: Theme = new Theme();
  color: Color = new Color();
  sidebarWidth: SidebarWidth = new SidebarWidth();

  saveShowSettingsToStorage() {
    localStorage.setItem(
      LOCAL_STORAGE.APP_BOARD.SHOW_SETTINGS,
      this.showSettings.toString(),
    );
  }
}
