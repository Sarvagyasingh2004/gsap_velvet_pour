import React, { useRef } from "react";
import { cocktailLists, mockTailLists } from "../../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useMediaQuery } from "react-responsive";

const Cocktails = () => {
  const cocktailsItemsRef = useRef(null);
  const mocktailsItemsRef = useRef(null);
  const isMobile = useMediaQuery({ maxWidth: 767 });
  useGSAP(() => {
    const startValue = isMobile ? "top 40%" : "top 30%";
    const endValue = isMobile ? "bottom 80%" : "bottom 80%";
    const parallaxTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#cocktails",
        start: startValue,
        end: endValue,
        scrub: true,
      },
    });
    parallaxTimeline.from("#c-left-leaf", {
      x: -100,
      y: 100,
    });
    parallaxTimeline.from("#c-right-leaf", {
      x: 100,
      y: 100,
    });

    const drinksSplit = new SplitText(".effect", { type: "lines" });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".effect",
          start: "top 80%",
          scrub: true,
        },
      })
      .from(drinksSplit.lines, {
        opacity: 0,
        yPercent: 100,
        duration: 1.8,
        ease: "expo.out",
      });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: cocktailsItemsRef.current,
          start: "top 110%",
          scrub: true,
        },
      })
      .from(cocktailsItemsRef.current.querySelectorAll("li"), {
        opacity: 0,
        yPercent: 100,
        duration: 1.8,
        ease: "expo.out",
        stagger: 0.2,
        delay: 0.5,
      });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: mocktailsItemsRef.current,
          start: "top 110%",
          scrub: true,
        },
      })
      .from(mocktailsItemsRef.current.querySelectorAll("li"), {
        opacity: 0,
        yPercent: 100,
        duration: 1.8,
        ease: "expo.out",
        stagger: 0.2,
        delay: 0.5,
      });
  });
  return (
    <section id="cocktails" className="noisy">
      <img
        src="/images/cocktail-left-leaf.png"
        alt="l-leaf"
        id="c-left-leaf"
        className="z-10"
      />
      <img
        src="/images/cocktail-right-leaf.png"
        alt="r-leaf"
        id="c-right-leaf"
      />

      <div className="list">
        <div className="popular">
          <h2 className="effect">Most popular cocktails:</h2>

          <ul ref={cocktailsItemsRef}>
            {cocktailLists.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className="md:me-28">
                  <h3>{name}</h3>
                  <p>
                    {country} | {detail}
                  </p>
                </div>
                <span>- {price}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="loved">
          <h2 className="effect">Most loved mocktails:</h2>

          <ul ref={mocktailsItemsRef}>
            {mockTailLists.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className="me-28">
                  <h3>{name}</h3>
                  <p>
                    {country} | {detail}
                  </p>
                </div>
                <span>- {price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Cocktails;
