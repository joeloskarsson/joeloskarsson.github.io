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
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "post-neurips-and-ellis-unconference-2026",
        
          title: "NeurIPS and ELLIS UnConference 2026",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/neurips26/";
          
        },
      },{id: "post-icml-paper-quot-scalable-deep-gaussian-markov-random-fields-for-general-graphs-quot-workshop-paper-on-temporal-gnns",
        
          title: "ICML Paper &quot;Scalable Deep Gaussian Markov Random Fields for General Graphs&quot; + Workshop...",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/icml22/";
          
        },
      },{id: "post-master-39-s-thesis-probabilistic-regression-using-conditional-generative-adversarial-networks",
        
          title: "Master&#39;s Thesis: Probabilistic Regression using Conditional Generative Adversarial Networks",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/masters-thesis/";
          
        },
      },{id: "post-learning-communication-in-multi-agent-reinforcement-learning",
        
          title: "Learning Communication in Multi-Agent Reinforcement Learning",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/marl-communication/";
          
        },
      },{id: "post-gridworld-sandbox-for-reinforcement-learning",
        
          title: "Gridworld Sandbox for Reinforcement Learning",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2019/rl-sandbox/";
          
        },
      },{id: "post-machine-learning-for-transport-mode-classification",
        
          title: "Machine Learning for Transport Mode Classification",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2019/transport-mode/";
          
        },
      },{id: "post-switzerland",
        
          title: "Switzerland",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/switzerland-update/";
          
        },
      },{id: "post-automatic-online-documentation-for-github-projects-using-doxygen-travis-ci-and-github-pages",
        
          title: "Automatic online documentation for GitHub projects using Doxygen, Travis CI and GitHub pages...",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/automatic-docs/";
          
        },
      },{id: "post-an-analysis-of-dependencies-to-software-packages-in-open-source-javascript-projects",
        
          title: "An analysis of dependencies to software packages in open source JavaScript projects",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/npm-dependencies/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-attended-the-nordic-probabilistic-ai-summer-school-in-helsinki-finland",
          title: 'I attended the Nordic Probabilistic AI Summer School in Helsinki, Finland',
          description: "",
          section: "News",},{id: "news-conference-paper-workshop-paper-accepted-to-icml-2022-read-more",
          title: 'Conference paper + workshop paper accepted to ICML 2022 (Read More)',
          description: "",
          section: "News",},{id: "news-i-attended-icml-2022-in-baltimore-us",
          title: 'I attended ICML 2022 in Baltimore, US',
          description: "",
          section: "News",},{id: "news-together-with-the-wasp-graduate-school-i-spent-a-week-in-helsinki-visiting-aalto-university-and-the-finnish-center-for-artifical-intelligence",
          title: 'Together with the WASP graduate school I spent a week in Helsinki, visiting...',
          description: "",
          section: "News",},{id: "news-our-paper-temporal-graph-neural-networks-for-irregular-data-has-been-accepted-to-aistats-2023-code-is-available-on-github",
          title: 'Our paper “Temporal Graph Neural Networks for Irregular Data” has been accepted to...',
          description: "",
          section: "News",},{id: "news-new-preprint-mtp-go-graph-based-probabilistic-multi-agent-trajectory-prediction-with-neural-odes",
          title: 'New preprint: “MTP-GO: Graph-Based Probabilistic Multi-Agent Trajectory Prediction with Neural ODEs”',
          description: "",
          section: "News",},{id: "news-i-presented-my-half-time-phd-seminar-on-graph-based-machine-learning-for-spatio-temporal-data-my-slides-are-shared-here",
          title: 'I presented my half-time-PhD seminar on “Graph-Based Machine Learning for Spatio-Temporal Data”. My...',
          description: "",
          section: "News",},{id: "news-together-with-great-collaborators-at-the-division-of-vehicular-systems-i-have-two-papers-on-trajectory-prediction-accepted-for-publication-mtp-go-graph-based-probabilistic-multi-agent-trajectory-prediction-with-neural-odes-accepted-to-ieee-transactions-on-intelligent-vehicles-evaluation-of-differentially-constrained-motion-models-for-graph-based-trajectory-prediction-accepted-to-ieee-intelligent-vehicles-symposium-iv-2023",
          title: 'Together with great collaborators at the Division of Vehicular Systems I have two...',
          description: "",
          section: "News",},{id: "news-i-presented-our-work-on-bayesian-learning-on-graphs-using-deep-gaussian-markov-random-fields-at-the-nordstat-conference-slides-are-available-here",
          title: 'I presented our work on Bayesian Learning on Graphs using Deep Gaussian Markov...',
          description: "",
          section: "News",},{id: "news-i-attended-the-very-exciting-workshop-large-scale-deep-learning-for-the-earth-system-webpage-and-presented-some-ongoing-work-in-collaboration-with-the-swedish-meteorological-and-hydrological-institute-slides-are-available-here",
          title: 'I attended the very exciting workshop Large-scale deep learning for the Earth system...',
          description: "",
          section: "News",},{id: "news-new-preprint-on-graph-based-neural-weather-prediction-for-limited-area-modeling-now-also-accepted-to-the-tackling-climate-change-with-machine-learning-workshop-neurips-2023-code-is-available-on-github",
          title: 'New preprint on “Graph-based Neural Weather Prediction for Limited Area Modeling”. Now also...',
          description: "",
          section: "News",},{id: "news-i-had-the-pleasure-to-give-a-talk-at-the-danish-meteorological-institute-about-our-work-on-neural-weather-prediction-for-limited-area-modeling-slides-are-available-here",
          title: 'I had the pleasure to give a talk at the Danish Meteorological Institute...',
          description: "",
          section: "News",},{id: "news-i-am-visiting-the-sustainability-and-machine-learning-group-at-university-college-london-throughout-november-until-2-12",
          title: 'I am visiting the Sustainability and Machine Learning Group at University College London...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-about-neural-lam-weather-models-at-the-webinar-deep-learning-for-weather-based-power-prediction-organized-by-iea-wind-task-51-a-recording-is-available-on-youtube-and-my-slides-can-be-found-here",
          title: 'I gave a talk about Neural LAM weather models at the webinar “Deep...',
          description: "",
          section: "News",},{id: "news-i-had-the-pleasure-to-visit-the-department-of-earth-sciences-at-uppsala-university-and-give-a-talk-about-our-work-on-neural-weather-prediction",
          title: 'I had the pleasure to visit the Department of Earth Sciences at Uppsala...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-for-the-cruise-group-at-unsw-titled-graph-based-machine-learning-for-spatio-temporal-data-with-application-to-traffic-and-weather-forecasting",
          title: 'I gave a talk for the CRUISE group at UNSW titled “Graph-based Machine...',
          description: "",
          section: "News",},{id: "news-i-am-visiting-zürich-for-a-week-for-research-collaboration-i-will-also-give-two-talks-related-to-our-work-on-neural-weather-prediction-30-4-at-the-department-of-environmental-systems-science-eth-zürich-2-5-at-meteoswiss",
          title: 'I am visiting Zürich for a week for research collaboration. I will also...',
          description: "",
          section: "News",},{id: "news-i-attended-the-esa-ecmwf-workshop-machine-learning-for-earth-system-observation-and-prediction-in-frascati-italy-had-the-pleasure-to-present-our-work-on-probabilistic-weather-forecasting-slides-and-a-community-poster-about-neural-lam",
          title: 'I attended the ESA-ECMWF workshop “Machine Learning for Earth System Observation and Prediction”...',
          description: "",
          section: "News",},{id: "news-new-preprint-on-probabilistic-weather-forecasting-with-hierarchical-graph-neural-networks-code-is-available-on-github-for-global-forecasting-and-limited-area-modeling",
          title: 'New preprint on “Probabilistic Weather Forecasting with Hierarchical Graph Neural Networks”. Code is...',
          description: "",
          section: "News",},{id: "news-workshop-paper-valid-error-bars-for-neural-weather-models-using-conformal-prediction-accepted-to-the-machine-learning-for-earth-system-modeling-workshop-at-icml-2024",
          title: 'Workshop paper “Valid Error Bars for Neural Weather Models using Conformal Prediction” accepted...',
          description: "",
          section: "News",},{id: "news-we-were-interviewed-by-svt-swedish-public-service-television-about-ai-weather-prediction-ensemble-forecasts-and-our-research-link-to-article-video-in-swedish",
          title: 'We were interviewed by SVT (Swedish public service television) about AI weather prediction,...',
          description: "",
          section: "News",},{id: "news-new-preprint-together-with-collaborators-from-ucl-and-ukaea-uncertainty-quantification-of-pre-trained-and-fine-tuned-surrogate-models-using-conformal-prediction",
          title: 'New preprint together with collaborators from UCL and UKAEA: “Uncertainty Quantification of Pre-Trained...',
          description: "",
          section: "News",},{id: "news-i-had-the-great-pleasure-to-spend-a-week-at-ecmwf-in-bonn-as-a-visiting-researcher",
          title: 'I had the great pleasure to spend a week at ECMWF in Bonn...',
          description: "",
          section: "News",},{id: "news-i-presented-our-work-on-probabilistic-weather-forecasting-at-the-large-scale-deep-learning-for-the-earth-system-workshop-in-bonn-slides-are-available-here",
          title: 'I presented our work on probabilistic weather forecasting at the “Large-Scale Deep Learning...',
          description: "",
          section: "News",},{id: "news-our-paper-probabilistic-weather-forecasting-with-hierarchical-graph-neural-networks-has-been-accepted-to-neurips-2024-as-a-spotlight",
          title: 'Our paper “Probabilistic Weather Forecasting with Hierarchical Graph Neural Networks” has been accepted...',
          description: "",
          section: "News",},{id: "news-new-preprint-continuous-ensemble-weather-forecasting-with-diffusion-models",
          title: 'New preprint: “Continuous Ensemble Weather Forecasting with Diffusion models”',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-in-the-rise-learning-machines-seminar-series-titled-frontiers-in-machine-learning-for-weather-forecasting-a-recording-is-available-on-youtube",
          title: 'I gave a talk in the RISE Learning Machines seminar series, titled “Frontiers...',
          description: "",
          section: "News",},{id: "news-i-attended-neurips-2024-in-vancouver-canada-had-a-blast-presenting-our-paper-on-probabilistic-weather-forecasting-and-meeting-lots-of-amazing-people",
          title: 'I attended NeurIPS 2024 in Vancouver, Canada. Had a blast presenting our paper...',
          description: "",
          section: "News",},{id: "news-i-attended-the-swedish-learning-on-graphs-and-geometry-meetup-at-uppsala-university-giving-a-talk-on-forecasting-the-weather-with-graph-neural-networks-slides",
          title: 'I attended the Swedish Learning on graphs and geometry meetup at Uppsala University,...',
          description: "",
          section: "News",},{id: "news-continuous-ensemble-weather-forecasting-with-diffusion-models-has-been-accepted-to-iclr-2025-and-diffusion-lam-probabilistic-limited-area-weather-forecasting-with-diffusion-accepted-to-the-climate-change-ai-workshop",
          title: '“Continuous Ensemble Weather Forecasting with Diffusion models” has been accepted to ICLR 2025...',
          description: "",
          section: "News",},{id: "news-new-preprint-building-machine-learning-limited-area-models-kilometer-scale-weather-forecasting-in-realistic-settings",
          title: 'New preprint: “Building Machine Learning Limited Area Models: Kilometer-Scale Weather Forecasting in Realistic...',
          description: "",
          section: "News",},{id: "news-i-have-successfully-defended-my-phd-thesis-titled-modeling-spatio-temporal-systems-with-graph-based-machine-learning",
          title: 'I have successfully defended my PhD thesis, titled “Modeling Spatio-Temporal Systems with Graph-based...',
          description: "",
          section: "News",},{id: "news-i-attended-the-third-workshop-on-machine-learning-for-earth-system-modelling-in-bonn-germany-this-event-is-always-very-interesting-and-this-time-around-i-had-the-pleasure-to-present-together-with-simon-adamov-our-recent-work-on-building-machine-learning-limited-area-weather-models-slides-are-available-here",
          title: 'I attended the “Third Workshop on Machine Learning for Earth System Modelling” in...',
          description: "",
          section: "News",},{id: "news-i-attended-a-symposium-on-ai-for-science-at-the-royal-swedish-academy-of-sciences-presenting-a-contributed-talk-on-machine-learning-for-high-resolution-regional-weather-forecasting",
          title: 'I attended a symposium on “AI for Science” at The Royal Swedish Academy...',
          description: "",
          section: "News",},{id: "news-our-paper-crps-lam-regional-ensemble-weather-forecasting-from-matching-marginals-has-been-accepted-to-the-workshop-on-ai-for-climate-and-conservation-at-eurips-2025-erik-larsson-keeps-pushing-what-is-possible-in-regional-ensemble-weather-forecasting",
          title: 'Our paper “CRPS-LAM: Regional ensemble weather forecasting from matching marginals” has been accepted...',
          description: "",
          section: "News",},{id: "news-i-joined-the-eth-zurich-ai-center-as-a-post-doctoral-fellow-i-have-relocated-to-zurich-continuing-to-work-on-machine-learning-for-weather-forecasting-and-earth-science",
          title: 'I joined the ETH Zurich AI Center as a post-doctoral fellow! I have...',
          description: "",
          section: "News",},{id: "news-uncertainty-quantification-of-surrogate-models-using-conformal-prediction-has-been-accepted-to-machine-learning-science-and-technology",
          title: '“Uncertainty quantification of surrogate models using conformal prediction” has been accepted to Machine...',
          description: "",
          section: "News",},{id: "news-i-spent-a-week-in-oslo-first-giving-a-talk-at-the-weathergenerator-dissemination-workshop-about-probabilistic-deep-learning-for-earth-system-modeling-and-then-visiting-met-norway-for-some-interesting-discussions",
          title: 'I spent a week in Oslo, first giving a talk at the WeatherGenerator...',
          description: "",
          section: "News",},{id: "news-i-am-at-climate-informatics-conference-2026-in-lausanne-presenting-some-ongoing-work-on-probabilistic-ocean-models",
          title: 'I am at Climate Informatics conference 2026 in Lausanne, presenting some ongoing work...',
          description: "",
          section: "News",},{id: "news-our-project-ai-powered-early-warning-and-profiling-for-displaced-populations-was-selected-for-funding-in-the-first-round-of-the-international-geneva-ai-innovation-programme-looking-forward-to-an-interesting-and-impactfull-collaboration-with-dr-christina-humer-pi-ethz-and-the-international-organization-for-migration-iom",
          title: 'Our project AI-Powered Early Warning and Profiling for Displaced Populations, was selected for...',
          description: "",
          section: "News",},{id: "news-i-gave-lectures-on-gnns-for-spatio-temporal-and-earth-system-modeling-at-the-kcds-summer-school-on-graph-neural-networks-at-kit-in-karlsruhe",
          title: 'I gave lectures on GNNs for spatio-temporal and earth system modeling at the...',
          description: "",
          section: "News",},{id: "news-our-paper-njord-a-probabilistic-graph-neural-network-for-ensemble-ocean-forecasting-has-been-accepted-to-neurips-2026",
          title: 'Our paper “Njord: A Probabilistic Graph Neural Network for Ensemble Ocean Forecasting” has...',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-to-the-neurips-2026-workshop-on-advances-in-representation-learning-for-earth-observation-together-with-great-teams-of-students-and-collaborators-every-fixed-metric-has-a-blind-spot-a-learned-atmospheric-critic-for-scoring-forecast-realism-gnn-view-visual-inspection-and-explanation-of-graph-based-earth-system-models",
          title: 'Two papers accepted to the NeurIPS 2026 Workshop on Advances in Representation Learning...',
          description: "",
          section: "News",},{id: "news-next-week-i-will-be-at-neurips-in-paris-presenting-some-recent-works-see-this-post-for-links-and-details",
          title: 'Next week I will be at NeurIPS in Paris presenting some recent works....',
          description: "",
          section: "News",},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/joeloskarsson", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/joel-oskarsson", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=YQaxGpkAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-8201-0282", "_blank");
        },
      },{
        id: 'social-work',
        title: 'Work',
        section: 'Socials',
        handler: () => {
          window.open("https://inf.ethz.ch/people/people-atoz/person-detail.MjUwMDc2.TGlzdC8zMDQsLTIxNDE4MTU0NjA=.html", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%6F%65%6C.%6F%73%6B%61%72%73%73%6F%6E@%6F%75%74%6C%6F%6F%6B.%63%6F%6D", "_blank");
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
