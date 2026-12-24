import Link from "next/link";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="mesoftware - início" className="inline-flex items-center">
      <img
        src={light ? "/mesoftware-logo-light.svg" : "/mesoftware-logo.svg"}
        alt="mesoftware — Tecnologia inteligente. Empresas mais eficientes."
        width="186"
        height="40"
        className="h-10 w-[186px] object-contain object-left"
      />
    </Link>
  );
}
