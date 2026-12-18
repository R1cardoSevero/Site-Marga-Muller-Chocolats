import Link from "next/link";
import { cacheLife } from "next/cache";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

/* Com Cache Components, "new Date()" precisa estar em cache (ou ser lido por requisição). */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const { whatsapp, instagram, email } = siteConfig.contact;

  return (
    <footer data-acumula="faixa" className="relative mt-auto bg-cacau-950 text-cacau-200">
      <Container className="grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-creme">Marga Muller</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.3em] text-dourado">
            Chocolats
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{siteConfig.description}</p>
        </div>

        <nav aria-label="Rodapé">
          <p className="text-sm font-semibold text-creme">Navegação</p>
          <ul className="mt-4 space-y-2 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-creme">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-creme">Contato</p>
          <ul className="mt-4 space-y-2 text-sm">
            {whatsapp && (
              <li>
                <a href={`https://wa.me/${whatsapp}`} className="hover:text-creme">
                  WhatsApp
                </a>
              </li>
            )}
            {instagram && (
              <li>
                <a href={`https://instagram.com/${instagram}`} className="hover:text-creme">
                  @{instagram}
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="hover:text-creme">
                  {email}
                </a>
              </li>
            )}
            {!whatsapp && !instagram && !email && (
              <li>
                <Link href="/contato" className="hover:text-creme">
                  Canais de contato em breve
                </Link>
              </li>
            )}
          </ul>
        </div>
      </Container>

      <div className="border-t border-cacau-800">
        <Container className="py-6 text-xs text-cacau-400">
          © <CurrentYear /> {siteConfig.name}. Todos os direitos reservados.
        </Container>
      </div>
    </footer>
  );
}
