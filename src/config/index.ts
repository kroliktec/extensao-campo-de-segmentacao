// Arquivo de configuração centralizado
// Todas as variáveis de ambiente são usadas aqui

export const appConfig = {
  tintimTokenVariableKey:
    import.meta.env.VITE_CHATLABEL_TOKEN_KEY || "user.goalfy.token",

  tintimApiUrl:
    import.meta.env.VITE_TINTIM_API_URL || "https://s.tintim.app/api/v1",
} as const;
