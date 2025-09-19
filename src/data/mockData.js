// Mock data for Drishti-Vani PWA
export const userData = {
  name: "Priya",
  lastOpenedSubject: "Science",
  lastOpenedChapter: "Light - Reflection and Refraction"
};

export const subjects = [
  {
    id: "science",
    name: "Science",
    icon: "🔬",
    progress: 75,
    completedChapters: 12,
    totalChapters: 16
  },
  {
    id: "mathematics",
    name: "Mathematics", 
    icon: "🔢",
    progress: 60,
    completedChapters: 9,
    totalChapters: 15
  },
  {
    id: "social-studies",
    name: "Social Studies",
    icon: "🌍",
    progress: 45,
    completedChapters: 7,
    totalChapters: 14
  },
  {
    id: "english",
    name: "English",
    icon: "📚",
    progress: 80,
    completedChapters: 10,
    totalChapters: 12
  }
];

export const chapters = {
  science: [
    { id: 1, title: "Light - Reflection and Refraction", status: "completed", progress: 100, score: 85 },
    { id: 2, title: "Human Eye and Colorful World", status: "completed", progress: 100, score: 92 },
    { id: 3, title: "Electricity", status: "in-progress", progress: 65, score: 78 },
    { id: 4, title: "Magnetic Effects of Current", status: "not-started", progress: 0, score: 0 },
    { id: 5, title: "Sources of Energy", status: "not-started", progress: 0, score: 0 }
  ],
  mathematics: [
    { id: 1, title: "Real Numbers", status: "completed", progress: 100, score: 88 },
    { id: 2, title: "Polynomials", status: "completed", progress: 100, score: 90 },
    { id: 3, title: "Linear Equations", status: "in-progress", progress: 40, score: 72 },
    { id: 4, title: "Quadratic Equations", status: "not-started", progress: 0, score: 0 },
    { id: 5, title: "Arithmetic Progressions", status: "not-started", progress: 0, score: 0 }
  ],
  "social-studies": [
    { id: 1, title: "Resources and Development", status: "completed", progress: 100, score: 82 },
    { id: 2, title: "Forest and Wildlife", status: "completed", progress: 100, score: 86 },
    { id: 3, title: "Water Resources", status: "in-progress", progress: 30, score: 0 },
    { id: 4, title: "Agriculture", status: "not-started", progress: 0, score: 0 },
    { id: 5, title: "Minerals and Energy Resources", status: "not-started", progress: 0, score: 0 }
  ],
  english: [
    { id: 1, title: "A Letter to God", status: "completed", progress: 100, score: 95 },
    { id: 2, title: "Nelson Mandela", status: "completed", progress: 100, score: 88 },
    { id: 3, title: "Two Stories about Flying", status: "in-progress", progress: 80, score: 85 },
    { id: 4, title: "From the Diary of Anne Frank", status: "not-started", progress: 0, score: 0 },
    { id: 5, title: "The Hundred Dresses", status: "not-started", progress: 0, score: 0 }
  ]
};

export const chatMessages = [
  {
    id: 1,
    sender: "tutor",
    message: "Hello! I'm your AI tutor. How can I help you today?",
    timestamp: "2024-01-15T10:30:00Z"
  },
  {
    id: 2,
    sender: "student", 
    message: "Can you explain how reflection of light works?",
    timestamp: "2024-01-15T10:31:00Z"
  },
  {
    id: 3,
    sender: "tutor",
    message: "Great question! Light reflection occurs when light rays bounce off a surface. The angle of incidence equals the angle of reflection. This is why you can see your image in a mirror.",
    timestamp: "2024-01-15T10:31:30Z"
  },
  {
    id: 4,
    sender: "student",
    message: "What about curved mirrors? How do they work?",
    timestamp: "2024-01-15T10:32:00Z"
  },
  {
    id: 5,
    sender: "tutor",
    message: "Curved mirrors have different properties! Concave mirrors can focus light to a point, while convex mirrors spread light out. This is why concave mirrors are used in telescopes and convex mirrors in car side mirrors.",
    timestamp: "2024-01-15T10:32:45Z"
  }
];

export const textbookContent = {
  1: {
    title: "Light - Reflection and Refraction",
    content: `
      Chapter 10: Light - Reflection and Refraction

      Introduction
      Light is one of the most fascinating phenomena in nature. We see objects around us because light from these objects enters our eyes. But how does light behave when it encounters different surfaces and materials?

      10.1 Reflection of Light
      When light falls on a surface, it bounces back. This phenomenon is called reflection of light. The surface that reflects light is called a reflector or mirror.

      Laws of Reflection:
      1. The incident ray, reflected ray, and the normal at the point of incidence all lie in the same plane.
      2. The angle of incidence is equal to the angle of reflection.

      Types of Reflection:
      - Regular Reflection: When light reflects off a smooth surface like a plane mirror
      - Irregular Reflection: When light reflects off a rough surface

      10.2 Spherical Mirrors
      Spherical mirrors are curved mirrors that form part of a sphere. There are two types:
      
      Concave Mirrors:
      - Also called converging mirrors
      - Reflect light inward to a focal point
      - Used in telescopes, shaving mirrors, and headlights

      Convex Mirrors:
      - Also called diverging mirrors  
      - Reflect light outward
      - Used in car side mirrors and security mirrors

      Key Terms:
      - Pole (P): Center of the mirror
      - Center of Curvature (C): Center of the sphere
      - Radius of Curvature (R): Distance from pole to center
      - Principal Axis: Line joining pole and center of curvature
      - Focus (F): Point where parallel rays converge or appear to diverge
      - Focal Length (f): Distance from pole to focus

      Mirror Formula: 1/f = 1/v + 1/u
      Where f = focal length, v = image distance, u = object distance

      Practice Questions:
      1. State the laws of reflection
      2. What is the difference between concave and convex mirrors?
      3. Where is the image formed when an object is placed at the center of curvature of a concave mirror?
    `
  }
};

export const progressSummary = {
  chaptersCompleted: 38,
  overallProgress: 65,
  activeSubjects: 4,
  averageScore: 86
};