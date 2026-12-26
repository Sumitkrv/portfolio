import type { Project } from "@/types/project";

export const projects: readonly Project[] = [
  {
    slug: "watch-party",
    title: "Watch Party",
    category: "Full-stack · Real-time systems",
    featured: true,
    description:
      "A full-stack YouTube watch room that syncs playback across browsers and keeps chat and a shared queue in the same space.",
    overview:
      "Watch Party gives small groups a shared room for watching YouTube. Guests join with a room code or invitation link, then use the room’s player, participant list, chat, and video queue.",
    problem:
      "A shared video link opens an independent player in each browser. People miss pauses and seeks, and a late join or page refresh can leave someone at a different point in the video.",
    solution:
      "Each room gets a playback timeline owned by the server. Clients reconcile their embedded players against that timeline, and the room snapshot gives new and returning guests its current state.",
    screenshots: [
      {
        src: "/projects/watch-party-room.webp",
        alt: "Watch Party room with an embedded test player, synchronized playback controls, and live room chat",
        width: 1425,
        height: 1011,
        caption:
          "Room screenshot from the project repository. The browser test player stands in for the YouTube embed.",
      },
      {
        src: "/projects/watch-party-landing.webp",
        alt: "Hosted Watch Party landing page with options to create a room or join with a code",
        width: 1440,
        height: 930,
        caption: "Hosted demo · Room creation and invite entry",
      },
    ],
    stack: ["React", "Node.js", "Socket.IO", "Express", "Redis"],
    repository: "https://github.com/Sumitkrv/WatchPartyApp",
    demo: "https://watch-party-app-iota.vercel.app/",
    credit: { name: "Pari Tiwari", url: "https://github.com/Pari-t23" },
    features: [
      "Server-authoritative playback across browsers",
      "Live room chat and a shared video queue",
      "Invitation links, room codes, and guest sessions",
      "Host and moderator controls, including ownership transfer",
      "Playback recovery for late joins, refreshes, and reconnects",
    ],
    architecture: {
      title: "System architecture",
      description:
        "React renders the room and controls the YouTube iframe. Express and Socket.IO manage guest sessions and room state. The embedded player streams video directly from YouTube.",
      steps: [
        {
          title: "React browser client",
          description:
            "Renders the player, roster, chat and queue. Sends room actions and applies playback snapshots.",
        },
        {
          title: "Express + Socket.IO",
          description:
            "Starts guest sessions, checks room membership and permissions, then broadcasts accepted state changes.",
        },
        {
          title: "Room state",
          description:
            "Runs in memory locally or uses Redis for shared state. The Socket.IO Redis adapter distributes broadcasts across instances.",
        },
      ],
      source: {
        label: "Repository architecture notes",
        url: "https://github.com/Sumitkrv/WatchPartyApp/blob/main/docs/ARCHITECTURE.md",
      },
    },
    implementation: [
      {
        title: "Synchronizing embedded players",
        description:
          "Accepted play, pause and seek actions advance a versioned room timeline. The client estimates server time from clock samples and reconciles the embedded player with the resulting target position.",
      },
      {
        title: "Recovering after a disconnect",
        description:
          "A returning browser can resume its guest session during the grace period. It receives the current room snapshot and requests chat messages separately so it can catch up.",
      },
      {
        title: "Keeping room actions consistent",
        description:
          "The server checks roles before changing playback or the queue. Room storage holds the shared state, and Socket.IO broadcasts the changes to connected participants.",
      },
    ],
  },
  {
    slug: "ai-heart-disease-predictor",
    title: "AI Heart Disease Predictor",
    category: "Applied machine learning",
    description:
      "A Python project that compares heart disease classifiers and demonstrates how a saved model can run through a Streamlit interface.",
    overview:
      "The project has two parts. Python notebooks explore preprocessing and classifier comparison, while a Streamlit app collects health and lifestyle inputs and displays the saved model’s risk estimate.",
    problem:
      "Classifier experiments need a repeatable way to prepare tabular inputs and compare model behavior. A notebook also makes it hard to explore the trained model without running the experiment code.",
    solution:
      "Use notebooks to prepare the data and evaluate classifiers. Save the classifier and its feature information, then have Streamlit turn a set of form inputs into a prediction.",
    screenshots: [
      {
        src: "/projects/heart-predictor-form.webp",
        alt: "Streamlit predictor form with sliders for age, cholesterol, and blood pressure and controls for lifestyle inputs",
        width: 1440,
        height: 930,
        caption: "Local Streamlit run · Health and lifestyle input form",
      },
      {
        src: "/projects/heart-predictor-output.webp",
        alt: "Streamlit output panel with the model’s risk band and score for sample inputs",
        width: 1312,
        height: 182,
        caption: "Local Streamlit run · Example prediction for sample inputs",
      },
    ],
    stack: ["Python", "Scikit-learn", "XGBoost", "Streamlit"],
    repository: "https://github.com/Sumitkrv/Heart-disease-predictor",
    features: [
      "Tabular preprocessing and feature engineering",
      "Side-by-side comparisons of multiple classifiers",
      "Streamlit form with health and lifestyle inputs",
      "Model score and a low, medium or high risk band",
    ],
    architecture: {
      title: "Training and inference workflow",
      description:
        "The notebooks handle model development. The Streamlit app loads saved artifacts and prepares each submitted row for inference.",
      steps: [
        {
          title: "Prepare tabular data",
          description:
            "Clean records, encode categories and derive features from health inputs. Experiments include standard scaling and a power transform.",
        },
        {
          title: "Compare and train",
          description:
            "Compare classifiers on held-out data. A separate XGBoost notebook runs stratified cross-validation and exports model artifacts.",
        },
        {
          title: "Serve predictions",
          description:
            "Streamlit orders the form inputs using the saved feature list, applies the available scaler and passes the row to the classifier.",
        },
      ],
      source: {
        label: "Training notebook",
        url: "https://github.com/Sumitkrv/Heart-disease-predictor/blob/main/disml2.ipynb",
      },
    },
    research: {
      dataset: {
        name: "Dataset used in the classifier comparison notebook",
        url: "https://github.com/Sumitkrv/Heart-disease-predictor/blob/main/perfect_heart_dataset_4000.csv",
      },
      methodology:
        "The comparison notebook uses a stratified holdout to evaluate logistic regression, k-nearest neighbors, decision trees, random forests, an SVM, and an XGBoost/logistic regression stack. A separate XGBoost notebook uses stratified cross-validation.",
    },
    implementation: [
      {
        title: "Preprocessing experiments",
        description:
          "The XGBoost notebook drops missing records, derives features such as age groups and an age–cholesterol interaction, encodes categories, and experiments with scaling and power transformation.",
      },
      {
        title: "Preparing form inputs for inference",
        description:
          "Streamlit builds a single pandas row, fills missing feature columns with zeros and orders columns using the saved feature list. The app applies a saved standard scaler when available. The power transform belongs to the notebook experiment.",
      },
      {
        title: "Presenting the model’s output",
        description:
          "The app reads the positive-class score when the classifier exposes it and displays the score alongside a low, medium or high band.",
      },
    ],
  },
];
