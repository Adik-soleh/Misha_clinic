type WaveProps = {
  fill?: string;
  flip?: boolean;
  className?: string;
};

export function Wave({ fill = "#fdfaf6", flip = false, className = "" }: WaveProps) {
  return (
    <div
      className={`w-full leading-none ${className}`}
      style={{ transform: flip ? "rotate(180deg)" : undefined }}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block w-full h-[60px] md:h-[80px]"
      >
        <path
          d="M0,32 C240,80 480,0 720,32 C960,64 1200,16 1440,48 L1440,80 L0,80 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
