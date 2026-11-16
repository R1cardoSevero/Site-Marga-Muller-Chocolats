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
  const size = 36;
  const x0 = start.left + start.width / 2 - size / 2;
  const y0 = start.top + start.height / 2 - size / 2;
  const x1 = end.left + end.width / 2 - size / 2;
  const y1 = end.top + end.height / 2 - size / 2;

  // A camada externa anda na horizontal e a interna na vertical, com ritmos
  // diferentes: a trufa sobe primeiro e depois "entra" no carrinho, em curva.
  const outer = document.createElement("div");
  const ball = document.createElement("div");
  ball.className = "size-9 rounded-full bg-trufa shadow-lg shadow-cacau-950/40";
  outer.append(ball);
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
  ball.animate(
    [
      { transform: `translateY(${y0}px) scale(1)` },
      { transform: `translateY(${y1}px) scale(0.4)` },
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
