import { openPage } from "../api/wl-client/wl.utils";
import { hostpath } from "../main";

export const navigateTo = (route: string) => {
  const fullUrl = window.location.origin + hostpath + route;
  openPage(fullUrl);
};
