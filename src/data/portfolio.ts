export interface ProjectLink {
  label: string;
  url: string;
  variant?: "primary" | "outline" | "ghost";
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category:
    | "Robotics & Autonomy"
    | "3D Vision & Graphics"
    | "Full-Stack & Developer Tools"
    | "Data Science & Physics";
  featured: boolean;
  year: string;
  locationOrContext?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  media?: {
    type: "video" | "image" | "dual-gif";
    src: string;
    secondarySrc?: string;
    primaryLabel?: string;
    secondaryLabel?: string;
    poster?: string;
    alt: string;
  };
  links: ProjectLink[];
}

export interface ArchiveProjectItem {
  title: string;
  stack: string;
  desc: string;
  url: string;
  img?: string;
}

export interface PublicationItem {
  title: string;
  authors: string;
  venue: string;
  year: string;
  type: "Journal" | "Conference";
  badge?: string;
  url: string;
}

export const PROFILE = {
  name: "Jesús Eduardo Hermosilla Díaz",
  shortName: "Jesús Hermosilla",
  role: "AI & Robotics Developer",
  location: "Xalapa, Mexico",
  tagline:
    "Turning mathematical models into working, reliable software for autonomous robots and machine learning systems.",
  email: "hermosilladiaz@gmail.com",
  cvUrl: "/Curriculum_Vitae_English.pdf",
  socials: {
    github: "https://github.com/JHermosillaD",
    linkedin: "https://www.linkedin.com/in/jesus-hermosilla",
    scholar: "https://scholar.google.com.mx/citations?user=hAmaFsMAAAAJ&hl=en",
    orcid: "https://orcid.org/0009-0001-0575-5096",
    researchgate: "https://www.researchgate.net/profile/Jesus-Hermosilla-Diaz",
  },
  heroBio:
    "Physicist (B.S.) with an M.S. in AI (Honors) and an active Ph.D. in AI. Alongside my doctoral research on socially aware navigation, I have deployed real-time perception and RL control pipelines on physical robots in Germany, Portugal, and Mexico.",
  coreStack: [
    "C++",
    "Python",
    "ROS 1 / ROS 2",
    "PyTorch",
    "Keras",
    "ONNX Runtime",
    "BehaviorTree.CPP",
    "OpenCV",
    "Gazebo",
    "Nav2",
    "MoveIt",
    "Docker",
    "Linux",
    "Git",
    "LaTeX",
  ],
  highlights: [
    "Hands-on experience with physical robot platforms",
    "International collaborative deployments (MX · DE · PT)",
    "Peer-reviewed publications in robotics & AI",
  ],
};

// 1. Choose & order the projects shown on the Overview (/) page:
export const FEATURED_PROJECT_IDS: string[] = [
  "local-planners",
  "tecnotlalli",
  "proxemic-street-simulator",
  "interactive-view",
];

// 2. Reorder these IDs (Alt + Up/Down in VS Code) to customize the exact order on /projects:
export const PROJECT_ORDER: string[] = [
  "local-planners",
  "tecnotlalli",
  "proxemic-street-simulator",
  "synthetic-point-cloud",
  "hri-tiago-simulator",
  "ros-hri-attention-recovery",
  "social-navigation-bt",
  "interactive-view",
  "dithering-gl",
  "interactive-displacement-map",
  "galactic-field",
  "ros-pose-estimate",
  "reinforcement-learning-haw",
  "microalgae-biophysics",
  "qr-scanner-ros",
  "depth-histogram",
  "overleaf-vscode",
  "mediapipedroid",
  "kinova-kitchen-lab",
];

