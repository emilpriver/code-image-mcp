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

type LanguageRule = {
	readonly keywords: ReadonlySet<string>;
	readonly lineComment?: string;
	readonly blockComment?: readonly [string, string];
	readonly htmlTags?: boolean;
	readonly caseInsensitive?: boolean;
	readonly backslashKeywords?: boolean;
};

const words = (value: string) => new Set(value.split(/\s+/).filter((word) => word.length > 0));

const JS_WORDS =
	"as async await break case catch class const continue debugger default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while with yield";
const TS_WORDS = `${JS_WORDS} abstract declare enum implements interface keyof module namespace override private protected public readonly satisfies type`;
const C_FAMILY =
	"auto break case catch char class const continue default delete do double else enum explicit extern float for friend goto if inline int long mutable namespace new noexcept operator private protected public register return short signed sizeof static struct switch template this throw try typedef typename union unsigned using virtual void volatile while";
const RUBY_WORDS =
	"alias and begin break case class def defined do else elsif end ensure for if in module next nil not or redo rescue retry return self super then undef unless until when while yield require include extend attr_reader attr_accessor";
const SHELL_WORDS =
	"case do done elif else esac fi for function if in select then time until while export local readonly return shift unset source alias echo cd exit";
const CSS_WORDS =
	"important media keyframes supports layer import from to and not only mixin include extend use forward return if else each for while";

