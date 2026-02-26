export const validateCnpj = (value: string): boolean => {
  const cnpj = value.replace(/\D/g, "");
  if (
    !cnpj ||
    cnpj.length !== 14 ||
    cnpj === "00000000000000" ||
    cnpj.split("").every((digit) => digit === cnpj[0])
  ) {
    return false;
  }

  const digits = cnpj.split("").map(Number);
  const multipliers1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const multipliers2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  const sum1 = digits
    .slice(0, 12)
    .reduce((acc, digit, index) => acc + digit * multipliers1[index], 0);
  const remainder1 = sum1 % 11;
  const firstVerifierDigit = remainder1 < 2 ? 0 : 11 - remainder1;

  if (firstVerifierDigit !== digits[12]) {
    return false;
  }

  const sum2 = digits
    .slice(0, 13)
    .reduce((acc, digit, index) => acc + digit * multipliers2[index], 0);
  const remainder2 = sum2 % 11;
  const secondVerifierDigit = remainder2 < 2 ? 0 : 11 - remainder2;

  return secondVerifierDigit === digits[13];
};
