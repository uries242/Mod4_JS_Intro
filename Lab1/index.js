// if the first name and last name are not entered, return "invalid name imput"

function formatFullName(firstName, lastName) {
  if (!firstName  || !lastName) {
    return ("Invalid name input");
  }

  const fnCap = firstName[0].toUpperCase();
  const fnRest = firstName.slice(1);
  const formattedFn = `${fnCap}${fnRest}`;

  const lnCap = lastName[0].toUpperCase();
  const lnRest = lastName.slice(1);
  const formattedLn = `${lnCap}${lnRest}`;

  return `${formattedLn}, ${formattedFn}`;
}

// Function Call
const nameFormatted = formatFullName("adderley");
console.log(nameFormatted);


