/**
 * Desenho da trufa que voa (viewBox 64 × 56): cúpula de chocolate com a base
 * mais escura, um brilho à esquerda, uma faixa clara em volta e uma espiral no
 * topo. Cores pelos tokens (classes do Tailwind).
 */
const TRUFFLE_SVG = `<svg viewBox="0 0 64 56" class="block size-full overflow-visible">
  <path class="fill-cacau-800" d="M32 4C15 4 5 17 5 33c0 10 6 17 16 18.5 4 .6 18 .6 22 0C53 50 59 43 59 33 59 17 49 4 32 4Z"/>
  <path class="fill-cacau-600" d="M5 33C5 17 15 4 32 4s27 13 27 29c0 2.6-.3 5-1 7-8 5.5-44 5.5-52 0-.7-2-1-4.4-1-7Z"/>
  <path class="stroke-cacau-400" fill="none" stroke-width="3" stroke-linecap="round" opacity=".6" d="M12.5 31c-.5-9.5 4.5-17.5 13-20.5"/>
  <path class="stroke-creme" fill="none" stroke-width="2.6" stroke-linecap="round" d="M6.2 31.5c9.5 7 42 7 51.6 0"/>
  <path class="stroke-creme" fill="none" stroke-width="2.6" stroke-linecap="round" d="M30 17a2 1.5 0 0 1 4 0a4 3 0 0 1-8 0a6 4.4 0 0 1 12 0a8 5.9 0 0 1-16 0a10 7.3 0 0 1 20 0"/>
</svg>`;

/**
 * Animação de uma trufa "voando" de `from` até o ícone do carrinho no cabeçalho
 * ([data-cart-icon]), que dá um pulinho quando ela chega.
 * Só para Client Components. Quem pede menos movimento no sistema não vê a animação.
 */
export function flyToCart(from: Element | null) {
  if (!from || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = document.querySelector<HTMLElement>("[data-cart-icon]");
  if (!target) return;

  const start = from.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const width = 42;
  const height = 37;
  const x0 = start.left + start.width / 2 - width / 2;
  const y0 = start.top + start.height / 2 - height / 2;
  const x1 = end.left + end.width / 2 - width / 2;
  const y1 = end.top + end.height / 2 - height / 2;

  // A camada externa anda na horizontal e a interna na vertical, com ritmos
  // diferentes: a trufa sobe primeiro e depois "entra" no carrinho, em curva.
  const outer = document.createElement("div");
  const truffle = document.createElement("div");
  truffle.innerHTML = TRUFFLE_SVG;
  Object.assign(truffle.style, {
    width: `${width}px`,
    height: `${height}px`,
    filter: "drop-shadow(0 5px 6px color-mix(in oklab, var(--color-cacau-950) 40%, transparent))",
  });
  outer.append(truffle);
  outer.setAttribute("aria-hidden", "true");
  Object.assign(outer.style, {
    position: "fixed",
    inset: "auto",
    left: "0",
    top: "0",
    margin: "0",
    padding: "0",
    border: "0",
    background: "none",
    overflow: "visible",
    pointerEvents: "none",
    zIndex: "100",
  });
  document.body.append(outer);
  // Como popover, fica por cima até do modal que está fechando.
  if ("showPopover" in outer) {
    outer.popover = "manual";
    outer.showPopover();
  }

  const duration = 700;
  const horizontal = outer.animate(
    [{ transform: `translateX(${x0}px)` }, { transform: `translateX(${x1}px)` }],
    { duration, easing: "cubic-bezier(0.55, 0, 0.85, 0.35)", fill: "forwards" },
  );
  truffle.animate(
    [
      { transform: `translateY(${y0}px) scale(1) rotate(0deg)` },
      { transform: `translateY(${y1}px) scale(0.45) rotate(-18deg)` },
    ],
    { duration, easing: "cubic-bezier(0.2, 0.9, 0.4, 1)", fill: "forwards" },
  );

  horizontal.onfinish = () => {
    outer.remove();
    target.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.25) rotate(-8deg)" },
        { transform: "scale(0.95) rotate(4deg)" },
        { transform: "scale(1)" },
      ],
      { duration: 500, easing: "ease-out" },
    );
  };
  horizontal.oncancel = () => outer.remove();
}
