import Container from "@/components/layout/Container";

export default function AboutContactSection() {
  return (
    <div className="h-full flex items-center">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="text-sm font-semibold tracking-wide text-(--accent)">
              ABOUT / CONTACT
            </div>
            <div className="mt-3 h-0.5 w-10 rounded-full bg-(--accent)" />

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-(--text)">
              A little more about me
            </h2>

            <p className="mt-4 leading-7 text-(--muted)">
              I’m a fullstack developer based in Stockholm. I care about clean UI,
              accessibility and building products that feel calm and reliable.
            </p>
          </div>

          <div className="rounded-3xl bg-(--card) p-7 ring-1 ring-(--border) shadow-sm">
            <div className="text-sm font-semibold tracking-wide text-(--muted)">
              CONTACT
            </div>

            <div className="mt-5 space-y-3">
              <a
                href="mailto:Meaza.efrem@gmail.com"
                className="block rounded-2xl bg-(--bg)/60 p-4 ring-1 ring-(--border) transition hover:ring-(--accent)"
              >
                <div className="text-xs font-semibold text-(--muted)">EMAIL</div>
                <div className="mt-1 font-semibold text-(--text)">
                  Meaza.efrem@gmail.com
                </div>
              </a>

              <a
                href="tel:0762794891"
                className="block rounded-2xl bg-(--bg)/60 p-4 ring-1 ring-(--border) transition hover:ring-(--accent)"
              >
                <div className="text-xs font-semibold text-(--muted)">PHONE</div>
                <div className="mt-1 font-semibold text-(--text)">
                  0762794891
                </div>
              </a>

              <div className="rounded-2xl bg-(--bg)/60 p-4 ring-1 ring-(--border)">
                <div className="text-xs font-semibold text-(--muted)">LOCATION</div>
                <div className="mt-1 font-semibold text-(--text)">
                  Stockholm
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
