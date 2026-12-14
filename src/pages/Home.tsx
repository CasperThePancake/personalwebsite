import { ExperienceCard } from "../components/general/ExperienceCard";
import { IconAlertCircle } from "@tabler/icons-react";
import { homeColors } from "../assets/colors";
import { useEffect, useRef } from "react";
import { factSheet } from "../assets/factSheet";
import { ProjectCard } from "../components/general/ProjectCard";
import { useNavigateTo } from "../navigation";
import { PulsingDot } from "../components/general/PulsingDot";

export const Home = () => {
  const navigateTo = useNavigateTo();

  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollItemRef = useRef<HTMLDivElement>(null);
  const scrollSpeed = 0.5;

  useEffect(() => {
    const itemWidth = scrollItemRef.current!.offsetWidth;
    const el = scrollRef.current;
    if (!el) return;

    let pos = 0;
    let frame: number;

    const step = () => {
      pos += scrollSpeed;
      if (pos >= itemWidth) pos -= itemWidth;
      el.scrollLeft = pos;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <section className="border-b-1 border-black pt-2 pb-2">
        <div className="p-6 flex flex-col items-center">
          <h1 className="text-2xl font-bold mb-2">Casper Vermeeren</h1>
          <p className="italic">
            Physics student with way too much free time on his hands
          </p>
        </div>
      </section>

      <section className="border-t-1 border-b-1 border-black pt-2 pb-2">
        <div className="p-6 pt-2 pb-2">
          <h1 className="text-2xl font-bold mb-2">About me</h1>
          <p>
            Hi, I'm Casper! I'm an undergraduate student in physics at KU
            Leuven, Belgium. I'm most passionate about computational physics and
            using physics to understand the macroscopic world around us.
            <br />
            In another timeline, I most likely would've been studying computer
            science, as illustrated by my ongoing journey of translating the
            world of physics into various programming languages.
            <br />
            When I'm not studying (or sleeping), you'll find me hanging out with
            friends, volunteering, reading, running, playing the piano, gaming,
            or just working on whatever my current project is!
            <br />
            This is my personal website, where I share details on past and
            current projects, and even host some of those projects for you to
            play around with. Welcome!
          </p>
        </div>
      </section>

      <section className="border-t-1 border-b-1 border-black pt-2 pb-2 p-6">
        <h1 className="text-2xl font-bold mb-2">My experience</h1>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(24rem,1fr))] gap-10 auto-rows-fr">
          <ExperienceCard
            type="Volunteering"
            title="Mooimakers"
            description={`Mooimakers is a non-profit in Belgium where volunteers help clean up the streets by picking up litter in their own neighborhoods. Since joining in 2023, I've cleaned up a distance of ${factSheet.mooimakersKm}km over ${factSheet.mooimakersAmount} walks.`}
            startTime="May 2023"
            location="Waregem"
          />
          <ExperienceCard
            type="Volunteering"
            title="Quivr (Frontend)"
            description={`Quivr is an app for university students in Belgium to help track schedules, find events, see library busyness, view cantine meals, etc. The app is built fully by a passionate team of volunteering students from Leuven. I applied to join on a whim in 2026 and have absolutely loved my time there since.`}
            startTime="October 2026"
            location="Leuven"
          />
          <ExperienceCard
            type="Summer job"
            title="TVH Parts"
            description={`During three of my summer breaks, I worked at the parts distribution plant of TVH, a multinational company with its headquarters located in my home town. It taught me how to work efficiently and in a structured manner, as well as planning in a logistical environment.`}
            startTime="2024"
            endTime="2026"
            location="Waregem"
          />
          <ExperienceCard
            type="Studies"
            title="High school"
            description={`I went to high school at Campus Hemelvaart in Waregem, where I picked Latin studies in my first years and switched to Greek-Science in the final years. The mix between learning about ancient culture and modern-day maths and science gave me a refreshing and open view on the world we live in.`}
            startTime="2018"
            endTime="2024"
            location="Waregem"
          />
          <ExperienceCard
            type="Studies"
            title="Master Physics"
            description={`After obtaining great results in high school and especially in maths and science, I chose to master in physics starting in 2024. I started at KU Leuven's local department in Kortrijk, a cozy and direct environment perfect for those freshman years. Now I'm continuing my studies at the main department in Leuven, minoring in computer science and astronomy.`}
            startTime="2024"
            location="Waregem"
          />
          <ExperienceCard
            type="Skill"
            title="Piano"
            description={`I started playing the piano when I was 7 years old, following lessons at my town's hobby art school. I continued all throughout high school, stopping in 2026 because of my move to a dorm in Leuven. These days I have less time to play, but I still like to relax by playing every now and then.`}
            startTime="2013"
          />
          <ExperienceCard
            type="Skill"
            title="Python"
            description={`I started learning Python by myself at the end of high school, but really got to use it when it was taught as a course in my physics bachelor. Since then I've used it for many projects, both university assignments and personal works.`}
            startTime="2023"
          />
          <ExperienceCard
            type="Skill"
            title="HTML / CSS / JavaScript"
            description={`When I was bored during the covid pandemic, I got into programming my own websites. I had made some before using UI tools like Weebly or Wix, but programming from the ground up gave me much more control over what I wanted to make.`}
            startTime="2021"
          />
          <ExperienceCard
            type="Skill"
            title="LaTeX"
            description={`One of the first things I was taught in university was LaTeX, for writing reports, creating slides, and even designing scientific posters. I guess that mentality was properly drilled in, because anytime I see a scientific presentation made in PowerPoint I visibly gag in disgust.`}
            startTime="2024"
          />
          <ExperienceCard
            type="Skill"
            title="React / TypeScript"
            description={`When I started volunteering for Quivr, I only had experience with plain HTML, CSS, and JavaScript. After only two weeks I was finding my way through a legacy codebase in React (Native) to fix bugs and add full new features for our student app.`}
            startTime="2026"
          />
          <ExperienceCard
            type="Skill"
            title="Java"
            description={`Java is another programming language I learnt as part of a university course, this time on object-oriented programming. The almost linguistic approach to designing and implementing safe and well-designed architecture was quite enjoyable. I've used Java for some of my projects after that course.`}
            startTime="2026"
          />
        </div>
      </section>

      <section className="border-t-1 border-b-1 border-black pt-2 pb-2 p-6">
        <h1 className="text-2xl font-bold mb-2">Personal projects</h1>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(24rem,1fr))] gap-10 auto-rows-fr">
          <ProjectCard
            type="Active"
            title="Personal website"
            description={`In 2026 I launched my own personal website, both to improve my React/TS skills and also to prove you don't need AI to make a personal website - unlike what almost everyone these days seems to think.`}
            startTime="December 2026"
            link={() => navigateTo("home")}
          />
          <ProjectCard
            type="Finished"
            title="PAPE2D"
            description={`I was inspired by a classical mechanics course to research and implement a custom 2D rigid-body physics engine from scratch. I wrote a 70-page PDF detailing all the maths and physics, then implemented it from the ground up in Java.`}
            startTime="December 2025"
            endTime="September 2026"
            link="https://github.com/CasperThePancake/PAPE2D"
          />
          <ProjectCard
            type="Finished"
            title="Book trilogy"
            description={`At the end of high school, when I had even more free time to waste, I wrote three consecutive novels as gifts to my best friends. The writing is not outstanding and the story isn't fantastic, but I had never poured as much creativity into one project. I'm proud of the end result, and the story's premise will stay relevant in our modern times.`}
            startTime="2024"
            endTime="2025"
          />
          <ProjectCard
            type="Finished"
            title="Vyrmie"
            description={`Vyrmie is a smaller project I built primarily for myself. It's a schedule and self-organization tool for the terminal, built in Python with the Textual library.`}
            startTime="February 2026"
            endTime="July 2026"
            link="https://github.com/CasperThePancake/Vyrmie"
          />

          <ProjectCard
            type="Planned"
            title="PAFE2D"
            description={`After finishing PAPE2D, one of my semester courses was on fluid dynamics. When that's finished, I wish to program my own simple fluid simulations from the ground up, perhaps as an extension to PAPE2D.`}
          />
        </div>
      </section>

      <section className="border-t-1 border-b-1 border-black pt-2 pb-2 p-6 flex flex-col">
        <h1 className="text-2xl font-bold mb-2">Girlfriend tracker™</h1>
        <div className="flex flex-col items-center mt-2 mb-2 border-black border-2 rounded-lg w-fit p-4 self-center bg-gray-200">
          <div className="flex flex-row gap-2 items-center">
            <PulsingDot
              color={factSheet.girlfriend ? "#66ed61" : "red"}
              size={20}
            />
            <p className="uppercase font-bold">
              {factSheet.girlfriend ? "signal found" : "no signal found"}
            </p>
          </div>
          {factSheet.girlfriend ? (
            <p className="text-gray-400">
              Connected since {factSheet.girlFriendSince}
            </p>
          ) : (
            <p className="text-gray-400">
              Missed connections: {factSheet.girlFriendMisses}
            </p>
          )}
        </div>
        <p>
          Have a complaint or wish to submit an update?{" "}
          <a
            href="/contact"
            target="_blank"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("contact");
            }}
          >
            Contact me!
          </a>
        </p>
      </section>

      <section className="bg-striped-warning border-t-1 border-b-1 border-black pt-2 pb-2">
        <div
          ref={scrollRef}
          className="overflow-hidden flex flex-row flex-nowrap"
        >
          {Array.from({ length: 5 }, (_, i) => (
            <div
              ref={i == 0 ? scrollItemRef : null}
              className="flex flex-row items-center shrink-0"
              key={i}
            >
              <IconAlertCircle
                size={36}
                fill={homeColors.warningFill}
                className="ml-2 mr-2"
              />
              <h1 className="text-4xl uppercase font-bold mr-2">
                Warning: This website is 100% hand-made
              </h1>
            </div>
          ))}
        </div>
        <div className="p-6 pt-2 pb-2">
          <h2 className="text-lg italic text-center">
            No clankers were harmed during its development
          </h2>
          <p className="font-semibold">
            As you can tell by its outstanding graphic design, no soulless
            prediction machine was used during the development of this website.
            <br />
            <br />
            Let me be clear: there is nothing wrong with asking ChatGPT about
            something you don't know - I do it too.
            <br />
            <br />
            But if you're vibe-coding your entire project, do you even enjoy
            programming? Are you even programming at all?
            <br />
            <br />
            And don't call yourself a "prompt engineer", that's like saying 'I
            comprehend the English language'. <br />
            <br />
            To me, building projects by hand is a fulfilling art which no matrix
            multiplier should replace.
          </p>
        </div>
      </section>
    </>
  );
};
