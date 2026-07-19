import React from "react";
import ProjectItem from "./ProjectItem";

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Selected projects"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          Projects
        </h2>
      </div>

      <div>
        <ul className="group/list">
          <ProjectItem
            image="/images/ex-libris-icon.png"
            imageClassName="rounded-[22%]"
            title="Ex Libris"
            link="https://play.google.com/store/apps/details?id=com.lightyeartech.exlibris"
            description="A futuristic cataloguing app that gives your physical book collection an organized digital home: mirror your real shelves, track reading, keep collectibles, and save quotes on elegant cards. Deliberately not an e-reader — a home for the books you own."
            tags={[
              "Android/iOS",
              "React Native",
              "Expo",
              "Google Books API",
              "TypeScript",
            ]}
          />
          <ProjectItem
            title="Priority Note"
            description="A minimalist productivity app that combines note-taking with prioritized to-do lists. Capture ideas and organize tasks with a simple visual priority system (High, Medium, Low). Perfect for students, professionals, and anyone who wants to turn ideas into focused action."
            tags={["Android/iOS", "React Native", "Expo"]}
          />
        </ul>

        {/* {TODO: Add full project archive link} */}
        {/* <div className="mt-12">
          <a
            className="inline-flex items-baseline font-semibold leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
            href="/archive"
            aria-label="View Full Project Archive"
          >
            <span>View Full Project Archive</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                clipRule="evenodd"
              ></path>
            </svg>
          </a>
        </div> */}
      </div>
    </section>
  );
};

export default Projects;
