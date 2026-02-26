export const formatPhoneNumber = (value: string): string => {
  if (!value) {
    return "";
  }

  const cleanedValue = value.replace(/\D/g, "");
  const length = cleanedValue.length;

  if (length === 0) {
    return "";
  }

  if (cleanedValue.startsWith("55")) {
    if (length <= 2) {
      return "+55";
    }
    const ddd = cleanedValue.slice(2, 4);
    const rest = cleanedValue.slice(4);
    const restLength = rest.length;

    if (restLength <= 4) {
      return `+55 (${ddd}) ${rest}`;
    }
    if (restLength === 5 && rest[0] === "9") {
      return `+55 (${ddd}) 9${rest.slice(1)}`;
    }
    if (restLength === 8 && rest[0] === "9") {
      return `+55 (${ddd}) 9${rest.slice(1, 5)}-${rest.slice(5, 9)}`;
    }
    if (restLength === 8) {
      return `+55 (${ddd}) ${rest.slice(0, 4)}-${rest.slice(4, 8)}`;
    }
    if (restLength > 8 && rest[0] === "9") {
      return `+55 (${ddd}) 9${rest.slice(1, 5)}-${rest.slice(5, 9)}`;
    }
    return `+55 (${ddd}) ${rest}`;
  }

  if (cleanedValue.startsWith("+")) {
    if (length <= 1) {
      return "+";
    }
    if (length <= 3) {
      return `+${cleanedValue.slice(1)}`;
    }
    if (length <= 7) {
      return `+${cleanedValue.slice(1, 3)} ${cleanedValue.slice(3)}`;
    }
    return `+${cleanedValue.slice(1, 3)} ${cleanedValue.slice(
      3,
      8
    )}-${cleanedValue.slice(8, 12)}`;
  }

  if (length <= 2) {
    return `(${cleanedValue})`;
  }
  if (length <= 7) {
    return `(${cleanedValue.slice(0, 2)}) ${cleanedValue.slice(2)}`;
  }
  return `(${cleanedValue.slice(0, 2)}) ${cleanedValue.slice(
    2,
    7
  )}-${cleanedValue.slice(7, 11)}`;
};
