export const owner = {
  name: "Vaishnav Yewale",
  github: "https://github.com/vaishnavyewale",
  linkedin: "https://www.linkedin.com/in/vaishnav-yewale-01216a3ba/",
  email: "vaishnavyewale26@gmail.com",
};
export const origin = "https://nexusforge-dev.vercel.app";
export const sections = ["Home", "Projects", "Expertise", "About", "Contact"];
export type Project = {
  name: string;
  status: "Planned" | "Released" | "In development" | "Prototype" | "Archived";
  summary: string;
  stack: string[];
};
export type Study = Project & {
  slug: string;
  version: string;
  demo: string;
  source: string;
  release: string;
  commit: string;
  problem: string;
  solution: string;
  features: string[];
  limits: string;
  shots: { src: string; alt: string; caption: string }[];
  architecture: { flows: string[][]; nodes: Record<string, string> };
  workflow: string[];
  decisions: string[][];
  metrics: string[][];
};
const source = owner.github + "/ML-Data-Doctor";
export const flagship: Study = {
  name: "ML Data Doctor",
  slug: "ml-data-doctor",
  status: "Released",
  version: "v1.0.0",
  commit: "27e9f59",
  summary:
    "A workspace for finding data quality issues, previewing fixes and comparing machine learning models on the same training folds.",
  demo: "https://ml-data-doctor.vercel.app/",
  source,
  release: source + "/releases/tag/v1.0.0",
  stack: ["Python", "FastAPI", "Scikit-learn", "React", "Docker"],
  limits:
    "The public demo uses synthetic datasets and precomputed scores. Run the app locally to upload your own data, train models and evaluate a reserved test set.",
  problem:
    "A missing value is easy to count. Deciding what to do with it is harder. Filling gaps before a split can let test data influence training, and changing a spreadsheet in place makes the decision hard to retrace.",
  solution:
    "I built a workflow that connects each finding to the affected rows. You can preview a cleaning recipe, check the result and keep the original version for comparison.",
  features: [
    "Profile missing values, duplicates, outliers and feature relationships with interactive charts.",
    "Review cleaning suggestions, encode categories and check readiness against validation rules.",
    "Compare versions for drift and export datasets, reproducible recipes and PDF reports.",
  ],
  shots: [
    {
      src: "/demo-sample.png",
      alt: "Employee sample dashboard showing six missing cells and two extra duplicate rows",
      caption:
        "Inspect the employee sample. Start with the missing cells, then check which columns need attention.",
    },
    {
      src: "/demo-comparison.png",
      alt: "Decision tree, linear regression and training mean compared across three folds",
      caption:
        "Check the prediction error on each fold. The training mean gives the regression models a simple reference to beat.",
    },
  ],
  architecture: {
    flows: [
      ["React", "FastAPI", "Redis", "RQ workers"],
      ["FastAPI", "PostgreSQL"],
      ["RQ workers", "PostgreSQL"],
      ["FastAPI", "Storage"],
      ["RQ workers", "Storage"],
      ["Grafana", "Prometheus", "FastAPI"],
    ],
    nodes: {
      React:
        "The dashboard sends files and JSON to FastAPI and presents findings and previews so you can review changes before applying them.",
      FastAPI:
        "The API validates requests, coordinates dataset operations and queues longer jobs. This keeps user actions separate from expensive processing.",
      Redis:
        "Redis holds the job queue between the API and RQ workers so processing can continue outside an HTTP request.",
      "RQ workers":
        "Workers pick up queued jobs, read the requested version from storage and update job state in PostgreSQL. This keeps long runs off the API process.",
      PostgreSQL:
        "The API and workers use a common database for ownership, recipes and job status so a refresh can recover progress.",
      Storage:
        "The API and workers need the same input bytes. Shared storage keeps original files available independently of each process.",
      Grafana:
        "Optional dashboards query Prometheus to show request failures and worker availability in one place.",
      Prometheus:
        "Prometheus collects metrics from the API over time so Grafana can show changes in service health.",
    },
  },
  workflow: [
    "Choose a target and check its labels before comparing classifiers or regressors.",
    "Reserve test rows. Within each cross-validation split, fit preprocessing and the model using only the training fold.",
    "Compare candidates with a simple reference predictor on identical folds. Check how much scores vary between splits.",
    "Refit the selected pipeline on all training rows and explicitly request a final test evaluation.",
  ],
  decisions: [
    [
      "What if the target is missing?",
      "The app asks you to review and explicitly exclude unlabeled rows or choose another target. Filling in a label would invent the answer the model needs to learn.",
    ],
    [
      "How do you prevent leakage?",
      "Learn fill values, scaling and category mappings on the training partition. Apply the fitted transformations to validation or test rows without learning from them.",
    ],
    [
      "Why keep versions?",
      "A cleaning recipe belongs to a specific input. Keeping the original and recording the transformations makes it possible to review changes and reproduce a run.",
    ],
    [
      "Why use a baseline?",
      "An error score alone has little context. For regression, predicting the training mean shows whether a more complex model earns its extra complexity.",
    ],
  ],
  metrics: [
    ["112", "Backend tests passed"],
    ["88.80%", "Backend test coverage"],
    ["4", "Component tests passed"],
    ["8", "Chromium workflows passed"],
    ["3", "Synthetic datasets"],
    ["15", "Downloadable demo files"],
  ],
};
export const studies = [flagship];
export const projects: Project[] = [
  {
    name: "Predictive Maintenance & Failure Intelligence System",
    status: "Planned",
    summary:
      "Using machine learning to predict equipment failures, identify early warning signs and support maintenance decisions.",
    stack: ["Traditional ML", "Predictive Analytics"],
  },
  {
    name: "Enterprise Document Intelligence & Research Assistant",
    status: "Planned",
    summary:
      "Building a RAG-powered assistant for document search, contextual question answering and source-backed research.",
    stack: ["Generative AI", "RAG"],
  },
];
export const expertise = [
  [
    "Machine learning",
    "Scikit-learn, preprocessing, classification, regression and cross-validation",
  ],
  ["Backend engineering", "Python, FastAPI, REST APIs and background jobs"],
  ["Data engineering", "Pandas, NumPy, SQL and PostgreSQL"],
  ["Infrastructure", "Git, Docker, Redis, Prometheus and Grafana"],
  ["Deep learning", "PyTorch, neural network training and transformers"],
  [
    "Generative AI",
    "Language models, embeddings, vector databases, retrieval and reranking",
  ],
];
