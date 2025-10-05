"use client";
import ParallaxImage from "@/components/ParallaxImage";

const page = () => {
  return (

      <div>
        <section className="hero">
          <div className="img">
            <ParallaxImage src="/8.jpg" alt="image" />
          </div>

          <div className="nav">
            <p>Tour</p>
            <p>Updates</p>
            <p>Contact</p>
            <p>Merch</p>
          </div>
        </section>

        <section className="projects">
          <div className="img">
            <ParallaxImage src="/7.jpg" alt="image" />
          </div>

          <div className="projects-brief">
            <p className="leading-[1]">
              Liam Hermsworth 2025 breakout track "sundown" clibed the global
              charts, achieved multi-platinum status, and amassed over 1 billion
              streams in its first year.
            </p>
          </div>

          <div className="col projects-cover">
            <div className="img">
              <ParallaxImage src="/3.jpg" alt="image" />
            </div>
          </div>

          <div className="col projects-list">
            <div className="project">
              <h1>Sunrise</h1>
              <p>Apple Music / Spotify / Youtube</p>
            </div>
            <div className="project">
              <h1>Echoes Within</h1>
              <p>Apple Music / Spotify / Youtube</p>
            </div>
            <div className="project">
              <h1>Fading Memories</h1>
              <p>Apple Music / Spotify / Youtube</p>
            </div>
            <div className="project">
              <h1>Shadows Edge</h1>
              <p>Apple Music / Spotify / Youtube</p>
            </div>
          </div>
        </section>

        <section className="flex bg-[#68461f]">
          <div className="flex-1 relative flex items-center justify-center flex-col">
            <p className="mb-3 underline">Introduction</p>
            <p className="max-w-sm mx-auto text-center leading-[1]">
              Liam Hermsworth 2025 breakout track "sundown" clibed the global
              charts, achieved multi-platinum status, and amassed over 1 billion
              streams in its first year.
            </p>
          </div>
          <div className="flex-1 relative bg-red-500">
            <div className="portrait-container h-full">
              <div className="img h-full">
                <ParallaxImage src="/5.jpg" alt="image" />
              </div>
            </div>
          </div>
        </section>
        <section className="banner">
          <div className="img">
            <ParallaxImage src="/10.jpg" alt="image" />
          </div>

          <div className="flex flex-col items-center h-full text-center w-full gap-8 justify-center relative">
            <p>Be the</p>
            <h1 className="uppercase">First to know</h1>
            <p className="leading-[1.2] max-w-md mx-auto mt-4">
              Want to hear the latest news on my upcoming music releases,
              touring, and merch?
            </p>
            <button className="bg-white font-sans font-bold">
              Join the newsletter
            </button>
          </div>
        </section>
        <section className="footer bg-[#68461f] relative flex p-6">
          <div className="relative flex-[4] h-full w-full z-[2] flex flex-col justify-between">
            <p>Instagram / Tiktok / Discord</p>

            <div className="flex flex-col gap-14">
              <p>Menu</p>
              <h1>Tour</h1>
              <h1>Updates</h1>
              <h1>Merch</h1>
              <h1>Contact</h1>
            </div>

            <p>&copy; Designed by Codegrid</p>
          </div>
          <div className="flex-[2] h-full w-full flex flex-col justify-between">
            <p>
              Join the newsletter
              <br />
              <button>Subscribe</button>
            </p>

            <div className="h-1/2 relative">
              <div className="img">
                <ParallaxImage src="/6.jpg" alt="image" />
              </div>
            </div>

            <p>Spotify / Apple Music / Youtube</p>
          </div>
        </section>
      </div>
  );
};

export default page;
