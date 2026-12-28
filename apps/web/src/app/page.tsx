import Image from "next/image";
import { Board } from "@/features/reports/Board";
import { Masthead } from "@/components/layout/Masthead";

export default function Home() {
  return (
    <>
      <a className="skip" href="#board">Skip to notices</a>
      <Masthead />
      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">SVNIT SURAT &nbsp; / &nbsp; CAMPUS NOTICEBOARD</p>
            <h1>Lost something?<br /><em>Start here.</em></h1>
            <p className="intro">Browse sample reports from around campus. Search by item or narrow the list to a place you visited.</p>
          </div>
          <Image src="/campus.svg" width={490} height={245} priority alt="" />
        </section>
        <Board />
      </main>
      <footer>SVNIT Lost &amp; Found <span>Preview only · All reports are fictional</span></footer>
    </>
  );
}
