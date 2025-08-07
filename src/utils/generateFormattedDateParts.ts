export function generateFormattedDateParts(dateString: string) {
  
  
  // Parse date in format "DD.MM.YYYY HH:mm"
  const [datePart, timePart] = dateString.split(' ');
  const [day, month, year] = datePart.split('.');
  const [hours, minutes] = timePart.split(':');
  
  const date = new Date(
    parseInt(year),
    parseInt(month) - 1, // Month is 0-indexed
    parseInt(day),
    parseInt(hours),
    parseInt(minutes)
  );
  
  console.log(date);

  const formattedDay = String(date.getDate()).padStart(2, "0");
  const formattedMonth = String(date.getMonth() + 1).padStart(2, "0");
  const formattedYear = date.getFullYear();

  const formattedHours = String(date.getHours()).padStart(2, "0");
  const formattedMinutes = String(date.getMinutes()).padStart(2, "0");

  return {
    datePart: `${formattedDay}.${formattedMonth}.${formattedYear}`,
    timePart: `${formattedHours}:${formattedMinutes}`,
  };
}
