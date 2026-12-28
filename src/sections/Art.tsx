import { Photo } from "../ui/Photo.tsx";
import { Seal } from "../ui/Seal.tsx";

export function Art() {
  return (
    <section className="on-gold art">
      <Photo name="estilo" sizes="(width >= 64rem) 45vw, 100vw" className="art-photo" />
      <div className="art-copy">
        <Seal className="art-seal" />
        <h2 className="title-lg mt-10">Do degradê ao desenho</h2>
        <p className="mt-5 max-w-[30rem] text-xl text-pretty">
          Tem quem peça o corte de sempre e tem quem queira um raio na lateral. Traga a ideia, que a
          máquina e a navalha resolvem.
        </p>
      </div>
    </section>
  );
}