const RULES: Record<LanguageId, LanguageRule> = {
	typescript: { keywords: words(TS_WORDS), lineComment: "//", blockComment: ["/*", "*/"] },
	tsx: { keywords: words(TS_WORDS), lineComment: "//", blockComment: ["/*", "*/"], htmlTags: true },
	javascript: { keywords: words(JS_WORDS), lineComment: "//", blockComment: ["/*", "*/"] },
	jsx: { keywords: words(JS_WORDS), lineComment: "//", blockComment: ["/*", "*/"], htmlTags: true },
	astro: {
		keywords: words(TS_WORDS),
		lineComment: "//",
		blockComment: ["<!--", "-->"],
		htmlTags: true,
	},
	svelte: {
		keywords: words(TS_WORDS),
		lineComment: "//",
		blockComment: ["<!--", "-->"],
		htmlTags: true,
	},
	vue: {
		keywords: words(TS_WORDS),
		lineComment: "//",
		blockComment: ["<!--", "-->"],
		htmlTags: true,
	},
	html: { keywords: words(""), blockComment: ["<!--", "-->"], htmlTags: true },
	xml: { keywords: words(""), blockComment: ["<!--", "-->"], htmlTags: true },
	erb: { keywords: words(RUBY_WORDS), blockComment: ["<!--", "-->"], htmlTags: true },
	liquid: {
		keywords: words(
			"assign capture case when else elsif endcase endif endfor endunless endcapture for if in include layout liquid render section unless with raw endraw",
		),
		blockComment: ["<!--", "-->"],
		htmlTags: true,
	},
	css: { keywords: words(CSS_WORDS), blockComment: ["/*", "*/"] },
	scss: { keywords: words(CSS_WORDS), lineComment: "//", blockComment: ["/*", "*/"] },
	python: {
		keywords: words(
			"and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return try while with yield",
		),
		lineComment: "#",
	},
	rust: {
		keywords: words(
			"as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait type unsafe use where while",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	go: {
		keywords: words(
			"break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	cpp: { keywords: words(C_FAMILY), lineComment: "//", blockComment: ["/*", "*/"] },
	csharp: {
		keywords: words(
			"abstract as async await base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new object operator out override params private protected public readonly record ref return sbyte sealed short sizeof stackalloc static string struct switch this throw try typeof uint ulong unchecked unsafe ushort using var virtual void volatile while",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	java: {
		keywords: words(
			"abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public record return sealed short static strictfp super switch synchronized this throw throws transient try var void volatile while yield",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	kotlin: {
		keywords: words(
			"abstract actual annotation as break by catch class companion const constructor continue crossinline data do dynamic else enum expect external final finally for fun get if import in infix init inline inner interface internal is lateinit noinline object open operator out override package private protected public reified return sealed set super suspend tailrec this throw try typealias val var vararg when where while",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	swift: {
		keywords: words(
			"actor any as associatedtype async await break case catch class continue default defer deinit do else enum extension fallthrough fileprivate final for func guard if import in init inout internal is let mutating nonisolated open operator override private protocol public repeat rethrows return self Self some static struct subscript super switch throw throws try typealias var where while",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	dart: {
		keywords: words(
			"abstract as assert async await base break case catch class const continue covariant default deferred do dynamic else enum export extends extension external factory final finally for Function get hide if implements import in interface is late library mixin new on operator part required rethrow return sealed set show static super switch sync this throw try typedef var void when while with yield",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	scala: {
		keywords: words(
			"abstract case catch class def do else enum export extends final finally for given if implicit import lazy match new object override package private protected return sealed super then this throw trait try type val var while with yield",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	objectivec: {
		keywords: words(
			`${C_FAMILY} @interface @implementation @end @property @synthesize @protocol @selector @class @try @catch @finally @autoreleasepool id BOOL YES NO nil`,
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	php: {
		keywords: words(
			"abstract and array as break callable case catch class clone const continue declare default die do echo else elseif empty enddeclare endfor endforeach endif endswitch endwhile enum eval exit extends final finally fn for foreach function global goto if implements include instanceof insteadof interface isset list match namespace new or print private protected public readonly require return static switch throw trait try unset use var while xor yield",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	ruby: { keywords: words(RUBY_WORDS), lineComment: "#" },
	crystal: {
		keywords: words(
			`${RUBY_WORDS} abstract struct lib fun enum macro annotation typeof sizeof pointerof out spawn`,
		),
		lineComment: "#",
	},
	elixir: {
		keywords: words(
			"after alias and case catch cond def defdelegate defexception defimpl defmacro defmacrop defmodule defp defprotocol defstruct do else end fn for if import in not or quote raise receive require rescue try unless unquote use when with",
		),
		lineComment: "#",
	},
	erlang: {
		keywords: words(
			"after and andalso band begin bnot bor bsl bsr bxor case catch cond div end fun if let not of or orelse receive rem try when xor module export import record",
		),
		lineComment: "%",
	},
	gleam: {
		keywords: words(
			"as assert case const echo else fn if import let opaque panic pub todo type use",
		),
		lineComment: "//",
	},
	elm: {
		keywords: words(
			"alias as case else exposing if import in infix infixl infixr let module of port then type where",
		),
		lineComment: "--",
		blockComment: ["{-", "-}"],
	},
	haskell: {
		keywords: words(
			"as case class data default deriving do else forall hiding if import in infix infixl infixr instance let module newtype of qualified then type where",
		),
		lineComment: "--",
		blockComment: ["{-", "-}"],
	},
	ocaml: {
		keywords: words(
			"and as assert asr begin class constraint do done downto else end exception external for fun function functor if in include inherit initializer land lazy let lor lsl lsr lxor match method mod module mutable new nonrec object of open or private rec sig struct then to try type val virtual when while with",
		),
		blockComment: ["(*", "*)"],
	},
	clojure: {
		keywords: words(
			"def defn defn- defmacro defmulti defmethod defprotocol defrecord deftype do fn if let loop ns quote recur require import use when cond case try catch finally throw new",
		),
		lineComment: ";",
	},
	lisp: {
		keywords: words(
			"defun defmacro defvar defparameter defstruct defclass defmethod lambda let let* if cond case when unless progn loop do dolist dotimes setq setf quote return values",
		),
		lineComment: ";",
	},
	lua: {
		keywords: words(
			"and break do else elseif end for function goto if in local not or repeat return then until while",
		),
		lineComment: "--",
		blockComment: ["--[[", "]]"],
	},
	julia: {
		keywords: words(
			"abstract baremodule begin break catch const continue do else elseif end export finally for function global if import in let local macro module mutable primitive quote return struct try using where while",
		),
		lineComment: "#",
		blockComment: ["#=", "=#"],
	},
	r: {
		keywords: words("break else for function if in next repeat return while library require"),
		lineComment: "#",
	},
	matlab: {
		keywords: words(
			"break case catch classdef continue else elseif end for function global if methods otherwise parfor persistent properties return spmd switch try while",
		),
		lineComment: "%",
	},
	zig: {
		keywords: words(
			"addrspace align allowzero and anyframe anytype asm async await break callconv catch comptime const continue defer else enum errdefer error export extern fn for if inline linksection noalias noinline nosuspend or orelse packed pub resume return struct suspend switch test threadlocal try union unreachable usingnamespace var volatile while",
		),
		lineComment: "//",
	},
	v: {
		keywords: words(
			"as asm assert atomic break const continue defer else enum fn for go goto if import in interface is isreftype lock match module mut none or pub return rlock select shared sizeof spawn static struct type typeof union unsafe volatile",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	move: {
		keywords: words(
			"abort acquires address as break const continue copy drop else entry friend fun has if key let loop module move mut native public return script spec store struct use while",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	solidity: {
		keywords: words(
			"abstract address anonymous as assembly bool break calldata catch constant constructor continue contract delete do else emit enum error event external fallback for function if immutable import indexed interface internal is library mapping memory modifier new override payable pragma private public pure receive return returns revert storage struct try type unchecked using view virtual while",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
	},
	cedar: {
		keywords: words(
			"action context else forbid has if in is like permit principal resource then unless when",
		),
		lineComment: "//",
	},
	nix: {
		keywords: words("assert else if in inherit let or rec then with"),
		lineComment: "#",
		blockComment: ["/*", "*/"],
	},
	hcl: {
		keywords: words(
			"data dynamic for if in locals module output provider resource terraform variable",
		),
		lineComment: "#",
		blockComment: ["/*", "*/"],
	},
	graphql: {
		keywords: words(
			"directive enum extend fragment implements input interface mutation on query repeatable scalar schema subscription type union",
		),
		lineComment: "#",
	},
	prisma: {
		keywords: words("datasource enum generator model type view"),
		lineComment: "//",
	},
	sql: {
		keywords: words(
			"add all alter and as asc between by case check column constraint create cross database default delete desc distinct drop else end exists from full group having in index inner insert into is join key left like limit not null on or order outer primary references right returning select set table then top union unique update values view when where with",
		),
		lineComment: "--",
		blockComment: ["/*", "*/"],
		caseInsensitive: true,
	},
	cypher: {
		keywords: words(
			"and as asc call case create delete desc detach distinct else end exists in is limit match merge not optional or order remove return set skip start then union unwind when where with yield",
		),
		lineComment: "//",
		blockComment: ["/*", "*/"],
		caseInsensitive: true,
	},
	dockerfile: {
		keywords: words(
			"add arg cmd copy entrypoint env expose from healthcheck label maintainer onbuild run shell stopsignal user volume workdir as",
		),
		lineComment: "#",
		caseInsensitive: true,
	},
	shell: { keywords: words(SHELL_WORDS), lineComment: "#" },
	console: { keywords: words(SHELL_WORDS), lineComment: "#" },
	powershell: {
		keywords: words(
			"begin break catch class continue data do dynamicparam else elseif end enum exit filter finally for foreach from function if in param process return switch throw trap try until using var while workflow",
		),
		lineComment: "#",
		blockComment: ["<#", "#>"],
		caseInsensitive: true,
	},
	latex: {
		keywords: words(""),
		lineComment: "%",
		backslashKeywords: true,
	},
	json: { keywords: words("") },
	yaml: { keywords: words(""), lineComment: "#" },
	toml: { keywords: words(""), lineComment: "#" },
	markdown: { keywords: words(""), blockComment: ["<!--", "-->"] },
	diff: { keywords: words("") },
	plaintext: { keywords: words("") },
};

const CONSTANTS = new Set([
	"true",
	"false",
	"null",
	"undefined",
	"None",
	"True",
	"False",
	"nil",
	"NULL",
	"NaN",
	"Infinity",
	"YES",
	"NO",
]);

const isIdentStart = (char: string) => /[A-Za-z_$@]/.test(char);
const isIdent = (char: string) => /[A-Za-z0-9_$@-]/.test(char);
const isDigit = (char: string) => char >= "0" && char <= "9";

export const highlight = (code: string, language: LanguageId): Token[][] => {
	if (language === "plaintext") {
		return code
			.split("\n")
			.map((line) => (line.length === 0 ? [] : [{ text: line, kind: "plain" }]));
	}
	if (language === "diff") return highlightDiff(code);
	if (language === "markdown") return highlightMarkdown(code);
	if (language === "yaml" || language === "toml") return highlightConfig(code, language);
	return splitLines(tokenize(code, RULES[language]));
};

const highlightDiff = (code: string): Token[][] =>
	code.split("\n").map((line) => {
		if (line.length === 0) return [];
		if (
			line.startsWith("+++") ||
			line.startsWith("---") ||
			line.startsWith("diff ") ||
			line.startsWith("index ")
		) {
			return [{ text: line, kind: "comment" }];
		}
		if (line.startsWith("@@")) return [{ text: line, kind: "function" }];
		if (line.startsWith("+")) return [{ text: line, kind: "string" }];
		if (line.startsWith("-")) return [{ text: line, kind: "keyword" }];
		return [{ text: line, kind: "plain" }];
	});

const highlightMarkdown = (code: string): Token[][] =>
	code.split("\n").map((line) => {
		if (line.length === 0) return [];
		if (/^\s*#{1,6}\s/.test(line)) return [{ text: line, kind: "keyword" }];
		if (/^\s*>/.test(line)) return [{ text: line, kind: "comment" }];
		if (/^\s*```/.test(line)) return [{ text: line, kind: "function" }];
		const tokens: Token[] = [];
		let index = 0;
		while (index < line.length) {
			if (line[index] === "`") {
				const end = line.indexOf("`", index + 1);
				const stop = end === -1 ? line.length : end + 1;
				tokens.push({ text: line.slice(index, stop), kind: "string" });
				index = stop;
				continue;
			}
			const next = line.indexOf("`", index);
			const stop = next === -1 ? line.length : next;
			tokens.push({ text: line.slice(index, stop), kind: "plain" });
			index = stop;
		}
		return tokens;
	});

const highlightConfig = (code: string, language: "yaml" | "toml"): Token[][] => {
	const sep = language === "yaml" ? ":" : "=";
	const rule = RULES[language];
	return code.split("\n").map((line) => {
		if (line.length === 0) return [];
		const trimmed = line.trimStart();
		if (trimmed.startsWith("#")) return [{ text: line, kind: "comment" }];
		if (language === "toml" && trimmed.startsWith("[")) {
			return [{ text: line, kind: "function" }];
		}
		const match =
			language === "yaml"
				? line.match(/^(\s*(?:-\s+)?)([A-Za-z0-9_.-]+)(:)(.*)$/)
				: line.match(/^(\s*)([A-Za-z0-9_.-]+)(\s*=\s*)(.*)$/);
		if (match) {
			const [, lead, key, delim, rest] = match;
			const out: Token[] = [];
			if (lead) out.push({ text: lead, kind: "plain" });
			out.push({ text: key ?? "", kind: "keyword" });
			out.push({ text: delim ?? sep, kind: "punctuation" });
			if (rest) out.push(...tokenize(rest, rule));
			return out;
		}
		return tokenize(line, rule);
	});
};

const tokenize = (code: string, rule: LanguageRule): Token[] => {
	const tokens: Token[] = [];
	let index = 0;
	while (index < code.length) {
		const next = readToken(code, index, rule);
		tokens.push(next.token);
		index = next.index;
	}
	return tokens;
};

const readToken = (
	code: string,
	index: number,
	rule: LanguageRule,
): { token: Token; index: number } => {
	if (rule.blockComment && code.startsWith(rule.blockComment[0], index)) {
		return readUntil(code, index, rule.blockComment[0], rule.blockComment[1], "comment");
	}
	if (rule.lineComment && code.startsWith(rule.lineComment, index)) {
		const end = code.indexOf("\n", index);
		const stop = end === -1 ? code.length : end;
		return { token: { text: code.slice(index, stop), kind: "comment" }, index: stop };
	}
	const char = code[index] ?? "";
	if (rule.backslashKeywords && char === "\\" && /[A-Za-z]/.test(code[index + 1] ?? "")) {
		let cursor = index + 2;
		while (cursor < code.length && /[A-Za-z*]/.test(code[cursor] ?? "")) cursor += 1;
		return { token: { text: code.slice(index, cursor), kind: "keyword" }, index: cursor };
	}
	if (char === '"' || char === "'" || char === "`") {
		return readString(code, index, char);
	}
	if (isDigit(char) || (char === "." && isDigit(code[index + 1] ?? ""))) {
		return readNumber(code, index);
	}
	if (rule.htmlTags && char === "<") {
		return readHtmlTag(code, index);
	}
	if (isIdentStart(char)) {
		return readWord(code, index, rule);
	}
	const kind = "{}[](),.;:=<>+-*/%&|!?".includes(char) ? "punctuation" : "plain";
	return { token: { text: char, kind }, index: index + 1 };
};

const readUntil = (code: string, index: number, open: string, close: string, kind: TokenKind) => {
	const found = code.indexOf(close, index + open.length);
	const stop = found === -1 ? code.length : found + close.length;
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
		while (cursor < code.length && /[0-9a-fA-F_]/.test(code[cursor] ?? "")) cursor += 1;
		return { token: { text: code.slice(index, cursor), kind: "number" as const }, index: cursor };
	}
	while (cursor < code.length && /[0-9._]/.test(code[cursor] ?? "")) cursor += 1;
	return { token: { text: code.slice(index, cursor), kind: "number" as const }, index: cursor };
};

const readWord = (code: string, index: number, rule: LanguageRule) => {
	let cursor = index + 1;
	while (cursor < code.length && isIdent(code[cursor] ?? "")) {
		if (code[cursor] === "-" && rule.lineComment !== ";" && rule.keywords.size > 0) break;
		cursor += 1;
	}
	const text = code.slice(index, cursor);
	const lookup = rule.caseInsensitive ? text.toLowerCase() : text;
	let look = cursor;
	while (code[look] === " " || code[look] === "\t") look += 1;
	const kind: TokenKind = CONSTANTS.has(text)
		? "constant"
		: rule.keywords.has(lookup)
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
	while (cursor < code.length && /[A-Za-z0-9:.-]/.test(code[cursor] ?? "")) cursor += 1;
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
