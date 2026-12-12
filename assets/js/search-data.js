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
  },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-experience",
          title: "Experience",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/experience/";
          },
        },{
      id: "news-navigation-patent",
      title: "I am a co-inventor on a Chinese patent granted to NUAA for streaming vision-and-language navigation.",
      section: "Academic News",
      handler: () => {
        window.location.href = "/news/#news-navigation-patent";
      },
    },{
      id: "news-feddca",
      title: "FedDCA, a paper I co-authored on robust federated learning, appeared online in Frontiers of Computer Science.",
      section: "Academic News",
      handler: () => {
        window.location.href = "/news/#news-feddca";
      },
    },{
      id: "news-announcement-1",
      title: "My first-author paper on counterfactual calibration for zero-shot recognition was accepted at NeurIPS 2025.",
      section: "Academic News",
      handler: () => {
        window.location.href = "/news/#news-announcement-1";
      },
    },{
      id: "news-announcement-2",
      title: "A paper I co-authored on multi-label image classification was accepted at ICML 2024.",
      section: "Academic News",
      handler: () => {
        window.location.href = "/news/#news-announcement-2";
      },
    },{
      id: "news-aeroengine-transfer",
      title: "Journal of Aerospace Engineering published a paper I co-authored on aeroengine fault detection.",
      section: "Academic News",
      handler: () => {
        window.location.href = "/news/#news-aeroengine-transfer";
      },
    },{
      id: "news-autominer",
      title: "My first-author paper on mining aero-engine operating patterns appeared in Acta Aeronautica et Astronautica Sinica.",
      section: "Academic News",
      handler: () => {
        window.location.href = "/news/#news-autominer";
      },
    },{
      id: "news-announcement-3",
      title: "My first-author paper on semi-supervised discriminant embedding appeared online in Neural Computing and Applications.",
      section: "Academic News",
      handler: () => {
        window.location.href = "/news/#news-announcement-3";
      },
    },{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.org/pid/207/7514-5.html", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%70%65%6E%67%70%65%69@%6E%75%61%61.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/peipeng98", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=6lSUBVMAAAAJ", "_blank");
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
