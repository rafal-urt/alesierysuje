import type { Route } from "./+types/malowanie-na-zywo-eventy";
import { Link } from "react-router";
import { Faq } from "~/components/Faq";
import { CardFan } from "~/components/CardFan";
import { WatercolorStain } from "~/components/WatercolorStain";
import { EVENT_PACKAGES, EXTRA_ILLUSTRATION_B2B_PLN } from "~/data/prices";
import { PackagesAccordion } from "~/components/PackagesAccordion";
import { getDb } from "~/lib/payload.server";
import { plMonthYear } from "~/lib/dates";
import { pageMeta, breadcrumbJsonLd, SITE_URL } from "~/lib/seo";
import { JsonLd } from "~/components/JsonLd";
import { Crumbs } from "~/components/Crumbs";
import { cacheContent } from "~/lib/cache";
import { inquiryHref, INQUIRY_CTA } from "~/lib/booking";

export async function loader() {
  const db = await getDb();
  const [settings, reviews] = await Promise.all([
    db.findGlobal({ slug: "settings" }),
    db.find({ collection: "reviews", sort: "-date", limit: 20 }),
  ]);
  const eventReviews = reviews.docs
    .filter((r) => /event|imprez|firmow|gal/i.test(r.location ?? ""))
    .slice(0, 3)
    .map((r) => ({
      author: r.author,
      text: r.text,
      where: r.location ?? "",
      when: plMonthYear(r.date),
    }));
  return {
    prices: {
      networking: settings.eventPackages?.networking ?? 4500,
      gala: settings.eventPackages?.gala ?? 7000,
      konferencja: settings.eventPackages?.konferencja ?? 11500,
    } as Record<string, number>,
    reviews: eventReviews,
  };
}

export function meta({}: Route.MetaArgs) {
  return pageMeta({
    title: "Malowanie na żywo na eventach - live art | alesierysuje",
    description:
      "Live art na event firmowy: akwarelowe portrety gości na papierze pod branding. Pakiety od 4 500 zł, faktura. Zapytaj o termin.",
    path: "/malowanie-na-zywo-eventy",
    ogImage: "/og/eventy.png",
  });
}

const FAQ_ITEMS = [
  {
    q: "Czy goście muszą pozować albo stać w kolejce?",
    a: "Nie - goście podchodzą do kącika live art tylko na szybkie zdjęcie i wracają do rozmów, a ja maluję z fotografii. Gotowe ilustracje czekają w kąciku, każdy odbiera swoją w dogodnym momencie.",
  },
  {
    q: "Ile ilustracji powstanie na naszym evencie?",
    a: "Na żywo od 15 do 30 ilustracji A5 zależnie od pakietu - jeden portret to 10 - 15 minut malowania. Jeśli chętnych będzie więcej, każda kolejna ilustracja to 150 zł, a czego nie zdążę namalować na żywo, dokańczam w pracowni i dosyłam po evencie.",
  },
  {
    q: "Czy papier może być przygotowany pod nasz branding?",
    a: "Tak - papier przygotowuję indywidualnie pod identyfikację wydarzenia: logo, kolory, motyw przewodni. Logo trafia więc na coś, co goście wieszają w domach, zamiast schować do szuflady.",
  },
  {
    q: "Czy wystawiacie fakturę?",
    a: "Tak - faktura i umowa to standard. Korzystam ze zwolnienia z VAT, więc kwota z cennika jest kwotą końcową, bez doliczonego podatku. Po Waszej stronie jest jedna osoba kontaktowa, po mojej też: wszystko domykamy mailowo, bez łańcuszków.",
  },
  {
    q: "Nasz event trwa krócej albo dłużej niż standard - co wtedy?",
    a: "Nic straconego - formaty nietypowe (krótkie gale, całodniowe konferencje, dwa dni targów) wyceniam indywidualnie w 48 godzin od zapytania.",
  },
];

