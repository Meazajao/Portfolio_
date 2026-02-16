import Container from "./Container";

export default function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-16">
      <Container>
        <div className="flex h-16 items-center">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-extrabold tracking-tight text-(--text)">
              Meaza
            </span>
            <span className="text-sm font-medium tracking-tight text-(--muted)">
              / Fullstack Developer
            </span>
          </div>
        </div>
      </Container>
    </header>
  );
}
