import type { LanguageId } from "./catalog.ts";

export type TokenKind =
	| "plain"
	| "keyword"
	| "string"
	| "comment"
	| "number"
	| "function"
	| "punctuation"
	| "constant";

export type Token = {
	readonly text: string;
	readonly kind: TokenKind;
};

const KEYWORDS: Record<LanguageId, ReadonlySet<string>> = {
	typescript: words(
		"as async await break case catch class const continue default else export extends for from function if import interface let new of in return type while",
	),
	javascript: words(
		"as async await break case catch class const continue default else export extends for from function if import let new of in return while var",
	),
	python: words(
		"and as assert async await break class continue def elif else except for from global if import in is lambda nonlocal not or pass raise return try while with yield",
	),
	rust: words(
		"as async await break const continue else enum fn for if impl in let loop match mod move mut pub ref return self Self struct trait type use where while",
	),
	go: words(
		"break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var",
	),
	json: words(""),
	shell: words("case do done elif else esac fi for function if in then until while"),
	sql: words(
		"and as by create delete from group inner insert into join left limit on or order right select set table update values where",
	),
	html: words(""),
	css: words("important"),
	plaintext: words(""),
};

const CONSTANTS = new Set(["true", "false", "null", "undefined", "None", "True", "False", "nil"]);

const LINE_COMMENT: Partial<Record<LanguageId, string>> = {
	typescript: "//",
	javascript: "//",
	rust: "//",
	go: "//",
	python: "#",
	shell: "#",
	sql: "--",
};

const BLOCK_COMMENT = new Set<LanguageId>(["typescript", "javascript", "rust", "go", "css", "sql"]);

function words(value: string) {
	return new Set(value.split(" ").filter((word) => word.length > 0));
}

const isIdentStart = (char: string) => /[A-Za-z_$]/.test(char);
const isIdent = (char: string) => /[A-Za-z0-9_$]/.test(char);
const isDigit = (char: string) => char >= "0" && char <= "9";

export const highlight = (code: string, language: LanguageId): Token[][] => {
	if (language === "plaintext") {
		const lines = code.split("\n");
		return lines.map((line) => (line.length === 0 ? [] : [{ text: line, kind: "plain" }]));
	}
	return splitLines(tokenize(code, language));
};

const tokenize = (code: string, language: LanguageId): Token[] => {
	const tokens: Token[] = [];
	let index = 0;
	while (index < code.length) {
		const next = readToken(code, index, language);
		tokens.push(next.token);
		index = next.index;
	}
	return tokens;
};

const readToken = (
	code: string,
	index: number,
	language: LanguageId,
): { token: Token; index: number } => {
	if (language === "html" && code.startsWith("<!--", index)) {
		return readUntil(code, index, "-->", "comment");
	}
	const lineComment = LINE_COMMENT[language];
	if (lineComment && code.startsWith(lineComment, index)) {
		const end = code.indexOf("\n", index);
		const stop = end === -1 ? code.length : end;
		return { token: { text: code.slice(index, stop), kind: "comment" }, index: stop };
	}
	if (BLOCK_COMMENT.has(language) && code.startsWith("/*", index)) {
		return readUntil(code, index, "*/", "comment");
	}
	const quote = code[index];
	if (quote === '"' || quote === "'" || quote === "`") {
		return readString(code, index, quote);
	}
	if (isDigit(quote ?? "") || (quote === "." && isDigit(code[index + 1] ?? ""))) {
		return readNumber(code, index);
	}
	if (isIdentStart(quote ?? "")) {
		return readWord(code, index, language);
	}
	if (language === "html" && quote === "<") {
		return readHtmlTag(code, index);
	}
	const char = code[index] ?? "";
	const kind = "{}[](),.;:=<>+-*/%&|!?".includes(char) ? "punctuation" : "plain";
	return { token: { text: char, kind }, index: index + 1 };
};

const readUntil = (code: string, index: number, marker: string, kind: TokenKind) => {
	const found = code.indexOf(marker, index + marker.length);
	const stop = found === -1 ? code.length : found + marker.length;
	return { token: { text: code.slice(index, stop), kind }, index: stop };
};

const readString = (code: string, index: number, quote: string) => {
	let cursor = index + 1;
	while (cursor < code.length) {
		const char = code[cursor];
		if (char === "\\") {
			cursor += 2;
			continue;
		}
		cursor += 1;
		if (char === quote || char === "\n") break;
	}
	return { token: { text: code.slice(index, cursor), kind: "string" as const }, index: cursor };
};

const readNumber = (code: string, index: number) => {
	let cursor = index;
	if (code[cursor] === "0" && (code[cursor + 1] === "x" || code[cursor + 1] === "X")) {
		cursor += 2;
		while (cursor < code.length && /[0-9a-fA-F]/.test(code[cursor] ?? "")) cursor += 1;
		return { token: { text: code.slice(index, cursor), kind: "number" as const }, index: cursor };
	}
	while (cursor < code.length && /[0-9.]/.test(code[cursor] ?? "")) cursor += 1;
	return { token: { text: code.slice(index, cursor), kind: "number" as const }, index: cursor };
};

const readWord = (code: string, index: number, language: LanguageId) => {
	let cursor = index + 1;
	while (cursor < code.length && isIdent(code[cursor] ?? "")) cursor += 1;
	const text = code.slice(index, cursor);
	let look = cursor;
	while (code[look] === " " || code[look] === "\t") look += 1;
	const kind: TokenKind = CONSTANTS.has(text)
		? "constant"
		: KEYWORDS[language].has(text)
			? "keyword"
			: code[look] === "("
				? "function"
				: "plain";
	return { token: { text, kind }, index: cursor };
};

const readHtmlTag = (code: string, index: number) => {
	let cursor = index + 1;
	if (code[cursor] === "/") cursor += 1;
	const nameStart = cursor;
	while (cursor < code.length && /[A-Za-z0-9:-]/.test(code[cursor] ?? "")) cursor += 1;
	if (cursor === nameStart) {
		return { token: { text: code[index] ?? "<", kind: "punctuation" as const }, index: index + 1 };
	}
	return {
		token: { text: code.slice(index, cursor), kind: "keyword" as const },
		index: cursor,
	};
};

const splitLines = (tokens: Token[]): Token[][] => {
	const lines: Token[][] = [[]];
	for (const token of tokens) {
		const parts = token.text.split("\n");
		parts.forEach((part, partIndex) => {
			if (partIndex > 0) lines.push([]);
			if (part.length > 0) {
				lines[lines.length - 1]?.push({ text: part, kind: token.kind });
			}
		});
	}
	return lines;
};
