// Entry for make.fun's "Museum of the Year 3000" bounty: a single line,
// at most 200 characters, the museum label a museum in the year 3000
// places next to an ordinary object from today. The object is a plastic
// fork, and the joke is the deadpan museum voice treating it like a
// sacred relic: used once, kept forever, then buried for the future to
// find — which is exactly what we do with them, except the museum thinks
// it was on purpose. Running the program prints the label, and nothing
// else.

/** The museum label for a plastic fork. */
function jokeLine(): string {
  return "Plastic fork (21st century). Used once, kept forever: our ancestors ate with these, then buried them for the future to find.";
}

console.log(jokeLine());