const RAW_PROJECTS: ProjectItem[] = [
  {
    id: "synthetic-point-cloud",
    title: "Real-Time Monocular and Synthetic PointCloud",
    subtitle: "C++ & ONNX Runtime Depth Anything V2 Pipeline",
    category: "3D Vision & Graphics",
    featured: true,
    year: "2026",
    locationOrContext: "C++ · ONNX Runtime · openFrameworks",
    summary:
      "Real-time desktop perception application using Depth Anything V2 to perform monocular depth estimation on a standard webcam, generating an interactive 3D point cloud and depth map simultaneously.",
    highlights: [
      "End-to-end C++ pipeline executing Depth Anything V2 (metric indoor) via ONNX Runtime.",
      "Interactive 3D camera controller and live point-cloud renderer built with openFrameworks and OpenCV without external depth hardware.",
    ],
    stack: ["C++", "ONNX Runtime", "Depth Anything V2", "OpenCV", "openFrameworks", "Linux"],
    media: {
      type: "video",
      src: "/projects/synthetic_point_cloud.webm",
      poster: "/projects/synthetic_point_cloud_poster.jpg",
      alt: "SyntheticPointCloud real-time webcam monocular depth to 3D point cloud demo",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/SyntheticPointCloud",
        variant: "primary",
      },
    ],
  },
  {
    id: "local-planners",
    title: "Local planning with MPPI & DWA Control",
    subtitle: "Local Trajectory Planners in Python",
    category: "Robotics & Autonomy",
    featured: true,
    year: "2025",
    locationOrContext: "Motion Planning · Differential Drive",
    summary:
      "Self-contained implementations of Model Predictive Path Integral (MPPI) and Dynamic Window Approach (DWA) local trajectory planners for differential-drive mobile robots navigating 2D obstacle environments.",
    highlights: [
      "Stochastic trajectory rollout sampling and weighting in MPPI.",
      "Kinematic and dynamic velocity-window evaluation with obstacle clearance scoring in DWA.",
    ],
    stack: ["Python", "MPPI", "DWA", "NumPy", "Matplotlib", "Motion Planning"],
    media: {
      type: "dual-gif",
      src: "https://raw.githubusercontent.com/JHermosillaD/Local_planners/main/media/mppi.gif",
      secondarySrc: "https://raw.githubusercontent.com/JHermosillaD/Local_planners/main/media/dwa.gif",
      primaryLabel: "MPPI Planner",
      secondaryLabel: "DWA Planner",
      alt: "MPPI and DWA local trajectory planning animations from Local_planners repository",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/Local_planners",
        variant: "primary",
      },
    ],
  },
  {
    id: "proxemic-street-simulator",
    title: "Proxemic Street Simulator of Autonomous Vehicles",
    subtitle: "3D C/C++ & OpenGL Multi-Agent Intersection Simulator",
    category: "Robotics & Autonomy",
    featured: true,
    year: "2022",
    locationOrContext: "IEEE ROPEC 2022 (Best Paper Award)",
    summary:
      "3D multi-agent urban street simulator modeling interactions between autonomous vehicles, pedestrians, and cyclists across L-turn, T-junction, and 4-way X-intersections.",
    highlights: [
      "Simultaneous pedestrian, and cyclist trajectories across configurable urban scenarios.",
      "Interactive 3D OpenGL/GLUT viewport, awarded Best Paper (Computing Track) at IEEE ROPEC 2022.",
    ],
    stack: ["C / C++", "OpenGL / GLUT", "OpenCV", "Autonomous Vehicles", "Simulation"],
    media: {
      type: "video",
      src: "/projects/proxemic_x_intersection.webm",
      poster: "/projects/proxemic_x_intersection_poster.jpg",
      alt: "3D autonomous vehicle intersection simulation from proxemic_street_simulator",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/proxemic_street_simulator",
        variant: "primary",
      },
      {
        label: "IEEE ROPEC Paper",
        url: "https://scholar.google.com.mx/citations?user=hAmaFsMAAAAJ&hl=en",
        variant: "outline",
      },
    ],
  },
  {
    id: "hri-tiago-simulator",
    title: "hri_tiago_simulator - A HRI Gazebo Scene",
    subtitle: "PAL TIAGo Mobile Manipulator & Dynamic Human Actors in ROS",
    category: "Robotics & Autonomy",
    featured: true,
    year: "2024",
    locationOrContext: "ROS · Gazebo · PAL TIAGo",
    summary:
      "ROS and Gazebo simulation package for testing Human-Robot Interaction scenarios using a PAL TIAGo mobile robot alongside moving human actors.",
    highlights: [
      "Configurable multi-actor indoor Gazebo scenarios with TIAGo sensor and RViz visualization.",
      "Pairs with custom velocity-controlled Gazebo human actor plugins for repeatable HRI navigation benchmarks.",
    ],
    stack: ["ROS", "C++", "Gazebo", "PAL TIAGo", "RViz", "HRI"],
    media: {
      type: "image",
      src: "https://raw.githubusercontent.com/JHermosillaD/hri_tiago_simulator/main/media/demo.gif",
      alt: "hri_tiago_simulator Gazebo interaction scenario with TIAGo and moving actors",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/hri_tiago_simulator",
        variant: "primary",
      },
      {
        label: "Gazebo Actor Plugin",
        url: "https://github.com/JHermosillaD/uv_gazebo_ros_actor_plugin",
        variant: "outline",
      },
    ],
  },
  {
    id: "social-navigation-bt",
    title: "social_navigation_bt — Reactive Social Navigation Behavior Trees",
    subtitle: "C++17 & BehaviorTree.CPP v4 Conflict Resolution Executive for ROS",
    category: "Robotics & Autonomy",
    featured: false,
    year: "2025 – 2026",
    locationOrContext: "Ph.D. Research · Universidad Veracruzana",
    summary:
      "Socially aware robot navigation package built in C++17 with BehaviorTree.CPP v4 and ROS, providing modular condition and action nodes for close-quarters human-robot path conflict resolution.",
    highlights: [
      "Custom thread-safe Condition and StatefulAction nodes with front LaserScan, rear sonar, odometry, velocity slew ramping, and PTU head-tracking management.",
      "Blackboard-driven yielding and symmetric maneuver recovery (ReverseInArc / ForwardInArc and linear backup).",
    ],
    stack: ["C++17", "BehaviorTree.CPP v4", "ROS", "HRI", "Social Navigation"],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/social_navigation_bt",
        variant: "primary",
      },
      {
        label: "2025 Review Paper",
        url: "https://scholar.google.com.mx/citations?user=hAmaFsMAAAAJ&hl=en",
        variant: "outline",
      },
    ],
  },
  {
    id: "ros-hri-attention-recovery",
    title: "ros_hri_attention_recovery — Human Attention & Awareness Stack",
    subtitle: "Modular 3-Package ROS Perception & HRI Executive (Guida & UVerto Robots)",
    category: "Robotics & Autonomy",
    featured: false,
    year: "2024",
    locationOrContext: "University of Coimbra · Portugal & IIIA-UV",
    summary:
      "Modular ROS perception, awareness-monitoring, and executive control stack (is3l_attention, is3l_awareness, jw_executive) for estimating real-time visual human engagement on autonomous service robots.",
    highlights: [
      "Combines PyTorch/OpenCV visual eye-contact detection with 3D human positioning to monitor engagement in real time.",
      "Coordinates autonomous navigation, Pan-Tilt tracking, and motion/audio re-engagement cues; validated on Guida (Portugal) and UVerto (Mexico) and published at IEEE ICIR 2024.",
    ],
    stack: ["ROS", "C++", "Python", "PyTorch", "OpenCV", "HRI"],
    media: {
      type: "image",
      src: "/projects/guida.jpg",
      alt: "Human-Robot Interaction deployment with the Guida service robot at the University of Coimbra",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/ros_hri_attention_recovery",
        variant: "primary",
      },
      {
        label: "IEEE ICIR 2024 Paper",
        url: "https://scholar.google.com.mx/citations?user=hAmaFsMAAAAJ&hl=en",
        variant: "outline",
      },
    ],
  },
  {
    id: "interactive-view",
    title: "InteractiveView — Hand-Controlled 3D Camera",
    subtitle: "Real-Time MediaPipe Hand Tracking & 3D Viewport Control in C++17",
    category: "3D Vision & Graphics",
    featured: false,
    year: "2026",
    locationOrContext: "C++17 · openFrameworks · MediaPipe",
    summary:
      "Real-time interactive 3D camera controller built with openFrameworks and MediaPipe hand landmark tracking for touchless 3D scene manipulation.",
    highlights: [
      "Maps live webcam hand gestures and 3D landmarks directly to smooth 6-DoF camera orbit, pan, and zoom transformations.",
    ],
    stack: ["C++17", "openFrameworks", "MediaPipe", "3D Graphics", "Linux"],
    media: {
      type: "video",
      src: "/projects/interactive_view.webm",
      poster: "/projects/interactive_view_poster.jpg",
      alt: "InteractiveView real-time hand-controlled 3D camera demo",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/InteractiveView",
        variant: "primary",
      },
    ],
  },
  {
    id: "dithering-gl",
    title: "DitheringGL — Real-Time Segmentation & GLSL Dithering",
    subtitle: "GPU-Accelerated ModernGL Fragment Shaders + MediaPipe TFLite",
    category: "3D Vision & Graphics",
    featured: false,
    year: "2026",
    locationOrContext: "Python 3.12 · ModernGL · MediaPipe",
    summary:
      "Real-time computer vision and OpenGL pipeline isolating human subjects from the background, obscuring facial details, and executing a custom ordered-dithering GLSL shader.",
    highlights: [
      "Streams MediaPipe TFLite selfie segmentation masks into custom ModernGL vertex and fragment shaders at live webcam frame rates.",
    ],
    stack: ["Python 3.12", "ModernGL", "GLSL Shaders", "MediaPipe", "TFLite", "OpenCV"],
    media: {
      type: "video",
      src: "/projects/dithering_gl.webm",
      poster: "/projects/dithering_gl_poster.jpg",
      alt: "DitheringGL real-time person segmentation and OpenGL dithering shader demo",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/DitheringGL",
        variant: "primary",
      },
    ],
  },
  {
    id: "interactive-displacement-map",
    title: "InteractiveDisplacementMap — 3D FBM Shader Terrain",
    subtitle: "Real-Time Fractal Brownian Motion Mesh Displacement in C++17 & GLSL",
    category: "3D Vision & Graphics",
    featured: false,
    year: "2026",
    locationOrContext: "C++17 · openFrameworks · GLSL",
    summary:
      "Interactive 3D displacement map generator built with openFrameworks and custom GLSL shaders using procedural Fractal Brownian Motion (FBM) textures.",
    highlights: [
      "GPU-driven vertex displacement and interactive parameter controls in C++17 and OpenGL.",
    ],
    stack: ["C++17", "openFrameworks", "GLSL Shaders", "Procedural 3D", "Linux"],
    media: {
      type: "video",
      src: "/projects/displacement_map.webm",
      poster: "/projects/displacement_map_poster.jpg",
      alt: "InteractiveDisplacementMap real-time 3D Fractal Brownian Motion shader demo",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/InteractiveDisplacementMap",
        variant: "primary",
      },
    ],
  },
  {
    id: "galactic-field",
    title: "Galactic_Field — Real-Time OpenGL 4.6 Space Environment",
    subtitle: "Textured Planetary Meshes & Interactive 3D Rendering in C++17",
    category: "3D Vision & Graphics",
    featured: false,
    year: "2026",
    locationOrContext: "C++17 · OpenGL 4.6 · openFrameworks",
    summary:
      "Real-time 3D space field simulation built in C++17 with openFrameworks and OpenGL 4.6 featuring multi-layered planetary surface/cloud meshes and interactive lighting.",
    highlights: [
      "Custom 3D mesh loading, multi-texture sphere mapping, and real-time camera navigation.",
    ],
    stack: ["C++17", "OpenGL 4.6", "openFrameworks", "3D Rendering", "Linux"],
    media: {
      type: "video",
      src: "/projects/galactic_field.webm",
      poster: "/projects/galactic_field_poster.jpg",
      alt: "Galactic_Field real-time 3D OpenGL 4.6 space rendering demo",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/Galactic_Field",
        variant: "primary",
      },
    ],
  },
  {
    id: "ros-pose-estimate",
    title: "pose_estimate_demo — ROS Human Detection & 3D Pose Estimation",
    subtitle: "C++ ROS Nodes Projecting 2D Detections into Base-Link XYZ Coordinates",
    category: "Robotics & Autonomy",
    featured: false,
    year: "2024",
    locationOrContext: "ROS · C++ · OpenCV",
    summary:
      "ROS package detecting pedestrians and faces via HOG and Haar cascades and transforming 2D bounding boxes into 3D XYZ coordinates relative to the robot's base_link frame.",
    highlights: [
      "Integrates modular C++ detector nodes (hog, haar_cascade) with 3D coordinate projection and RViz proxemic markers.",
    ],
    stack: ["ROS", "C++", "OpenCV", "Coordinate Frames", "RViz"],
    media: {
      type: "image",
      src: "https://raw.githubusercontent.com/JHermosillaD/pose_estimate_demo/main/test.gif",
      alt: "pose_estimate_demo ROS human detection and 3D position estimation in RViz",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/pose_estimate_demo",
        variant: "primary",
      },
    ],
  },
  {
    id: "reinforcement-learning-haw",
    title: "Reinforcement_learning — Self-Optimizing Systems Simulators",
    subtitle: "Custom Multi-Agent & Mobile Robot RL Environments (HAW Hamburg)",
    category: "Robotics & Autonomy",
    featured: false,
    year: "2023",
    locationOrContext: "HAW Hamburg · Germany",
    summary:
      "Reinforcement learning environments and training notebooks developed during the Self-Optimizing Systems coursework and research stay at HAW Hamburg.",
    highlights: [
      "Custom 2D autonomous driving / pedestrian interaction simulator (V1) and mobile robot experience-replay navigation simulator (V2).",
    ],
    stack: ["Python", "Reinforcement Learning", "OpenAI Gym", "Jupyter"],
    media: {
      type: "dual-gif",
      src: "https://raw.githubusercontent.com/JHermosillaD/Reinforcement_learning/main/environment_simulator_V1/imgs/episode_3.gif",
      secondarySrc: "https://raw.githubusercontent.com/JHermosillaD/Reinforcement_learning/main/environment_simulator_V2/output/test_1.gif",
      primaryLabel: "Env V1",
      secondaryLabel: "Env V2",
      alt: "Reinforcement_learning custom simulator episodes V1 and V2",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/Reinforcement_learning",
        variant: "primary",
      },
    ],
  },
  {
    id: "tecnotlalli",
    title: "TecnoTlalli a Tech Ecosystem Map of Mexico",
    subtitle: "Open-Source Full-Stack Mapping of Mexico's Tech Sector",
    category: "Full-Stack & Developer Tools",
    featured: false,
    year: "2026",
    locationOrContext: "Next.js · FastAPI · PostgreSQL",
    summary:
      "Open-source geospatial web application mapping verified technology development organizations across Mexico from official INEGI registries using semantic embeddings.",
    highlights: [
      "Full-stack architecture pairing a FastAPI + SQLAlchemy + PostgreSQL backend with a Next.js, React, and MapLibre GL JS frontend.",
      "Uses MiniLM sentence embeddings to filter official national business records into labels.",
    ],
    stack: ["TypeScript", "Next.js", "React", "FastAPI", "PostgreSQL", "MiniLM", "MapLibre GL"],
    media: {
      type: "image",
      src: "/projects/tecnotlali_preview.png",
      alt: "TecnoTlalli interactive MapLibre geospatial clustering of 7,277 technology organizations across Mexico",
    },
    links: [
      {
        label: "Live App",
        url: "https://tecnotlalli.vercel.app",
        variant: "primary",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/TecnoTlalli",
        variant: "outline",
      },
    ],
  },
  {
    id: "qr-scanner-ros",
    title: "qr_scanner — ROS QR Code Detection & String Publisher",
    subtitle: "C++ & ZBar Real-Time Camera Barcode Node for ROS",
    category: "Robotics & Autonomy",
    featured: false,
    year: "2024",
    locationOrContext: "ROS · C++ · ZBar",
    summary:
      "Lightweight C++ ROS package for real-time QR code detection and payload decoding from robot camera streams using ZBar.",
    highlights: [
      "Decodes QR landmarks from live ROS image topics and publishes string payloads for robot localization and task triggers.",
    ],
    stack: ["ROS", "C++", "ZBar", "Computer Vision"],
    media: {
      type: "image",
      src: "https://raw.githubusercontent.com/JHermosillaD/qr_scanner/main/demo.png",
      alt: "qr_scanner ROS QR detection demo",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/qr_scanner",
        variant: "primary",
      },
    ],
  },
  {
    id: "depth-histogram",
    title: "Depth_Histogram — 16-Bit Depth Map Analysis & Equalization",
    subtitle: "C++ & OpenCV Depth Sensor Processing Pipeline",
    category: "3D Vision & Graphics",
    featured: false,
    year: "2023",
    locationOrContext: "C++ · OpenCV · Depth Sensors",
    summary:
      "C++ OpenCV implementation for computing, visualizing, filtering, and equalizing histograms of 16-bit depth maps from RGB-D cameras.",
    highlights: [
      "Improves depth contrast and valid range inspection across raw 16-bit sensor frames.",
    ],
    stack: ["C++", "OpenCV", "16-Bit Depth Maps", "Image Processing"],
    media: {
      type: "dual-gif",
      src: "https://raw.githubusercontent.com/JHermosillaD/Depth_Histogram/main/results/equal_img.png",
      secondarySrc: "https://raw.githubusercontent.com/JHermosillaD/Depth_Histogram/main/results/dpt_histo_equal.png",
      primaryLabel: "Equalized Depth",
      secondaryLabel: "Depth Histogram",
      alt: "Depth_Histogram 16-bit depth equalization and histogram plots",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/Depth_Histogram",
        variant: "primary",
      },
    ],
  },
  {
    id: "overleaf-vscode",
    title: "overleaf-color-theme — VS Code Theme & LaTeX Initializer",
    subtitle: "Published Visual Studio Marketplace Extension for Scientific Writing",
    category: "Full-Stack & Developer Tools",
    featured: false,
    year: "2026",
    locationOrContext: "VS Code Marketplace Extension",
    summary:
      "VS Code extension providing an Overleaf-inspired light editor theme and a one-command LaTeX workspace initializer.",
    highlights: [
      "Published on the VS Code Marketplace with automatic build-artifact cleanup, SyncTeX configuration, and non-destructive .vscode setup.",
    ],
    stack: ["JavaScript", "VS Code API", "LaTeX", "Developer Tooling"],
    media: {
      type: "image",
      src: "https://raw.githubusercontent.com/JHermosillaD/overleaf-color-theme/master/images/example.png",
      alt: "Overleaf Light Color Theme in Visual Studio Code",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/overleaf-color-theme",
        variant: "primary",
      },
    ],
  },
  {
    id: "microalgae-biophysics",
    title: "Microalgae — Active Motility, Voronoi & Diffusion Modeling",
    subtitle: "Quantitative Microscopy Tracking & Statistical Physics of Chlorococcum sp.",
    category: "Data Science & Physics",
    featured: false,
    year: "2022",
    locationOrContext: "Computational Biophysics · Python · Fiji",
    summary:
      "Quantitative study of the active movement and spatial distribution of the microalga Chlorococcum sp. combining automated microscopy spot tracking, Voronoi spatial tessellation, and diffusion-equation modeling.",
    highlights: [
      "Extracted multi-frame cell trajectories from time-lapse microscopy sequences using Fiji and custom Python analysis pipelines.",
      "Modeled spatial clustering via dynamic Voronoi diagrams alongside mean-squared displacement and diffusion dynamics.",
    ],
    stack: ["Python", "Biophysics", "Statistical Mechanics", "Voronoi Analysis", "Fiji", "Jupyter"],
    media: {
      type: "dual-gif",
      src: "https://raw.githubusercontent.com/JHermosillaD/Microalgae/master/v-h-algas/Voronoi/image/voronoi-t-1.jpg",
      secondarySrc: "https://raw.githubusercontent.com/JHermosillaD/Microalgae/master/v-h-algas/Diffusion%20equation/image/v-h-agglgas-1.jpg",
      primaryLabel: "Voronoi Tiling",
      secondaryLabel: "Diffusion Analysis",
      alt: "Microalgae Chlorococcum sp. Voronoi tessellation and diffusion analysis",
    },
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/Microalgae",
        variant: "primary",
      },
    ],
  },
  {
    id: "mediapipedroid",
    title: "MediaPipeDroid — Android Real-Time Head Pose Estimation",
    subtitle: "On-Device Face Landmarker & OpenCV Pipeline in Kotlin",
    category: "3D Vision & Graphics",
    featured: false,
    year: "2026",
    locationOrContext: "Android · Kotlin · MediaPipe · OpenCV",
    summary:
      "Native Android application performing real-time 3D head pose estimation on mobile camera streams using MediaPipe Face Landmarker and OpenCV.",
    highlights: [
      "Built in Kotlin with Gradle 8.13 for low-latency mobile edge inference.",
    ],
    stack: ["Kotlin", "Android", "MediaPipe", "OpenCV", "Edge AI"],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/MediaPipeDroid",
        variant: "primary",
      },
    ],
  },
  {
    id: "kinova-kitchen-lab",
    title: "kinova_kitchen_lab — Kinova Gen3 Kitchen Simulation",
    subtitle: "ROS & Gazebo Manipulation Environment with Custom 3D Assets",
    category: "Robotics & Autonomy",
    featured: false,
    year: "2024",
    locationOrContext: "ROS · Gazebo · Kinova Gen3",
    summary:
      "ROS package configuring custom Gazebo kitchen worlds, household object meshes, and RViz setups for Kinova Gen3 robotic arm manipulation experiments.",
    highlights: [
      "Includes custom world definitions, launch configurations, and 3D kitchen models for manipulation testing.",
    ],
    stack: ["ROS", "CMake", "Gazebo", "Kinova Gen3", "RViz"],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/JHermosillaD/kinova_kitchen_lab",
        variant: "primary",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  ...PROJECT_ORDER.map((id) => RAW_PROJECTS.find((p) => p.id === id)).filter(
    (p): p is ProjectItem => Boolean(p),
  ),
  ...RAW_PROJECTS.filter((p) => !PROJECT_ORDER.includes(p.id)),
];

