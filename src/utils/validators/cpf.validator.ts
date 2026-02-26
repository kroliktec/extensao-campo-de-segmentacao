export const validateCpf = (value: string): boolean => {
  const cpf = value.replace(/\D/g, "");

  if (
    !cpf ||
    cpf.length !== 11 ||
    cpf === cpf[0].repeat(cpf.length) ||
    cpf.split("").every((digit) => digit === cpf[0])
  ) {
    return false;
  }

  const digits = cpf.split("").map(Number);

  let sum = digits
    .slice(0, 9)
    .reduce((acc, digit, index) => acc + digit * (10 - index), 0);
  let remainder = (sum * 10) % 11;
  const firstVerifierDigit = remainder === 10 ? 0 : remainder;

  if (firstVerifierDigit !== digits[9]) {
    return false;
  }

  sum = digits
    .slice(0, 10)
    .reduce((acc, digit, index) => acc + digit * (11 - index), 0);
  remainder = (sum * 10) % 11;
  const secondVerifierDigit = remainder === 10 ? 0 : remainder;
  return secondVerifierDigit === digits[10];
};
