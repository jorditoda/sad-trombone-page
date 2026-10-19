interface Props {
  src: string;
}

function IphoneFrame({ src }: Props) {
  return (
    <div className="relative h-full overflow-hidden">
      <div className="absolute top-2 bottom-2 left-2.5">
        <img
          src={src}
          alt="Sad Trombone app screenshot"
          className="rounded-2xl h-full"
          loading="lazy"
          decoding="async"
        />
      </div>
      {/* The device frame is decoration on top of the screenshot. */}
      <img
        src="/misc/iphone-frame.webp"
        alt=""
        aria-hidden="true"
        className="relative z-10 h-full"
      />
    </div>
  );
}

export default IphoneFrame;
