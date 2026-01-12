const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "../../..");
const TESTS_PATH = path.join(ROOT_DIR, "tests.yaml");
const OUTPUT_PATH = path.join(__dirname, "generated.test.js");

function stripComments(line) {
  let inQuotes = false;
  let result = "";
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"' && line[i - 1] !== "\\") {
      inQuotes = !inQuotes;
    }
    if (char === "#" && !inQuotes) {
      break;
    }
    result += char;
  }
  return result;
}

function parseInlineValue(value) {
  const trimmed = value.trim();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    return new Function(`return (${trimmed});`)();
  }
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return JSON.parse(trimmed);
  }
  if (trimmed === "true") {
    return true;
  }
  if (trimmed === "false") {
    return false;
  }
  const asNumber = Number(trimmed);
  if (!Number.isNaN(asNumber)) {
    return asNumber;
  }
  return trimmed;
}

function parseYamlTests(content) {
  const lines = content.split(/\r?\n/);
  const data = {};
  let currentSection = null;
  let currentTest = null;

  for (const rawLine of lines) {
    const line = stripComments(rawLine);
    if (line.trim().length === 0) {
      continue;
    }

    if (!line.startsWith(" ") && line.trimEnd().endsWith(":")) {
      currentSection = line.trim().slice(0, -1);
      if (currentSection !== "version") {
        data[currentSection] = [];
      }
      currentTest = null;
      continue;
    }

    if (!currentSection || currentSection === "version") {
      continue;
    }

    const trimmed = line.trim();
    if (trimmed.startsWith("- name:")) {
      const name = trimmed.slice("- name:".length).trim();
      const parsedName = parseInlineValue(name);
      currentTest = { name: parsedName };
      data[currentSection].push(currentTest);
      continue;
    }

    if (!currentTest) {
      continue;
    }

    const [key, ...rest] = trimmed.split(":");
    if (!key || rest.length === 0) {
      continue;
    }
    const value = rest.join(":");
    currentTest[key.trim()] = parseInlineValue(value);
  }

  return data;
}

function serialize(value) {
  return JSON.stringify(value);
}

function buildTestBlock(section, testCase) {
  const name = `${section}: ${testCase.name}`;
  const error = testCase.error === true;

  if (section === "timeago") {
    const args = [testCase.input.timestamp, testCase.input.reference]
      .filter((item) => item !== undefined)
      .map(serialize)
      .join(", ");
    if (error) {
      return `test(${serialize(name)}, () => {\n  assert.throws(() => timeago(${args}));\n});\n`;
    }
    return `test(${serialize(name)}, () => {\n  assert.equal(timeago(${args}), ${serialize(testCase.output)});\n});\n`;
  }

  if (section === "duration") {
    const args = [testCase.input.seconds];
    if (testCase.input.options) {
      args.push(testCase.input.options);
    }
    if (error) {
      return `test(${serialize(name)}, () => {\n  assert.throws(() => duration(${args.map(serialize).join(", ")}));\n});\n`;
    }
    return `test(${serialize(name)}, () => {\n  assert.equal(duration(${args.map(serialize).join(", ")}), ${serialize(testCase.output)});\n});\n`;
  }

  if (section === "parse_duration") {
    if (error) {
      return `test(${serialize(name)}, () => {\n  assert.throws(() => parse_duration(${serialize(testCase.input)}));\n});\n`;
    }
    return `test(${serialize(name)}, () => {\n  assert.equal(parse_duration(${serialize(testCase.input)}), ${serialize(testCase.output)});\n});\n`;
  }

  if (section === "human_date") {
    const args = [testCase.input.timestamp, testCase.input.reference]
      .filter((item) => item !== undefined)
      .map(serialize)
      .join(", ");
    if (error) {
      return `test(${serialize(name)}, () => {\n  assert.throws(() => human_date(${args}));\n});\n`;
    }
    return `test(${serialize(name)}, () => {\n  assert.equal(human_date(${args}), ${serialize(testCase.output)});\n});\n`;
  }

  if (section === "date_range") {
    const args = [testCase.input.start, testCase.input.end]
      .filter((item) => item !== undefined)
      .map(serialize)
      .join(", ");
    if (error) {
      return `test(${serialize(name)}, () => {\n  assert.throws(() => date_range(${args}));\n});\n`;
    }
    return `test(${serialize(name)}, () => {\n  assert.equal(date_range(${args}), ${serialize(testCase.output)});\n});\n`;
  }

  return "";
}

function generate() {
  const content = fs.readFileSync(TESTS_PATH, "utf8");
  const data = parseYamlTests(content);
  const sections = Object.keys(data);

  let output = `const test = require("node:test");\n`;
  output += `const assert = require("node:assert/strict");\n`;
  output += `const { timeago, duration, parse_duration, human_date, date_range } = require("../dist/whenwords.js");\n\n`;

  for (const section of sections) {
    for (const testCase of data[section]) {
      output += buildTestBlock(section, testCase);
    }
  }

  fs.writeFileSync(OUTPUT_PATH, output);
}

generate();
