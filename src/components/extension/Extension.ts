
export interface Attendance {
  atendimentoId: string;
  clienteId: string;
  canalId: string;
  clienteName: string;
  contato: { id: string }
  // Adicione os campos que o cliente manda
}

let currentAttendanceId: string | null = null;

export const initializeExtension = (
  setAttendance: (attendance: Attendance | null) => void,
) => {
  // Evita chamar initialize mais de uma vez
  if (window.__wlExtensionInitialized) {
    return;
  }

  window.__wlExtensionInitialized = true;

  const handleAttendanceUpdate = (newAttendance: Attendance) => {
    // Só atualiza se for um atendimento diferente
    if (currentAttendanceId !== newAttendance.atendimentoId) {
      currentAttendanceId = newAttendance.atendimentoId;
      setAttendance(newAttendance);
    }
  };

  const handleAttendanceClose = () => {
    currentAttendanceId = null;
    setAttendance(null);
  };

  return window.WlExtension!.initialize({
    events: {
      onOpenAttendance: handleAttendanceUpdate,
      onFocusAttendance: handleAttendanceUpdate,
      onCloseAttendance: handleAttendanceClose,
      onOpenHistoricAttendance: handleAttendanceUpdate,
      onCloseHistoricAttendance: handleAttendanceClose,
      onChatPage: () => {
        // console.log("Chat page");
      },
      onHistoricPage: () => {
        // console.log("Historic page");
      },
    },
  });
};

export default initializeExtension;
