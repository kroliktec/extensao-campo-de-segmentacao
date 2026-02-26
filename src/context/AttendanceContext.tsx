import { createContext, ReactNode, useContext, useState } from "react";
import { Attendance } from "../components/extension/Extension";

interface AttendanceContextType {
  attendance: Attendance | null;
  setAttendance: (attendance: Attendance | null) => void;
  isOpen: boolean;
}

const AttendanceCtx = createContext<AttendanceContextType | undefined>(
  undefined,
);

export const AttendanceProvider = ({ children }: { children: ReactNode }) => {
  const [attendance, setAttendance] = useState<Attendance | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const value = {
    attendance,
    setAttendance: (att: Attendance | null) => {
      setAttendance(att);
      setIsOpen(att !== null);
    },
    isOpen,
  };

  return (
    <AttendanceCtx.Provider value={value}>{children}</AttendanceCtx.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAttendance = () => {
  const context = useContext(AttendanceCtx);
  if (!context) {
    throw new Error(
      "useAttendance deve ser usado dentro de AttendanceProvider",
    );
  }
  return context;
};
