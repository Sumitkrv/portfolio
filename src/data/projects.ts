import type { Project } from "@/types/project";

const watchRepository = "https://github.com/Sumitkrv/WatchPartyApp";
const watchDocs = `${watchRepository}/blob/main/docs`;
const heartRepository = "https://github.com/Sumitkrv/Heart-disease-predictor";
const comparisonNotebook = `${heartRepository}/blob/main/DISEASE_PREDICTION_MODEL.ipynb`;

export const projects: readonly Project[] = [
  {
    slug: "watch-party",
    title: "Watch Party",
    category: "Full-stack · Real-time systems",
    featured: true,
    description:
      "Watch YouTube together with synchronized playback, live chat, and a shared queue.",
    cardFocus:
      "One server-owned timeline keeps viewers together through pauses, seeks, late joins, and reconnects.",
    overview:
      "Guests create a room or join one through a code or invitation link. Each room shares a playback timeline, participant roles, chat, and a video queue. A YouTube player runs in each guest’s browser.",
    problem:
      "A shared video link opens a separate player for every viewer. Pauses and seeks diverge, and a guest who joins late or refreshes may land at the wrong point.",
    solution:
      "The server stores a timestamped, versioned timeline for each room and broadcasts accepted changes over Socket.IO. Browsers use the latest snapshot to align their players.",
    screenshots: [
      {
        src: "/projects/watch-party-room.webp",
        alt: "Watch Party room showing its playback controls, synchronization status, and chat sidebar",
        width: 1425,
        height: 1011,
        caption:
          "Room capture from the project repository. A browser test player stands in for the YouTube embed.",
      },
      {
        src: "/projects/watch-party-landing.webp",
        alt: "Hosted Watch Party landing page with options to create a room or join with a code",
        width: 1440,
        height: 930,
        caption: "Hosted demo landing page with room creation and code entry.",
      },
    ],
    stack: [
      "React",
      "Node.js",
      "Socket.IO",
      "Redis",
      "Express",
      "YouTube IFrame API",
    ],
    repository: watchRepository,
    demo: "https://watch-party-app-iota.vercel.app/",
    demoNote:
      "The demo backend can take a moment to start. If an invite returns a 404, join with the room code from the demo homepage.",
    credit: { name: "Pari Tiwari", url: "https://github.com/Pari-t23" },
    features: [
      "Room codes, invitation links, and guest sessions",
      "Shared play, pause, seek, speed, and queue controls",
      "Live chat with recent history and a participant roster",
      "Host and moderator permissions, including ownership transfer",
      "Playback recovery for late joins, refreshes, and reconnects",
    ],
    architecture: {
      title: "System architecture",
      description:
        "The backend is a modular monolith. Express issues guest sessions over HTTP. Socket.IO carries room actions and broadcasts, with WebSocket and HTTP polling support. The same room rules run against either memory or Redis storage.",
      lanes: [
        {
          direction: "both",
          steps: [
            {
              title: "React browser",
              description:
                "Sends actions, renders room snapshots, and reconciles the embedded player.",
            },
            {
              title: "Express + Socket.IO",
              description:
                "Issues guest sessions, validates actions, checks roles, and broadcasts updates after a commit.",
            },
            {
              title: "Room state",
              description:
                "Stores playback, membership, chat, and queue in memory or Redis. The Redis adapter forwards live events between servers.",
            },
          ],
        },
      ],
      note: "The browser loads video directly from YouTube through the IFrame Player API. The room backend carries control messages and state.",
      source: {
        label: "Read the repository architecture",
        url: `${watchDocs}/ARCHITECTURE.md`,
      },
    },
    implementation: [
      {
        title: "Create or join a room",
        description:
          "The browser requests a guest session, authenticates its socket, and submits a create or join request. The backend validates membership, commits the change, and returns the room snapshot. Other members receive the updated roster.",
      },
      {
        title: "Project the playback position",
        description:
          "A successful action advances the version and records the video, position, playing state, speed, and server timestamp. The browser estimates the clock offset from its lowest-round-trip sample and projects elapsed time at the stored speed. Paused playback keeps its recorded position.",
      },
      {
        title: "Restore a guest after disconnection",
        description:
          "The browser resumes with its tab-scoped guest credential during the grace period. The new socket receives the latest playback, queue, and membership state. Chat history is fetched separately and merged by message ID.",
      },
    ],
    contributions: {
      items: [
        "Built the server-authoritative playback upgrade and the browser logic that keeps embedded players aligned with it.",
        "Added Redis-backed room storage, Docker Compose configuration, and automated tests for room and playback behavior.",
      ],
      source: {
        label: "View my Watch Party implementation commit",
        url: `${watchRepository}/commit/b274d134d5c213e2612ea30eb0795fd11f680728`,
      },
    },
    challenges: [
      {
        title: "Drift and out-of-order updates",
        description:
          "Clients ignore older versions and correct material drift when the player is ready. A cooldown limits repeated seeks. If autoplay is blocked, the viewer can start their player locally without changing the room.",
      },
      {
        title: "Commit and broadcast are separate operations",
        description:
          "Redis mode commits room changes before broadcasting. If a broadcast is missed, a periodic snapshot or reconnect supplies current state. Versions and chat message IDs keep repeats from being applied twice.",
      },
      {
        title: "Invalid room actions",
        description:
          "Handlers validate the request and check room membership and role before changing state. A rejected request returns a structured acknowledgement, and other participants receive updates only for accepted changes.",
      },
    ],
    results: {
      description:
        "The repository audit records passing backend, frontend, browser, and container checks in local test environments.",
      checks: [
        {
          title: "Room recovery and shared state",
          description:
            "Redis-backed integration tests exercised cross-instance delivery, room recovery after a backend failure, and controlled errors when Redis became unavailable.",
        },
        {
          title: "Multi-guest browser journey",
          description:
            "Chromium and Firefox tests covered joining, playback commands, chat, queue changes, refresh, and interrupted connections with a deterministic test player.",
        },
      ],
      source: {
        label: "Read the project verification results",
        url: `${watchDocs}/FINAL_AUDIT.md#final-verification`,
      },
    },
    limitations: [
      {
        title: "Real YouTube playback",
        description:
          "Autoplay, buffering, ads, and seek precision depend on the browser and YouTube embed. Next steps include two-browser checks with actual media and representative network conditions.",
      },
      {
        title: "Room-state contention and live delivery",
        description:
          "A shared Redis revision can cause unrelated rooms to contend. Future work could compare per-room revisions and use a replay stream or durable outbox to recover committed events.",
      },
    ],
  },
  {
    slug: "ai-heart-disease-predictor",
    title: "AI Heart Disease Predictor",
    category: "Applied machine learning",
    description:
      "A Python project with six offline classifier comparisons and a local Streamlit prototype for saved-model inference.",
    cardFocus:
      "Six classifiers evaluated on one stratified holdout, with a separate form-to-prediction workflow.",
    overview:
      "The notebooks explore binary classification on tabular data. The local Streamlit prototype accepts form inputs, aligns them to a saved feature list, and displays a model score and risk band. There is no hosted inference demo.",
    problem:
      "Comparing classifiers requires the same evaluation split and preprocessing fitted on training data. A notebook alone also makes the model difficult to explore through example inputs.",
    solution:
      "Evaluate six classifiers on a shared holdout and build a small Streamlit interface that loads a saved model and accepts one row of inputs at a time.",
    disclaimer:
      "This is an educational machine learning project and is not a medical diagnostic tool.",
    screenshots: [
      {
        src: "/projects/heart-predictor-form.webp",
        alt: "Streamlit form showing age, cholesterol, and blood pressure sliders alongside lifestyle fields",
        width: 1440,
        height: 930,
        caption: "Local Streamlit run with health and lifestyle inputs.",
      },
      {
        src: "/projects/heart-predictor-output.webp",
        alt: "Streamlit output showing the score and risk band for sample inputs",
        width: 1312,
        height: 182,
        caption:
          "Example app output for sample inputs. The score is a model output.",
      },
    ],
    stack: ["Python", "Scikit-learn", "XGBoost", "Streamlit", "Pandas"],
    repository: heartRepository,
    features: [
      "Six classifiers evaluated against one stratified holdout",
      "Separate feature-engineering and XGBoost training experiment",
      "Streamlit form and artifact-based inference",
      "Model score and a low, medium, or high output band",
    ],
    architecture: {
      title: "Training and inference pipeline",
      description:
        "Notebook experiments handle training and evaluation. Streamlit runs the separate inference path with checked-in artifacts.",
      lanes: [
        {
          label: "Offline comparison",
          direction: "forward",
          steps: [
            {
              title: "Tabular dataset",
              description:
                "Split labeled rows into stratified training and test sets.",
            },
            {
              title: "Fit on training data",
              description:
                "Fit scaling for the models that use it and train six classifiers.",
            },
            {
              title: "Score the holdout",
              description:
                "Compare test accuracy from the same split across models.",
            },
          ],
        },
        {
          label: "Streamlit inference",
          direction: "forward",
          steps: [
            {
              title: "Form inputs",
              description:
                "Create a one-row pandas DataFrame from the controls.",
            },
            {
              title: "Align features",
              description:
                "Zero-fill missing columns, apply saved order, and use the scaler when available.",
            },
            {
              title: "Display the output",
              description:
                "Run the saved classifier and map its score to an output band.",
            },
          ],
        },
      ],
      source: {
        label: "View the Streamlit inference code",
        url: `${heartRepository}/blob/main/app.py`,
      },
    },
    research: {
      dataset: {
        name: "Repository CSV with 4,000 labeled rows and 11 input columns",
        url: `${heartRepository}/blob/main/perfect_heart_dataset_4000.csv`,
      },
      methodology:
        "The comparison notebook uses an 80/20 stratified split with a fixed seed. It fits its scaler on the training split for logistic regression, k-nearest neighbors, and SVM. The XGBoost and logistic regression stack fits its own preprocessing within its component pipelines.",
      source: {
        label: "Read the exploratory training notebook",
        url: `${heartRepository}/blob/main/disml2.ipynb`,
      },
    },
    implementation: [
      {
        title: "Explore derived features",
        description:
          "A separate XGBoost notebook drops incomplete rows, derives age groups and an age–cholesterol interaction, one-hot encodes categories, and filters columns by absolute correlation with the target. It experiments with standard scaling, a power transform, and SMOTE.",
      },
      {
        title: "Map the form to the saved schema",
        description:
          "Streamlit converts form inputs to a pandas row, fills any missing model columns with zero, then reorders the row to the saved feature list before optional scaling.",
      },
      {
        title: "Display the classifier score",
        description:
          "The app reads the positive-class score when the estimator provides probabilities and falls back to the predicted class value otherwise. It maps the resulting value to one of three display bands.",
      },
    ],
    contributions: {
      items: [
        "Developed the notebooks for dataset exploration, feature engineering, classifier training, and evaluation.",
        "Built the Streamlit form and connected it to the saved model and feature list.",
      ],
      source: {
        label: "View my predictor implementation commit",
        url: `${heartRepository}/commit/288fc1a6fc4ad9ba8386950fca331224f5071d01`,
      },
    },
    challenges: [
      {
        title: "Compare models on the same data",
        description:
          "The comparison uses a single stratified holdout and fits preprocessing on the training portion. This keeps different model families comparable within that experiment.",
      },
      {
        title: "Match feature order at inference",
        description:
          "The app reorders inputs against saved feature metadata to keep input positions consistent. Its zero-fill fallback keeps the form runnable but does not reproduce the engineered values.",
      },
    ],
    results: {
      description:
        "These are saved notebook outputs from two experiments on the repository dataset. They measure offline classification on those splits.",
      source: {
        label: "Inspect the original notebook outputs",
        url: comparisonNotebook,
      },
      classification: {
        comparison: {
          description:
            "Six-model comparison on the same stratified 800-row holdout.",
          rows: [
            { model: "Logistic regression", accuracy: "82.75%" },
            { model: "K-nearest neighbors", accuracy: "78.00%" },
            { model: "Decision tree", accuracy: "70.75%" },
            { model: "Random forest", accuracy: "78.125%" },
            { model: "Support vector machine", accuracy: "82.25%" },
            { model: "XGBoost + logistic stack", accuracy: "82.75%" },
          ],
        },
        baseline: {
          description:
            "An earlier logistic regression run used a different, unstratified 800-row split. Precision, recall, and F1 below are for the positive class.",
          metrics: [
            { label: "Accuracy", value: "85.625%" },
            { label: "Precision", value: "0.86" },
            { label: "Recall", value: "0.81" },
            { label: "F1-score", value: "0.83" },
          ],
          matrix: { actualNegative: [397, 46], actualPositive: [69, 288] },
        },
      },
    },
    limitations: [
      {
        title: "Feature and transform parity",
        description:
          "The exploratory notebook applies a power transform and creates derived features. Streamlit does not apply that transform and fills absent derived columns with zero. Package feature engineering, selected columns, transforms, and the model together, then add parity tests.",
      },
      {
        title: "Evaluation leakage in the exploratory run",
        description:
          "The XGBoost experiment filters features before the split and runs cross-validation after transformation and oversampling. Move feature selection, scaling, and resampling inside each training fold before interpreting those validation scores.",
      },
      {
        title: "Dataset scope",
        description:
          "The repository does not document how the 4,000-row CSV was collected. Document the data source and validate on an independent dataset before drawing conclusions about generalization.",
      },
    ],
  },
];
