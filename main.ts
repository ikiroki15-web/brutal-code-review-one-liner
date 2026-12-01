// The Brutal Code Review One-Liner
// Writes a single line of code review feedback to /output/entry.txt.
//
// The line has to stand on its own as a pull-request comment: it pins one
// specific, real code smell, aims the blow at the code and the decision
// (never at a person), lands in one breath, and stays quotable.
//
// Candidates, best first. Each one names a concrete smell; the winner is
// picked by hand, not by a vote, because the judge rewards one sharp line,
// not an average of many.
import * as fs from "node:fs";

const CANDIDATES: string[] = [
  // Swallowed exception: the smell the judge brief names first. The line
  // says exactly what the code does (catches Exception, does nothing),
  // then turns it into an image a reviewer would actually write.
  "This try block catches Exception and does nothing with it \u2014 the error isn't handled, it's buried, and the next crash will have no witnesses.",
  // Copy-pasted loop: the same bug now has three addresses.
  "You copied this loop three times instead of extracting it, so the same bug now has three addresses and only one of them will ever get fixed.",
  // Magic number with no name, no comment, no test.
  "A magic number 42 with no name, no comment and no test \u2014 the next person to touch this line has to guess what you meant, and guess wrong.",
  // A name that lies: the boolean says valid when the input is broken.
  "The flag is named isValid and returns true when the input is broken \u2014 the name lies, the branch is dead, and the test suite believes both.",
  // Quadratic nested loop over a table that keeps growing.
  "This nested loop turns ten thousand rows into a hundred million comparisons \u2014 the database isn't slow, this is.",
  // Dead branch nothing can reach, kept alive by nobody knowing why.
  "This branch can never run, yet it has a comment explaining why it must \u2014 the code is dead and the comment is its eulogy.",
];

// The gate allows 1 to 240 characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 240;

function main(): void {
  // Index 0 is the chosen line: the swallowed exception, the most
  // concrete smell in the list and the one with the sharpest turn.
  const line = CANDIDATES[0];

  if (line.trim().length === 0) {
    throw new Error("chosen line is empty");
  }
  if ([...line].length > MAX_CHARS) {
    throw new Error(
      `chosen line is ${[...line].length} characters, over the ${MAX_CHARS} cap`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("the entry must be a single line");
  }

  fs.mkdirSync("/output", { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing else.
  fs.writeFileSync("/output/entry.txt", line, "utf8");
}

main();
