export function IntroVideo() {
  return (
    <section className="mx-auto max-w-[1000px] px-[5vw] pt-10">
      <div className="overflow-hidden rounded-3xl border border-line bg-teal shadow-[0_30px_60px_-30px_rgba(15,61,62,.6)]">
        <video
          className="aspect-video w-full"
          controls
          playsInline
          preload="metadata"
          // poster="/poster.svg"
          aria-label="RDMC AI intro video"
        >
          {/* Put your video at /public/intro.mp4 */}
          <source src="/intro.mov" type="video/mp4" />
          Your browser does not support video playback.
        </video>
      </div>
    </section>
  );
}
