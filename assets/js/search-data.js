// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "* denotes equal contribution.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Download the PDF version using the icon on the right.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "My open-source code on GitHub.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "news-started-my-b-eng-in-software-engineering-at-the-school-of-computer-science-shanghai-jiao-tong-university",
          title: 'Started my B.Eng. in Software Engineering at the School of Computer Science, Shanghai...',
          description: "",
          section: "News",},{id: "news-received-the-national-scholarship-the-highest-national-academic-honor-from-the-ministry-of-education-of-china",
          title: 'Received the National Scholarship, the highest national academic honor from the Ministry of...',
          description: "",
          section: "News",},{id: "news-joined-prof-yulun-zhang-s-group-at-sjtu-as-an-undergraduate-researcher-working-on-video-super-resolution-with-diffusion-models",
          title: 'Joined Prof. Yulun Zhang’s group at SJTU as an undergraduate researcher, working on...',
          description: "",
          section: "News",},{id: "news-won-first-prize-in-the-national-finals-of-the-chinese-mathematics-competitions",
          title: 'Won First Prize in the National Finals of the Chinese Mathematics Competitions.',
          description: "",
          section: "News",},{id: "news-joined-microsoft-coreai-in-shanghai-as-a-research-intern-working-on-multi-agent-systems-and-coding-agents",
          title: 'Joined Microsoft CoreAI in Shanghai as a Research Intern, working on multi-agent systems...',
          description: "",
          section: "News",},{id: "news-received-the-national-scholarship-for-the-second-time",
          title: 'Received the National Scholarship for the second time.',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%68%75%6E%64%69%77%75@%73%6A%74%75.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Shundi-Wu", "_blank");
        },
      },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Shundi_Wu_CV.pdf", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
