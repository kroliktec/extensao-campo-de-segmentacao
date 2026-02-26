export const formatCpfCnpj = (value: string, documentType: string): string => {
  if (!value) {
    return "";
  }

  const cleanedValue = value.replace(/\D/g, ""); // Remove caracteres não numéricos

  if (documentType === "CPF") {
    if (cleanedValue.length > 11) {
      return cleanedValue
        .slice(0, 11)
        .replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
    }
    return cleanedValue.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  } else if (documentType === "CNPJ") {
    if (cleanedValue.length > 14) {
      return cleanedValue
        .slice(0, 14)
        .replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
    }
    return cleanedValue.replace(
      /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/,
      "$1.$2.$3/$4-$5"
    );
  }

  return cleanedValue;
};
