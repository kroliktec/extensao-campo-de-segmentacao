export function formatTimeDifference(dateString: string) {
  const now = new Date();
  const dateUTC = new Date(dateString + "Z");
  const differenceInSeconds = Math.floor(
    (now.getTime() - dateUTC.getTime()) / 1000
  );
  if (differenceInSeconds < 60) {
    return `${differenceInSeconds} seg`;
  } else if (differenceInSeconds < 3600) {
    const differenceInMinutes = Math.floor(differenceInSeconds / 60);
    return `${differenceInMinutes} min`;
  } else if (differenceInSeconds < 86400) {
    const differenceInHours = Math.floor(differenceInSeconds / 3600);
    return `${differenceInHours} h`;
  } else if (differenceInSeconds < 604800) {
    const differenceInDays = Math.floor(differenceInSeconds / 86400);
    return `${differenceInDays} d`;
  } else if (differenceInSeconds < 2592000) {
    const differenceInWeeks = Math.floor(differenceInSeconds / 604800);
    return `${differenceInWeeks} sem`;
  } else if (differenceInSeconds < 31536000) {
    const differenceInMonths = Math.floor(differenceInSeconds / 2592000);
    return `${differenceInMonths} mes`;
  } else {
    const differenceInYears = Math.floor(differenceInSeconds / 31536000);
    return `${differenceInYears} ano`;
  }
}