export const FEATURED_PROJECTS: ProjectItem[] = FEATURED_PROJECT_IDS.map((id) =>
  RAW_PROJECTS.find((p) => p.id === id),
).filter((p): p is ProjectItem => Boolean(p));

export const ARCHIVE_PROJECTS: ArchiveProjectItem[] = [
  {
    title: "Mexican_forecasting — GDP Time-Series Forecasting (LSTM vs. GRU)",
    stack: "Python · LSTM / GRU · Deep Learning",
    desc: "Comparative recurrent neural network study modeling Mexico's Financial and Insurance Services GDP sector.",
    url: "https://nbviewer.org/github/JHermosillaD/Mexican_forecasting/blob/main/analysis.ipynb#",
    img: "/data_mexico.png",
  },
  {
    title: "Autoencoders — Deep, Sparse & Denoising Architectures",
    stack: "Python · Representation Learning · Anomaly Detection",
    desc: "Exploration of autoencoder architectures, hyperparameter tuning, and unsupervised anomaly detection.",
    url: "https://nbviewer.org/github/JHermosillaD/Autoencoders/blob/main/Autoencoder.ipynb#",
    img: "https://raw.githubusercontent.com/JHermosillaD/Autoencoders/main/images/structure.png",
  },
  {
    title: "deep_learning — LeNet-5 & Neural Network Visualizations",
    stack: "Python · CNNs · Feature Space Analysis",
    desc: "Deep learning implementations with layer activation maps, latent clustering, and confusion matrix diagnostics.",
    url: "https://github.com/JHermosillaD/deep_learning",
    img: "https://raw.githubusercontent.com/JHermosillaD/deep_learning/main/LeNet5/cluster.png",
  },
  {
    title: "ID3 — Command-Line Decision Tree Implementation",
    stack: "Information Theory · Python · CLI",
    desc: "Implementation of the classic ID3 decision-tree induction algorithm and a proposed splitting improvement.",
    url: "https://github.com/JHermosillaD/ID3",
    img: "https://raw.githubusercontent.com/JHermosillaD/ID3/main/data/output/result.png",
  },
  {
    title: "haar_cascade & hog — Modular ROS Face & Pedestrian Detectors",
    stack: "ROS · C++ · OpenCV",
    desc: "Standalone ROS Noetic C++ detector packages for real-time face and full-body pedestrian detection.",
    url: "https://github.com/JHermosillaD/hog",
    img: "https://raw.githubusercontent.com/JHermosillaD/hog/main/hog.png",
  },
  {
    title: "Coral_tflite_detection — Google Coral Edge TPU Detector",
    stack: "Python · TensorFlow Lite · Edge TPU",
    desc: "Lightweight object detection script accelerated on a Google Coral Edge TPU.",
    url: "https://github.com/JHermosillaD/Coral_tflite_detection",
  },
  {
    title: "docker-pytorch-env — Reproducible GPU ML Container",
    stack: "Docker · PyTorch · Ubuntu / CUDA",
    desc: "Containerized PyTorch development environment for reproducible deep learning experiments.",
    url: "https://github.com/JHermosillaD/docker-pytorch-env",
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    title: "Robotic Motion Techniques for Socially Aware Navigation: A Scoping Review",
    authors: "J. E. Hermosilla-Díaz, E. J. Rechy-Ramírez, A. Marín-Hernández",
    venue: "Future Internet, Vol. 17, Issue 12, Art. 552 (MDPI)",
    year: "2025",
    type: "Journal",
    badge: "First Author · Journal",
    url: "https://scholar.google.com.mx/citations?user=hAmaFsMAAAAJ&hl=en",
  },
  {
    title: "Recovering Visual Human's Attention in Human-Robot Interaction for a Promoter Service Robot",
    authors: "J. E. Hermosilla-Díaz, A. Solovov, M. Zarei, J. J. Reyes-Montiel, V. Gautam, et al.",
    venue: "IEEE 3rd International Conference on Intelligent Reality (ICIR)",
    year: "2024",
    type: "Conference",
    badge: "First Author · IEEE",
    url: "https://scholar.google.com.mx/citations?user=hAmaFsMAAAAJ&hl=en",
  },
  {
    title: "Line of Sight Estimation for Interacting with Large Screens Virtual Environments",
    authors: "J. Arámburo-Aguilar, A. Y. Hernández-Sánchez, J. J. Reyes-Montiel, J. E. Hermosilla-Díaz, et al.",
    venue: "IEEE 3rd International Conference on Intelligent Reality (ICIR)",
    year: "2024",
    type: "Conference",
    url: "https://scholar.google.com.mx/citations?user=hAmaFsMAAAAJ&hl=en",
  },
  {
    title: "Offline Feature-Based Reinforcement Learning with Preprocessed Image Inputs for Liquid Pouring Control",
    authors: "S. Pareigis, J. E. Hermosilla-Díaz, J. J. Reyes-Montiel, F. L. Maaß, H. Haase, et al.",
    venue: "20th International Conference on Informatics in Control, Automation and Robotics (ICINCO)",
    year: "2023",
    type: "Conference",
    url: "https://scholar.google.com.mx/citations?user=hAmaFsMAAAAJ&hl=en",
  },
  {
    title: "A Proxemic Potential Field Approach for Modeling Interactions Between Autonomous Vehicles with Pedestrians and Cyclists",
    authors: "J. E. Hermosilla-Díaz, A. Marín-Hernández, M. González-Mendoza",
    venue: "IEEE International Autumn Meeting on Power, Electronics and Computing (ROPEC)",
    year: "2022",
    type: "Conference",
    badge: "Best Paper Award",
    url: "https://scholar.google.com.mx/citations?user=hAmaFsMAAAAJ&hl=en",
  },
];

