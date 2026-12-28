import Image from "next/image";

export function Masthead() {
  return (
    <header>
      <div className="brand"><Image src="/logo.svg" alt="" width={36} height={36} />Lost &amp; Found</div>
      <span className="preview">Campus preview</span>
    </header>
  );
}
