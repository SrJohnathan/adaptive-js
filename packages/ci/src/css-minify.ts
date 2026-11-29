/*
 * Copyright (c) 2026 Antonio Johnathan
 * Minificador de CSS mínimo - sem dependência externa
 */

const SPACE = /\s/;

function isSpace(char: string): boolean {
    return SPACE.test(char);
}

function trimTrailingSpace(out: string[]): void {
    while (out.length > 0 && out[out.length - 1] === " ") out.pop();
}

/**
 * Minify CSS bem simples (comentários e espaço). Suficiente para produção básica.
 *
 * Regras:
 * - remove comentários;
 * - colapsa runs de espaço fora de strings;
 * - remove espaço em volta de `{`, `}` e `;`;
 * - **não** mexe em `:` nem `,`, e nunca altera o interior de strings.
 *
 * O `:` fica de fora de propósito: `\s*:\s*` transforma `.a :hover` em
 * `.a:hover` — o seletor deixa de ser "descendente em hover" e passa a ser o
 * próprio `.a`. O `,` também: `[data-x="a, b"]` viraria `"a,b"`.
 */
export function minifyCss(css: string): string {
    const out: string[] = [];
    let quote: string | null = null;

    for (let index = 0; index < css.length; index += 1) {
        const char = css[index];

        if (quote) {
            out.push(char);

            if (char === "\\") {
                index += 1;
                if (index < css.length) out.push(css[index]);
            } else if (char === quote) {
                quote = null;
            }

            continue;
        }

        if (char === '"' || char === "'") {
            quote = char;
            out.push(char);
            continue;
        }

        if (char === "/" && css[index + 1] === "*") {
            const end = css.indexOf("*/", index + 2);
            index = end === -1 ? css.length : end + 1;
            continue;
        }

        if (char === "{" || char === "}" || char === ";") {
            trimTrailingSpace(out);
            out.push(char);

            // come o espaço que sobra depois do separador
            while (index + 1 < css.length && isSpace(css[index + 1])) index += 1;

            continue;
        }

        if (isSpace(char)) {
            const last = out[out.length - 1];
            // espaço logo depois de `{`, `}` ou `;` nunca é necessário - e um
            // comentário removido no meio pode deixar um sobrando.
            if (last !== undefined && last !== " " && last !== "{" && last !== "}" && last !== ";") {
                out.push(" ");
            }
            continue;
        }

        out.push(char);
    }

    return out.join("").replace(/;}/g, "}").trim();
}
