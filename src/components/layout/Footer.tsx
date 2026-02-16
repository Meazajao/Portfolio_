import Container from "@/components/layout/Container";

export default function Footer() {
  return (
    <div className="h-full flex items-end pb-16">
      <Container>
        <div className="w-full text-center">
          <p className="text-sm text-(--muted)">
            © {new Date().getFullYear()} Meaza Efrem
          </p>

          <div className="mt-4 flex justify-center gap-6 text-sm">
            <a
              href="mailto:Meaza.efrem@gmail.com"
              className="text-(--accent) hover:underline"
            >
              Email
            </a>
            <a
              href="tel:0762794891"
              className="text-(--accent) hover:underline"
            >
              Phone
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
