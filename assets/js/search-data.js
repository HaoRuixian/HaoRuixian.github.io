// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Two-page academic CV highlighting education, research experience, selected publications, honors, and technical skills.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-dual-antenna-gnss-r-water-level-retrieval",
          title: 'Dual-Antenna GNSS-R Water-Level Retrieval',
          description: "Synchronized direct and reflected observations using RHCP and LHCP antennas.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dual-antenna-gnss-r-water-level/";
            },},{id: "projects-tropospheric-scale-height-research",
          title: 'Tropospheric Scale-Height Research',
          description: "Regional water-vapor climatology, the global ERA5-SH dataset, and height-correction applications.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/era5-sh-dataset/";
            },},{id: "projects-gmr-water",
          title: 'GMR-Water',
          description: "Multi-GNSS, multi-frequency, and multi-observation GNSS-MR water-level retrieval.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/gmr-water/";
            },},{id: "projects-low-cost-gnss-ir-water-level-retrieval",
          title: 'Low-Cost GNSS-IR Water-Level Retrieval',
          description: "Low-cost GNSS receivers, reflected-signal processing, and field validation for water-level retrieval.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/low-cost-gnss-ir-water-level/";
            },},{id: "projects-rtgs",
          title: 'RTGS',
          description: "Real-Time GNSS Studio for acquisition, monitoring, positioning, reflectometry, and standards-oriented data conversion.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rtgs/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Ruixian-Hao/", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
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