export interface GallerySlide {
  kind: "Robot Platform" | "Lab & Field";
  title: string;
  img: string;
}

export const ROBOTICS_GALLERY: GallerySlide[] = [
  // Robot Platforms (/robots/*)
  { kind: "Robot Platform", title: "Clearpath Husky + UR5", img: "/robots/husky.png" },
  { kind: "Robot Platform", title: "Guida Service Robot", img: "/robots/guida.jpg" },
  { kind: "Robot Platform", title: "UVerto Service Robot", img: "/robots/uverto.png" },
  { kind: "Robot Platform", title: "Omnidirectional Base", img: "/robots/omnibot.png" },
  { kind: "Robot Platform", title: "Mitsubishi Industrial Arm", img: "/robots/mitsubishi.png" },
  { kind: "Robot Platform", title: "SoftBank NAO Humanoid", img: "/robots/nao.png" },

  // Lab & Field (/working/*)
  { kind: "Lab & Field", title: "HAW Hamburg Lab", img: "/working/me_and_husky.jpg" },
  { kind: "Lab & Field", title: "University of Coimbra", img: "/working/img2.png" },
  { kind: "Lab & Field", title: "Corridor Navigation Trial", img: "/working/img4.png" },
  { kind: "Lab & Field", title: "RoboCup@Home Diagnostics", img: "/working/me_and_team_at_tournament1.jpg" },
  { kind: "Lab & Field", title: "RoboCup Mexican Open", img: "/working/me_and_team_at_tournament2.jpg" },
  { kind: "Lab & Field", title: "ICINCO Poster Session", img: "/working/me_and_poster1.jpg" },
  { kind: "Lab & Field", title: "ICINCO Poster Presentation", img: "/working/me_and_poster2.jpg" },
  { kind: "Lab & Field", title: "Tabletop Interaction Setup", img: "/working/img3.png" },
  { kind: "Lab & Field", title: "HRI Lab Testing", img: "/working/me_robot_and_friend.jpg" },
  { kind: "Lab & Field", title: "IIIA-UV Robotics Team", img: "/working/me_and_team.jpg" },
  { kind: "Lab & Field", title: "IEEE Chapter Fest Talk", img: "/working/img8.png" },
  { kind: "Lab & Field", title: "Thesis Presentation", img: "/working/img7.png" },
  { kind: "Lab & Field", title: "Robotics Seminar", img: "/working/img6.png" },
  { kind: "Lab & Field", title: "Media Outreach", img: "/working/img1.png" },
  { kind: "Lab & Field", title: "Lab Demonstration", img: "/working/me_and_visitors1.jpg" },
  { kind: "Lab & Field", title: "Hardware Walkthrough", img: "/working/me_and_visitors2.jpg" },
  { kind: "Lab & Field", title: "Robotics Community", img: "/working/me_and_robotic%20community.jpg" },
];
