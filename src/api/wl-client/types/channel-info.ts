export type Channel = {
  descricao: string;
  status: "CONNECTED" | "REGISTERED" | "OFFLINE";
  canalId: string;
  identificador: string;
  number: string;
  ddi?: string;
  organizacao: string;
  type: number;
  organizacaoId: string;
  curVersion: string;
  curOrlastServerInfo: string;
  needsUpdate: boolean;
  lastUpdate: string;
};
