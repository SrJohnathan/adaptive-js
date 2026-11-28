/*
 * Entrada global do cliente.
 *
 * O AdaptiveJS empacota este arquivo em todas as páginas. Não precisa de
 * "client" nem de `export {}`: use para efeitos globais (tema, bibliotecas de
 * UI, listeners da aplicação).
 */

const THEME_KEY = "adaptive-theme";

try {
  const theme = localStorage.getItem(THEME_KEY);
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  }
} catch {
  // localStorage pode estar bloqueado (modo privado, iframe restrito).
}

// Marca no <html> que o bundle global do cliente carregou.
document.documentElement.dataset.adaptiveClient = "ready";