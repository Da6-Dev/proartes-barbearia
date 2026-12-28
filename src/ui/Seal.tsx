function RibbonTail() {
  return <path className="seal-tail" d="M112 214 58 226 74 246 62 270 116 256Z" />;
}

function ScissorHalf() {
  return (
    <>
      <path className="seal-tool" d="M-5 6-9-58 1-74 7 4Z" />
      <path className="seal-handle" d="M2 0 12 58" />
      <circle className="seal-handle" cx="17" cy="78" r="18" />
    </>
  );
}

/**
 * Emblema refeito a partir do logo que aparece no Instagram, só para a apresentação.
 * Troque pelo arquivo original antes de publicar.
 */
export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg className={`seal ${className}`} viewBox="0 0 400 440" aria-hidden="true">
      <defs>
        <path id="seal-name" d="M14 182Q200 108 386 182" />
        <path id="seal-ribbon" d="M96 246Q200 208 304 246" />
      </defs>
      <rect className="seal-base" width="400" height="440" />
      <path
        className="seal-line"
        d="M64 34H336M84 50H316M84 50 200 420 316 50M116 50 200 330 284 50"
      />
      <g className="seal-razor">
        <g transform="translate(200 318)">
          <path className="seal-tool" d="M-8 6V-62Q-8-74 4-74L12-68V6Z" />
          <path className="seal-grip" d="M-9 0C-15 36-12 74 8 104L19 98C8 72 7 36 11 0Z" />
        </g>
      </g>
      <g className="seal-scissors">
        <g transform="translate(200 318)">
          <ScissorHalf />
          <g transform="scale(-1 1)">
            <ScissorHalf />
          </g>
          <circle className="seal-pin" r="5" />
        </g>
      </g>
      <RibbonTail />
      <g transform="translate(400 0) scale(-1 1)">
        <RibbonTail />
      </g>
      <path className="seal-ribbon" d="M88 206Q200 164 312 206L304 258Q200 218 96 258Z" />
      <text className="seal-name">
        <textPath href="#seal-name" startOffset="50%">
          PRÓArtes
        </textPath>
      </text>
      <text className="seal-label">
        <textPath href="#seal-ribbon" startOffset="50%">
          BARBEARIA
        </textPath>
      </text>
    </svg>
  );
}
