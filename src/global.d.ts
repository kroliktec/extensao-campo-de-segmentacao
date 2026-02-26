import { Channel } from "./api/wl-client/types/channel-info";
import { UserWLClientInfo } from "./api/wl-client/types/user-info.type";

export {};

export interface AttendanceEvents {
  onOpenAttendance?: (attendance: Attendance) => void;
  onFocusAttendance?: (attendance: Attendance) => void;
  onCloseAttendance?: (attendance: Attendance) => void;
  onOpenHistoricAttendance?: (attendance: Attendance) => void;
  onCloseHistoricAttendance?: (attendance: Attendance) => void;
  onChatPage?: () => void;
  onHistoricPage?: () => void;
}

export interface NavbarElement {
  id: string;
  icon_url?: string;
  text?: string;
  type: "group" | "item";
  parentId?: string;
  callback?: () => void;
}

declare global {
  interface Window {
    WlExtension?: {
      initialize: (params: {
        events?: AttendanceEvents;
        navbar?: NavbarElement[];
      }) => void;
      getInfoUser: () => Promise<UserWLClientInfo>;
      getInfoChannels: () => Promise<Channel[]>;
      confirmDialog: (params: {
        title: string;
        text: string;
        callback: (confirm: boolean) => void;
      }) => Promise<void>;
      openPage: ({ url: string }) => void;
    };
    __wlExtensionInitialized?: boolean;
  }
}
