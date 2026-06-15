"use client";
import AnimatedMainContents from "@/components/AnimatedMainContents/AnimatedMainContents";

export const Text1 = () => {
  return (
    <section>
      <div className="flex flex-col text-center justify-center text-4xl font-bold bg-[#23002A] text-[#E694FA] min-h-screen">
        <AnimatedMainContents>
          <h1>Lorem ipsum dolor</h1>
        </AnimatedMainContents>
      </div>
    </section>
  );
};

export const Text2 = () => {
  return (
    <section>
      <div className="flex flex-col text-center justify-center text-4xl font-bold bg-[#002428] text-[#93FFE2] min-h-screen">
        <AnimatedMainContents animateOnScroll>
          <h1>sit amet consectetur</h1>
        </AnimatedMainContents>
      </div>
    </section>
  );
};

export const Text3 = () => {
  return (
    <section>
      <div className="flex flex-col text-center justify-center text-4xl font-bold bg-[#2B1700] text-[#FEAB44] min-h-screen">
        <AnimatedMainContents scrub>
          <h1>adipisicing elit</h1>
        </AnimatedMainContents>
      </div>
    </section>
  );
};