export default function LivePaintingEventy({ loaderData }: Route.ComponentProps) {
  const { prices, reviews } = loaderData;
  return (
    <main className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Live art na event firmowy", path: "/malowanie-na-zywo-eventy" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Live art na event firmowy",
          serviceType: "Akwarelowe portrety gości malowane na żywo podczas eventów firmowych",
          provider: { "@id": SITE_URL + "#business" },
          areaServed: "PL",
          offers: EVENT_PACKAGES.map((p) => ({
            "@type": "Offer",
            name: `Pakiet ${p.name}`,
            price: String(prices[p.key] ?? p.price),
            priceCurrency: "PLN",
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <WatercolorStain color="ochre" width={500} height={440} style={{ top: 60, right: -140 }} />

      {/* hero: obietnica + wachlarz ilustracji */}
      <section className="pageshero">
        <div className="wrap split-hero">
          <div>
            <Crumbs items={[{ name: "Eventy" }]} />
            <h1 className="soak d1">Live art na event firmowy - malowanie na żywo i portrety gości</h1>
            <p className="lead soak d2">
              Seria akwarelowych portretów gości malowanych w trakcie wydarzenia - od 20 do 40
              ilustracji A5 na papierze przygotowanym pod branding eventu. Goście wpadają do kącika
              live art na szybkie zdjęcie, wracają do rozmów, a wychodzą z pamiątką, która ląduje
              na lodówce, nie w koszu przy wyjściu. Faktura, umowa, jedna osoba kontaktowa.
            </p>
            <div className="hero-cta soak d3">
              <Link className="btn" to={inquiryHref()}>
                {INQUIRY_CTA}
              </Link>
              <a className="btn ghost" href="#pakiety">
                Zobacz pakiety i ceny
              </a>
            </div>
          </div>
          <CardFan
            cards={[
              {
                src: "/gfx/prace/karta-event-solo.webp",
                alt: "Akwarelowa ilustracja gościa eventu firmowego",
              },
              {
                src: "/gfx/prace/karta-event-duet.webp",
                alt: "Akwarelowa ilustracja pary gości z jubileuszu firmowego",
              },
              {
                src: "/gfx/prace/karta-event-roz.webp",
                alt: "Akwarelowa ilustracja gościa w różowej sukience",
              },
            ]}
          />
        </div>
      </section>

      {/* liczby */}
      <section style={{ paddingTop: 20, paddingBottom: 0 }}>
        <div className="wrap">
          <div className="bstats b4">
            <div className="bstat soak">
              <b>20 - 40</b>
              <span>ilustracji gości powstaje podczas jednego wydarzenia</span>
            </div>
            <div className="bstat soak d1">
              <b>120</b>
              <span>osób na największym dotąd obsłużonym evencie firmowym</span>
            </div>
            <div className="bstat soak d2">
              <b>10 - 15 min</b>
              <span>tyle trwa namalowanie jednego akwarelowego portretu</span>
            </div>
            <div className="bstat soak d3">
              <b>48 h</b>
              <span>maksymalny czas odpowiedzi na zapytanie z wyceną</span>
            </div>
          </div>
        </div>
      </section>

      {/* proces */}
      <section>
        <div className="wrap">
          <div className="sec-head soak">
            <div className="eyebrow">Jak to działa</div>
            <h2>Od zapytania do pamiątek w cztery kroki</h2>
          </div>
          <div className="timeline">
            <div className="tl soak">
              <h3>Termin</h3>
              <p>
                Piszecie do mnie z datą i miejscem eventu. Wracam w
                24 - 48 h z wyceną i propozycją formuły.
              </p>
            </div>
            <div className="tl soak d1">
              <h3>Ustalenia</h3>
              <p>
                Papier pod branding, kolorystyka, godziny i miejsce kącika - wszystko domykamy
                mailowo. Umowa i faktura w standardzie.
              </p>
            </div>
            <div className="tl soak d2">
              <h3>Event</h3>
              <p>
                Goście podchodzą do kącika na szybkie zdjęcie i wracają do rozmów. Maluję z
                fotografii, a gotowe prace odbiera się z kącika.
              </p>
            </div>
            <div className="tl soak d3">
              <h3>Po evencie</h3>
              <p>
                Czego nie zdążę namalować na żywo, dokańczam w pracowni i dosyłam - komplet
                pamiątek trafia do gości.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* dla kogo */}
      <section style={{ paddingTop: 10 }}>
        <WatercolorStain color="blue" width={460} height={400} style={{ top: 60, left: -150 }} />
        <div className="wrap">
          <div className="sec-head soak">
            <div className="eyebrow">Dla kogo</div>
            <h2>Formaty, na których to gra najlepiej</h2>
          </div>
          <div className="steps">
            <div className="step soak">
              <div className="brush" style={{ background: "var(--color-wash-ochre)" }} />
              <h3>Gale i jubileusze</h3>
              <p>
                Wieczory, na których liczy się klasa - portrety gości dołączają do eleganckiej
                oprawy i zostają po evencie jako pamiątka z wydarzenia.
              </p>
            </div>
            <div className="step soak d1">
              <div className="brush" style={{ background: "var(--color-wash-blue)" }} />
              <h3>Eventy integracyjne</h3>
              <p>
                Kącik live art naturalnie zbiera ludzi i daje temat do rozmów - a każdy wraca z
                imprezy z własnym portretem zamiast służbowego gadżetu.
              </p>
            </div>
            <div className="step soak d2">
              <div className="brush" style={{ background: "var(--color-wash-rose)" }} />
              <h3>Premiery i konferencje</h3>
              <p>
                Papier pod branding sprawia, że logo wydarzenia wisi potem w domach gości - to
                zasięg, którego nie da żadna smycz ani kubek.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* pakiety */}
      <section id="pakiety" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="sec-head soak">
            <div className="eyebrow">Pakiety</div>
            <h2>Trzy pakiety, jawne stawki</h2>
            <p>Każdy z kącikiem live art, fakturą i umową - bez "napisz po wycenę".</p>
          </div>
          <div className="soak d1">
            <PackagesAccordion packages={EVENT_PACKAGES} prices={prices} palette="e" eventTypeParam="event-firmowy" />
          </div>
          <p className="deposit-note soak">
            Gdy chętnych jest więcej, niż zakłada pakiet, każda kolejna ilustracja to{" "}
            <b>{EXTRA_ILLUSTRATION_B2B_PLN} zł</b> - a czego nie zdążę namalować na żywo, dokańczam
            w pracowni i dosyłam po evencie. Formaty nietypowe (wielodniowe targi, krótkie gale)
            wyceniam indywidualnie w 48 godzin. Najczęściej maluję na eventach{" "}
            <Link to="/malowanie-na-zywo-warszawa">w Warszawie</Link> i{" "}
            <Link to="/malowanie-na-zywo-trojmiasto">Trójmieście</Link>.
          </p>
        </div>
      </section>

      {/* opinie */}
      {reviews.length > 0 && (
        <section style={{ paddingTop: 20 }}>
          <div className="wrap">
            <div className="sec-head soak">
              <div className="eyebrow">Opinie</div>
              <h2>Organizatorzy o swoich eventach</h2>
            </div>
            <div className="quotes">
              {reviews.map((r, i) => (
                <div className={`quote soak${i === 1 ? " d1" : i === 2 ? " d2" : ""}`} key={r.author}>
                  <div className="stars" aria-label="5 gwiazdek">
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </div>
                  <p>{r.text}</p>
                  <div className="who">
                    {r.author} &middot; {r.where} &middot; {r.when}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="sec-head soak">
            <div className="eyebrow">FAQ</div>
            <h2>Pytania, które padają najczęściej</h2>
          </div>
          <Faq items={FAQ_ITEMS} />
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="banner soak">
            <WatercolorStain color="ochre" width={420} height={380} style={{ bottom: -140, left: -80 }} />
            <h2>Wasi goście zapamiętają ten wieczór</h2>
            <Link className="btn light" to={inquiryHref()}>
              {INQUIRY_CTA}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export const headers = cacheContent;
