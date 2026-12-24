// Minimal, dependency-free BibTeX parser for assets/ref.bib.
// Handles nested braces, quoted strings, bare values (e.g. `month = nov`),
// multi-line fields, comments, and preserves 1-based line numbers.

/**
 * Parse a BibTeX string into an array of entries:
 *   { type, key, line, fields: Record<string, string> }
 */
export function parseBibtex(source) {
  const entries = [];
  const len = source.length;
  let i = 0;
  let line = 1;

  const advance = (n = 1) => {
    for (let k = 0; k < n && i < len; k++) {
      if (source[i] === "\n") line++;
      i++;
    }
  };

  const skipWhitespaceAndComments = () => {
    while (i < len) {
      const ch = source[i];
      if (/\s/.test(ch)) {
        advance();
      } else if (ch === "%") {
        while (i < len && source[i] !== "\n") advance();
      } else {
        break;
      }
    }
  };

  const readBraced = () => {
    let depth = 1;
    advance(); // consume opening '{'
    const start = i;
    while (i < len && depth > 0) {
      if (source[i] === "\\" && i + 1 < len) {
        advance(2);
        continue;
      }
      if (source[i] === "{") depth++;
      else if (source[i] === "}") depth--;
      if (depth > 0) advance();
    }
    const val = source.slice(start, i);
    if (i < len && source[i] === "}") advance();
    return val;
  };

  const readQuoted = () => {
    advance(); // consume opening '"'
    const start = i;
    while (i < len) {
      if (source[i] === "\\" && i + 1 < len) {
        advance(2);
        continue;
      }
      if (source[i] === '"') break;
      advance();
    }
    const val = source.slice(start, i);
    if (i < len && source[i] === '"') advance();
    return val;
  };

  const readValuePart = () => {
    skipWhitespaceAndComments();
    if (i >= len) return "";
    if (source[i] === "{") return readBraced();
    if (source[i] === '"') return readQuoted();
    const start = i;
    while (i < len && !/[,}\)\s#]/.test(source[i])) advance();
    return source.slice(start, i);
  };

  const readValue = () => {
    let value = readValuePart();
    while (true) {
      skipWhitespaceAndComments();
      if (i < len && source[i] === "#") {
        advance();
        value += readValuePart();
      } else {
        break;
      }
    }
    return value.trim();
  };

  while (i < len) {
    skipWhitespaceAndComments();
    if (i >= len) break;
    if (source[i] !== "@") {
      advance();
      continue;
    }

    const entryLine = line;
    advance(); // consume '@'
    skipWhitespaceAndComments();

    const typeStart = i;
    while (i < len && /[A-Za-z0-9_-]/.test(source[i])) advance();
    const type = source.slice(typeStart, i).toLowerCase();

    skipWhitespaceAndComments();
    if (i >= len || (source[i] !== "{" && source[i] !== "(")) continue;
    const openDelim = source[i];
    const closeDelim = openDelim === "{" ? "}" : ")";
    advance(); // consume '{' or '('

    // Skip @comment, @preamble, @string blocks cleanly.
    if (type === "comment" || type === "preamble" || type === "string") {
      let depth = 1;
      while (i < len && depth > 0) {
        if (source[i] === openDelim) depth++;
        else if (source[i] === closeDelim) depth--;
        advance();
      }
      continue;
    }

    skipWhitespaceAndComments();
    const keyStart = i;
    while (i < len && source[i] !== "," && source[i] !== closeDelim && !/\s/.test(source[i])) {
      advance();
    }
    const key = source.slice(keyStart, i).trim();

    skipWhitespaceAndComments();
    if (i < len && source[i] === ",") advance();

    const fields = {};
    while (i < len) {
      skipWhitespaceAndComments();
      if (i >= len) break;
      if (source[i] === closeDelim) {
        advance();
        break;
      }
      if (source[i] === ",") {
        advance();
        continue;
      }

      const nameStart = i;
      while (i < len && /[A-Za-z0-9_:-]/.test(source[i])) advance();
      const fieldName = source.slice(nameStart, i).toLowerCase();

      skipWhitespaceAndComments();
      if (i < len && source[i] === "=") {
        advance();
        const value = readValue();
        if (fieldName) fields[fieldName] = value;
      } else {
        // Unexpected token inside entry; advance to avoid infinite loop.
        advance();
      }
    }

    if (key) {
      entries.push({ type, key, line: entryLine, fields });
    }
  }

  return entries;
}
