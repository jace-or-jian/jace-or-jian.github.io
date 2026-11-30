/*
 * ================================================================
 * EDIT THIS FILE TO PERSONALIZE THE WEBSITE.
 * Keep the field names unchanged; replace values as needed.
 * Set any item or section's `show` value to false to hide it.
 * ================================================================
 */

window.SITE_DATA = {
  profile: {
    name: "Jiajie Jian",
    shortName: "Jiajie Jian",
    initials: "JJ",
    role: "M.Sc. Student in Information and Communication Engineering",
    affiliation: "Chongqing University",
    location: "Chongqing, China",
    email: "jiajiejian02@gmail.com",
    availability: "Below are Notes on interesting ideas and reflections from my learning.",
    photo: "assets/jiajie-jian-library-portrait-blurred.webp",
    photoAlt: "Professional headshot of Jiajie Jian",
    links: [],
  },

  about: {
    heading: "Hi, and welcome! I’m Jiajie Jian — glad you’re here.",
    paragraphs: [
      "I’m currently pursuing a master’s degree at Chongqing University, after earning my B.Eng. from Sichuan Normal University in 2024.",
      "A little about my work: I develop algorithms and system designs for next-generation wireless systems, drawing on signal processing, optimization, and machine learning. My current research focuses on integrated sensing and communication (ISAC) and physical-layer security in dynamic wireless environments.",
    ],
    actions: [
      { label: "Copy email", kind: "copy-email", style: "primary" },
    ],
    interests: [
      "5G/6G Wireless Systems",
      "Integrated Sensing & Communication",
      "Statistical Signal Processing",
      "AI for Wireless",
    ],
  },

  navigation: [
    { id: "about", label: "About" },
    { id: "research", label: "Research" },
    { id: "publications", label: "Publications" },
    { id: "projects", label: "Projects" },
    { id: "awards", label: "Awards" },
    { id: "news", label: "News" },
  ],

  research: {
    show: true,
    title: "Research",
    eyebrow: "Interests",
    intro: "My research interests span wireless systems, digital signal processing, and AI-enabled methods for signal processing and wireless applications.",
    items: [
      {
        number: "01",
        title: "Wireless System Designs",
        description: "5G/6G, wireless sensing and communications, transceiver designs, and PHY-layer techniques.",
      },
      {
        number: "02",
        title: "Digital Signal Processing",
        description: "Statistical signal processing, Bayesian inference, and detection and estimation theory.",
      },
      {
        number: "03",
        title: "AI for Signal Processing and Wireless",
        description: "Efficient machine learning and deep learning algorithms for signal processing and wireless systems.",
      },
    ],
  },

  publications: {
    show: true,
    title: "Publications",
    eyebrow: "Writing",
    note: "",
    items: [
      {
        year: "2026",
        venue: "IEEE Transactions on Vehicular Technology",
        title: "Bidirectional Covertness and Security Enhancement in FD-ISAC Systems",
        authors: "Jiajie Jian, Min Liu, Shu Fu, and Yongming Huang",
        shortAuthors: "Jiajie Jian et al.",
        description: "A secure full-duplex ISAC design that provides bidirectional protection through robust joint transceiver optimization and native-signal reuse.",
        abstract: "To mitigate diverse security threats in 6G full-duplex integrated sensing and communication (FD-ISAC) systems, this paper presents a bidirectional security enhancement framework. This framework simultaneously supports heterogeneous services involving uplink (UL) public and covert access, downlink (DL) secure transmission, and continuous radar sensing within a unified spectrum. Specifically, we exploit the intrinsic high-power radar and public user signals to mask UL covert transmissions while strategically embedding artificial noise into DL radar beams to degrade eavesdropping channels. We establish a joint beamforming and power optimization problem to maximize the aggregate covert and secrecy spectral efficiency. To address channel state information (CSI) uncertainty in the surveillance link, a worst-case constraint based on the S-procedure is derived to strictly guarantee covertness. The resulting non-convex problem is efficiently solved via successive convex approximation (SCA) and rank relaxation. Numerical simulations demonstrate the effective covert communication capability and robust security performance achieved by our proposed scheme.",
        supplement: {
          label: "Information-Theoretic Extension of Covert FD-ISAC",
          description: "An information-theoretic characterization of when concurrent downlink transmission improves the covert square-root-law coefficient, and by how much.",
          linkLabel: "Explore the proof sketch",
          url: "files/publications/information-theoretic-proof-sketch.pdf#page=1",
          cover: {
            src: "assets/publications/fd-isac-proof-sketch-cover.webp",
            alt: "Opening page of the proof sketch, showing the system model and equations",
            width: 837,
            height: 591,
          },
          figure: {
            src: "assets/publications/fd-isac-covert-payload.webp",
            alt: "Normalized achievable covert payload versus blocklength, with the FD-ISAC curve above the AWGN reference",
            label: "Covert payload vs. blocklength",
            width: 808,
            height: 568,
          },
        },
        figures: [
          {
            src: "assets/publications/tvt-fd-isac-security-scenario.png",
            alt: "Full-duplex ISAC security scenario with covert users, a warden, an eavesdropper, and a sensing target",
            caption: "FD-ISAC security scenario",
          },
        ],
        highlights: {
          intro: "Balancing uplink covertness, downlink secrecy, and radar sensing with the same full-duplex system.",
          figures: [
            { src: "assets/publications/tvt-secrecy-sensing-tradeoff.png", alt: "Downlink secrecy spectral efficiency versus radar SINR requirement for optimized artificial noise and baseline designs", title: "Security under sensing constraints", caption: "Optimized artificial noise preserves higher secrecy rates as the radar requirement tightens in the evaluated setting.", source: "Paper Fig. 3(a)" },
            { src: "assets/publications/tvt-channel-uncertainty.png", alt: "Covert and public spectral efficiency versus channel uncertainty for joint cover and reference schemes", title: "Covertness with uncertain channels", caption: "Joint cover supports both covert and public uplink communication. Radar-only cover achieves higher covert rates because it does not support public uplink communication and therefore incurs no interference from public uplink users.", source: "Paper Fig. 2" },
            { src: "assets/publications/tvt-dual-functional-waveform.png", alt: "Combined transmit-receive beampattern comparing the proposed dual-functional waveform with baseline designs", title: "Focused sensing with controlled sidelobes", caption: "The combined transmit–receive response preserves target illumination while suppressing unintended radiation away from the target.", source: "Paper Fig. 3(b)", featured: true },
          ],
        },
        featured: true,
        links: [
          { label: "DOI", url: "https://doi.org/10.1109/TVT.2026.3701923" },
        ],
      },
      {
        year: "2026",
        venue: "IEEE Transactions on Mobile Computing",
        title: "Cross-Boundary Covert UAV Task Offloading: Risk-Aware Trajectory and Scheduling",
        authors: "Jiajie Jian, Zan Li, Shu Fu, Jiangbo Si, and Min Liu",
        shortAuthors: "Jiajie Jian et al.",
        description: "A risk-aware framework that jointly optimizes UAV trajectories and edge-server scheduling to maximize task offloading across no-fly-zone boundaries under a mission-level covert-risk budget.",
        abstract: "Unmanned aerial vehicle (UAV)-enabled mobile edge computing (MEC) can extend onboard computing capability through wireless task offloading. For privacy-sensitive aerial services, however, even the occurrence and timing of offloading can expose service activity to unauthorized monitoring, while practical airspace restrictions limit mobility for mitigating such exposure. This paper investigates cross-boundary covert task offloading, where a task-generating UAV outside a polygonal no-fly zone (NFZ) offloads to multiple edge servers (ESs) inside it under surveillance by a ground warden Willie. We maximize completed offloaded workload by jointly optimizing the UAV trajectory, ES scheduling, and spectral efficiency subject to flight, task-arrival, edge-execution, and mission-level covertness constraints. To characterize rare but consequential covert failures, we derive the per-slot covert-outage probability over Nakagami-m fading and define mission-level outage as at least one covertness violation, whose probability constraint is exactly transformed into an additive covert-risk budget. To tackle the resulting mixed discrete-continuous non-convex problem, we develop a two-stage framework that constructs homotopy-guided convex corridors and performs joint offloading and trajectory optimization under covert-risk and computation constraints. Numerical results show that the proposed framework outperforms designed benchmarks. More importantly, under this risk-aware framework, channel fading undermines covertness differently across links: signal fluctuations cause sudden exposure via leakage spikes, while background fluctuations weaken protection through deep fades.",
        figures: [
          {
            src: "assets/publications/tmc-risk-aware-path-construction.png",
            alt: "Cross-boundary UAV task offloading scenario with edge servers, a monitor, and a jammer",
            caption: "Cross-Boundary task offloading scenario.",
          },
        ],
        highlights: {
          label: "Key insight, method & results",
          insight: {
            title: "When average cover is not enough",
            intro: "A mission can look well hidden on average and still have vulnerable moments. Our risk-aware perspective asks what happens when the signal suddenly strengthens or its background cover briefly fades.",
            figures: [
              { src: "assets/publications/tmc-signal-spikes.webp", alt: "Exposure risk falls as the UAV-to-monitor channel becomes less variable; averaging over more fading blocks also reduces risk", title: "A sudden signal spike", caption: "An unusually strong signal at the monitor can make a transmission easier to detect. Smoothing these spikes reduces exposure risk.", source: "Paper Fig. 2(a)", width: 716, height: 580 },
              { src: "assets/publications/tmc-cover-fades.webp", alt: "Exposure risk falls as the background interference channel becomes less prone to deep fades, at fixed average interference power", title: "A brief loss of cover", caption: "Background interference helps hide the transmission, but a deep fade can briefly remove that protection. Fewer deep fades mean fewer vulnerable moments.", source: "Paper Fig. 2(b)", width: 726, height: 580 },
            ],
            takeaway: "At the same average cover level, reducing sudden losses of protection can lower exposure risk. This is why we account for rare events when planning where and when the UAV transmits.",
            note: "Theorem 1 · Trends shown for the high-covertness and low-leakage conditions analyzed in the paper.",
          },
          intro: "From a non-convex no-fly zone to tractable flight corridors for joint trajectory and offloading optimization.",
          figures: [
            { src: "assets/publications/tmc-homotopy-paths.png", alt: "Two distinct routes around opposite sides of a polygonal no-fly zone on a visibility graph", title: "Choose distinct bypass routes", caption: "A visibility graph identifies routes around different sides of the no-fly zone, retaining distinct homotopy classes.", source: "Paper Fig. 3(a)" },
            { src: "assets/publications/tmc-convex-corridor.png", alt: "Convex corridor cells and a separating hyperplane around a selected no-fly-zone bypass", title: "Build safe convex corridors", caption: "Separating half-spaces turn the selected bypass into convex cells, keeping trajectory refinement outside the no-fly zone.", source: "Paper Fig. 3(b)" },
            { src: "assets/publications/tmc-trajectory-scheduling-results.png", alt: "System topology, UAV trajectories, service rates, and risk values for the cross-boundary UAV service study", title: "Trajectories, scheduling, and covert risk", caption: "The spatial and temporal results show how flight paths, offloading rates, and covert risk are coordinated across the mission.", source: "Trajectory and scheduling results", featured: true },
          ],
        },
        featured: false,
        links: [
          { label: "DOI", url: "https://doi.org/10.1109/TMC.2026.3745408" },
        ],
      },
      {
        year: "2026",
        venue: "IEEE Wireless Communications Letters",
        title: "Resilient Beamforming for Anti-Jamming MIMO-ISAC",
        authors: "Jiajie Jian, Shu Fu, Tingting Chen, and Min Liu",
        shortAuthors: "Jiajie Jian et al.",
        description: "A statistical approach to anti-jamming MIMO-ISAC that estimates interference statistics from ongoing transmit–receive samples and jointly designs communication and sensing beamformers without prior knowledge of the jammer’s channels or transmit covariance.",
        abstract: "This paper develops a statistical approach to anti-jamming multiple-input multiple-output integrated sensing and communication (MIMO-ISAC). Without prior knowledge of the jammer’s channels or transmit covariance, the base station estimates interference statistics from ongoing transmit–receive samples. We derive an unbiased jamming-plus-noise covariance estimator and characterize its finite-sample error. For the single-target model, we establish that a dedicated sensing covariance of rank at most one is sufficient for optimality without worsening estimation accuracy. We jointly optimize transceivers to maximize communication sum-rate under sensing and per-antenna power constraints through alternating optimization with a reduced-dimensional dual formulation. A reactive jammer is optimized via projected gradient descent to challenge both communication and sensing.",
        figures: [
          {
            src: "assets/publications/wcl-anti-jamming-system-model.png",
            alt: "MIMO-ISAC system with a target, communication users, clutter, and an unknown jammer",
            caption: "Anti-jamming ISAC system model",
          },
        ],
        highlights: {
          intro: "Estimate unknown interference from ongoing observations, then use those statistics to design communication and sensing beamformers.",
          steps: [
            { title: "Observe", text: "Collect ongoing transmit–receive samples." },
            { title: "Estimate", text: "Project out the waveform-correlated component and estimate jamming-plus-noise covariance." },
            { title: "Optimize", text: "Jointly design transmit and receive beamformers under sensing and power constraints." },
          ],
          figures: [
            { src: "assets/publications/wcl-covariance-estimation.png", alt: "Covariance-estimation NMSE decreases with sample size; theoretical curves agree with Monte Carlo results at three jamming powers", title: "Finite-sample estimation accuracy", caption: "Theoretical and Monte Carlo results agree; more observation samples reduce covariance-estimation error across the tested jamming powers.", source: "Paper Fig. 3(a)" },
            { src: "assets/publications/wcl-transmit-receive-beampatterns.png", alt: "Transmit (Tx) and receive (Rx) beampatterns for resilient MIMO-ISAC", title: "Complementary transmit and receive responses", caption: "Transmit shaping illuminates the target and serves users, while receive filtering attenuates dominant jamming and clutter directions.", source: "Paper Fig. 2", featured: true },
          ],
        },
        featured: false,
        links: [
          { label: "DOI", url: "https://doi.org/10.1109/LWC.2026.3757435" },
        ],
      },
    ],
  },

  projects: {
    show: true,
    title: "Projects",
    eyebrow: "Ongoing work",
    items: [
      {
        period: "2026 - Present",
        status: "Ongoing work · Co-author · In preparation",
        title: "Diffusion-Assisted EKF Tracking for UAV-ISAC Beam Alignment",
        description: "A diffusion-assisted EKF combines historical UAV states with innovation-aware DDIM refinement to reduce nonlinear tracking drift, providing reliable state estimates that improve downstream beam alignment and beamforming.",
        scene: {
          src: "assets/projects/diffusion-assisted-uav-isac-system.png",
          url: "files/projects/diffusion-assisted-uav-isac-system.pdf",
          alt: "UAV-ISAC system model with a base station sensing mobile UAVs while serving communication users",
          caption: "UAV-ISAC system model",
        },
        method: {
          src: "assets/projects/diffusion-assisted-ekf-framework-preview.webp",
          url: "assets/projects/diffusion-assisted-ekf-framework.png",
          loading: "eager",
          alt: "Diffusion-assisted EKF framework: posterior trajectory history conditions DDIM motion sampling, followed by constraint fusion and an EKF measurement update",
          caption: "Diffusion-assisted EKF framework",
          width: 2172,
          height: 724,
        },
        figures: [
          {
            src: "assets/projects/uav-tracking-results.png",
            alt: "Position, azimuth, and elevation tracking RMSE results across 50 UAV trajectories",
            caption: "Tracking performance across 50 trajectories",
          },
          {
            src: "assets/projects/uav-tracking-demo.webp",
            url: "assets/projects/uav-tracking-demo.gif",
            alt: "Animated comparison of EKF and diffusion-refined UAV tracking in top-down and altitude views",
            caption: "Animated 3D tracking demo",
          },
          {
            src: "assets/projects/uav-beam-tracking-3d.webp",
            url: "assets/projects/uav-beam-tracking-3d.gif",
            alt: "Animated predictive beam steering toward a UAV, with pointing error, gain, and a beam-centered view",
            caption: "Animated 3D predictive beam tracking",
          },
          {
            src: "assets/projects/beam-alignment-vs-horizon.png",
            alt: "Beam-alignment gain and outage probability versus prediction horizon for the proposed predictive tracker and EKF baseline",
            caption: "Predictive beam-alignment gain improvement",
          },
        ],
      },
    ],
  },

  awards: {
    show: false,
    title: "Honors and Awards",
    eyebrow: "Recognition",
    items: [
      { year: "2027", title: "Selected as an Outstanding Graduate", organization: "Chongqing University" },
      { year: "2026", title: "National Scholarship for Graduate Students", organization: "China" },
    ],
  },

  news: {
    show: true,
    title: "News",
    eyebrow: "Updates",
    items: [
      { date: "2026.11", text: "Our paper, “Resilient Beamforming for Anti-Jamming MIMO-ISAC,” is now published online in IEEE Wireless Communications Letters." },
      { date: "2026.10", text: "Our paper, “Cross-Boundary Covert UAV Task Offloading: Risk-Aware Trajectory and Scheduling,” is now published online in IEEE Transactions on Mobile Computing." },
      { date: "2026.09", text: "I received the National Scholarship for Graduate Students, the highest-level national scholarship awarded to graduate students in China." },
      { date: "2026.06", text: "Our paper on bidirectional covertness and security in FD-ISAC was published in IEEE Transactions on Vehicular Technology." },
    ],
  },
};
