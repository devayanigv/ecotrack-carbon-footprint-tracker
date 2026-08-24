import { useEffect, useMemo, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const activityOptions = {
  transport: ["car", "bus", "train", "bike", "walk"],
  energy: ["electricity", "lpg"],
  food: ["vegetarian", "chicken", "beef", "dairy"],
  shopping: ["clothes", "electronics", "plastic"],
};

const categoryLabels = {
  transport: "Transport",
  energy: "Energy",
  food: "Food",
  shopping: "Shopping",
};

const units = {
  transport: "km",
  energy: "units",
  food: "servings",
  shopping: "items",
};

const tips = [
  "Use public transport twice this week to reduce transport emissions.",
  "Switch off unused appliances and track your electricity units daily.",
  "Choose one low-carbon meal each day for a quick impact win.",
  "Repair or reuse before buying new clothes or electronics.",
];

const quickQuestions = [
  "What is a carbon footprint?",
  "How can I reduce plastic waste?",
  "What is SDG 13?",
  "How can I save electricity?",
];

function getBotReply(question) {
  const text = question.toLowerCase();

  if (text.includes("carbon footprint") || text.includes("co2")) {
    return "A carbon footprint is the total greenhouse gas emission caused by a person, activity, or product. You can reduce it by using public transport, saving electricity, eating more plant-based meals, and buying fewer new products.";
  }

  if (text.includes("sdg") || text.includes("climate action")) {
    return "SDG 13 is Climate Action. It focuses on reducing climate change impacts by cutting emissions, improving awareness, and encouraging sustainable habits.";
  }

  if (text.includes("plastic")) {
    return "To reduce plastic waste, carry a reusable bottle, avoid single-use bags, choose refill packs, reuse containers, and recycle properly whenever possible.";
  }

  if (text.includes("electricity") || text.includes("energy")) {
    return "You can save electricity by switching off unused lights, unplugging chargers, using LED bulbs, setting AC temperature wisely, and using natural light during the day.";
  }

  if (text.includes("water")) {
    return "To save water, take shorter showers, fix leaking taps, reuse water for plants, run washing machines with full loads, and avoid keeping taps open while brushing.";
  }

  if (text.includes("transport") || text.includes("car") || text.includes("bus")) {
    return "Transport emissions can be reduced by walking short distances, cycling, using buses or trains, carpooling, and avoiding unnecessary private vehicle trips.";
  }

  if (text.includes("tree") || text.includes("plant")) {
    return "Trees absorb carbon dioxide, provide shade, improve air quality, and support biodiversity. Planting trees helps, but reducing emissions is equally important.";
  }

  if (text.includes("renewable") || text.includes("solar")) {
    return "Renewable energy comes from sources that naturally refill, such as sunlight, wind, and water. Solar energy is cleaner than fossil fuels because it produces very low emissions during use.";
  }

  if (text.includes("food") || text.includes("meat")) {
    return "Food choices affect emissions. Eating more local, seasonal, and plant-based food can reduce your carbon footprint. Reducing food waste also makes a big difference.";
  }

  return "I can answer simple environment questions about carbon footprint, SDG 13, plastic waste, saving electricity, water conservation, transport, trees, food choices, and renewable energy.";
}

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [user, setUser] = useState(null);
  const [activities, setActivities] = useState([]);
  const [uploads, setUploads] = useState([]);
  const [goal, setGoal] = useState(25);
  const [loginForm, setLoginForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [activityForm, setActivityForm] = useState({
    category: "transport",
    type: "car",
    quantity: "",
    date: new Date().toISOString().split("T")[0],
    note: "",
  });
  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    fileName: "",
    fileType: "",
    fileData: "",
  });
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "bot",
      text: "Hi, I am EcoBot. Ask me simple questions about the environment, climate action, or reducing your carbon footprint.",
    },
  ]);

  useEffect(() => {
    const savedUser = localStorage.getItem("ecotrack-user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchActivities();
      fetchUploads();
      fetchGoal();
    }
  }, [user]);

  async function fetchActivities() {
    const response = await fetch(`${API_URL}/activities?email=${user.email}`);
    const data = await response.json();
    setActivities(data);
  }

  async function fetchUploads() {
    const response = await fetch(`${API_URL}/uploads?email=${user.email}`);
    const data = await response.json();
    setUploads(data);
  }

  async function fetchGoal() {
    const response = await fetch(`${API_URL}/goal?email=${user.email}`);
    const data = await response.json();
    setGoal(data.weeklyGoal || 25);
  }

  const totalCarbon = useMemo(
    () => activities.reduce((sum, item) => sum + item.carbon, 0),
    [activities]
  );

  const categoryTotals = useMemo(() => {
    return Object.keys(activityOptions).map((category) => ({
      category,
      label: categoryLabels[category],
      total: activities
        .filter((activity) => activity.category === category)
        .reduce((sum, item) => sum + item.carbon, 0),
    }));
  }, [activities]);

  const topCategory = [...categoryTotals].sort((a, b) => b.total - a.total)[0];
  const ecoScore = Math.max(0, Math.round(100 - totalCarbon * 2));
  const goalProgress = Math.min(100, Math.round((totalCarbon / goal) * 100));
  const cleanActions = activities.filter((activity) => activity.carbon === 0).length;

  async function handleLogin(event) {
    event.preventDefault();

    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginForm),
    });
    const data = await response.json();

    setUser(data);
    localStorage.setItem("ecotrack-user", JSON.stringify(data));
  }

  function logout() {
    localStorage.removeItem("ecotrack-user");
    setUser(null);
    setActivities([]);
    setUploads([]);
  }

  async function handleActivitySubmit(event) {
    event.preventDefault();

    await fetch(`${API_URL}/activities`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...activityForm, email: user.email }),
    });

    setActivityForm({
      category: "transport",
      type: "car",
      quantity: "",
      date: new Date().toISOString().split("T")[0],
      note: "",
    });
    setActivePage("history");
    fetchActivities();
  }

  async function deleteActivity(id) {
    await fetch(`${API_URL}/activities/${id}`, { method: "DELETE" });
    fetchActivities();
  }

  async function handleGoalSubmit(event) {
    event.preventDefault();
    await fetch(`${API_URL}/goal`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: user.email, weeklyGoal: Number(goal) }),
    });
  }

  async function handleUploadSubmit(event) {
    event.preventDefault();

    await fetch(`${API_URL}/uploads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...uploadForm, email: user.email }),
    });

    setUploadForm({
      title: "",
      description: "",
      fileName: "",
      fileType: "",
      fileData: "",
    });
    fetchUploads();
  }

  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) {
      setUploadForm({
        ...uploadForm,
        fileName: "",
        fileType: "",
        fileData: "",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setUploadForm({
        ...uploadForm,
        fileName: file.name,
        fileType: file.type,
        fileData: reader.result,
      });
    };
    reader.readAsDataURL(file);
  }

  function handleCategoryChange(category) {
    setActivityForm({
      ...activityForm,
      category,
      type: activityOptions[category][0],
    });
  }

  function askEcoBot(question) {
    const cleanQuestion = question.trim();

    if (!cleanQuestion) {
      return;
    }

    setChatMessages((messages) => [
      ...messages,
      { sender: "user", text: cleanQuestion },
      { sender: "bot", text: getBotReply(cleanQuestion) },
    ]);
    setChatInput("");
  }

  if (!user) {
    return (
      <main className="auth-page">
        <section className="auth-hero">
          <p className="eyebrow">ECO TRACK</p>
          <h1>EcoTrack</h1>
          <p>
            A personal carbon footprint dashboard for logging habits, tracking
            goals, and proving sustainable actions.
          </p>
        </section>

        <form className="auth-card" onSubmit={handleLogin}>
          <h2>Start tracking</h2>
          <label>
            Full name
            <input
              value={loginForm.name}
              onChange={(event) =>
                setLoginForm({ ...loginForm, name: event.target.value })
              }
              placeholder="Your name"
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={loginForm.email}
              onChange={(event) =>
                setLoginForm({ ...loginForm, email: event.target.value })
              }
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={loginForm.password}
              onChange={(event) =>
                setLoginForm({ ...loginForm, password: event.target.value })
              }
              placeholder="Create a simple password"
              required
            />
          </label>
          <button type="submit">Enter dashboard</button>
        </form>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="brand-mark">ET</p>
          <h2>EcoTrack</h2>
          <span>{user.name}</span>
        </div>
        <nav>
          {["dashboard", "add", "history", "goals", "uploads", "chatbot"].map((page) => (
            <button
              className={activePage === page ? "active" : ""}
              key={page}
              onClick={() => setActivePage(page)}
            >
              {page}
            </button>
          ))}
        </nav>
        <button className="ghost-button" onClick={logout}>
          Logout
        </button>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Personal climate dashboard</p>
            <h1>Welcome, {user.name.split(" ")[0]}</h1>
          </div>
          <div className="score-pill">
            <span>Eco Score</span>
            <strong>{ecoScore}</strong>
          </div>
        </header>

        {activePage === "dashboard" && (
          <>
            <section className="metric-grid">
              <div className="metric-card dark">
                <span>Total CO2</span>
                <strong>{totalCarbon.toFixed(2)} kg</strong>
                <p>{goalProgress}% of weekly goal used</p>
              </div>
              <div className="metric-card">
                <span>Activities</span>
                <strong>{activities.length}</strong>
                <p>{cleanActions} zero-emission actions logged</p>
              </div>
              <div className="metric-card">
                <span>Highest category</span>
                <strong>{topCategory?.label || "None"}</strong>
                <p>{(topCategory?.total || 0).toFixed(2)} kg CO2</p>
              </div>
            </section>

            <section className="two-column">
              <div className="panel">
                <h2>Category breakdown</h2>
                <div className="bar-list">
                  {categoryTotals.map((item) => (
                    <div className="bar-row" key={item.category}>
                      <div>
                        <span>{item.label}</span>
                        <b>{item.total.toFixed(2)} kg</b>
                      </div>
                      <progress value={item.total} max={Math.max(totalCarbon, 1)} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel accent-panel">
                <h2>Smart tips</h2>
                {tips.map((tip) => (
                  <p key={tip}>{tip}</p>
                ))}
              </div>
            </section>
          </>
        )}

        {activePage === "add" && (
          <form className="panel form-panel" onSubmit={handleActivitySubmit}>
            <h2>Add carbon activity</h2>
            <div className="form-grid">
              <label>
                Category
                <select
                  value={activityForm.category}
                  onChange={(event) => handleCategoryChange(event.target.value)}
                >
                  {Object.keys(activityOptions).map((category) => (
                    <option key={category} value={category}>
                      {categoryLabels[category]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Activity type
                <select
                  value={activityForm.type}
                  onChange={(event) =>
                    setActivityForm({ ...activityForm, type: event.target.value })
                  }
                >
                  {activityOptions[activityForm.category].map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Quantity ({units[activityForm.category]})
                <input
                  type="number"
                  min="1"
                  value={activityForm.quantity}
                  onChange={(event) =>
                    setActivityForm({
                      ...activityForm,
                      quantity: event.target.value,
                    })
                  }
                  placeholder="Example: 10"
                  required
                />
              </label>
              <label>
                Date
                <input
                  type="date"
                  value={activityForm.date}
                  onChange={(event) =>
                    setActivityForm({ ...activityForm, date: event.target.value })
                  }
                />
              </label>
            </div>
            <label>
              Note
              <textarea
                value={activityForm.note}
                onChange={(event) =>
                  setActivityForm({ ...activityForm, note: event.target.value })
                }
                placeholder="Example: Took the bus to college"
              />
            </label>
            <button type="submit">Save activity</button>
          </form>
        )}

        {activePage === "history" && (
          <section className="panel">
            <h2>Activity history</h2>
            <div className="activity-list">
              {activities.length === 0 ? (
                <p className="empty">No activities added yet.</p>
              ) : (
                activities.map((activity) => (
                  <article className="activity-card" key={activity.id}>
                    <div>
                      <span>{categoryLabels[activity.category]}</span>
                      <h3>{activity.type}</h3>
                      <p>
                        {activity.quantity} {units[activity.category]} on{" "}
                        {activity.date}
                      </p>
                      {activity.note && <small>{activity.note}</small>}
                    </div>
                    <div>
                      <strong>{activity.carbon} kg CO2</strong>
                      <button onClick={() => deleteActivity(activity.id)}>
                        Delete
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        )}

        {activePage === "goals" && (
          <section className="two-column">
            <form className="panel form-panel" onSubmit={handleGoalSubmit}>
              <h2>Weekly carbon goal</h2>
              <label>
                Goal in kg CO2
                <input
                  type="number"
                  min="1"
                  value={goal}
                  onChange={(event) => setGoal(event.target.value)}
                />
              </label>
              <button type="submit">Update goal</button>
            </form>
            <div className="panel">
              <h2>Progress</h2>
              <div className="goal-ring">
                <strong>{goalProgress}%</strong>
                <span>{totalCarbon.toFixed(2)} / {goal} kg CO2</span>
              </div>
            </div>
          </section>
        )}

        {activePage === "uploads" && (
          <section className="two-column">
            <form className="panel form-panel" onSubmit={handleUploadSubmit}>
              <h2>Upload proof</h2>
              <label>
                Proof title
                <input
                  value={uploadForm.title}
                  onChange={(event) =>
                    setUploadForm({ ...uploadForm, title: event.target.value })
                  }
                  placeholder="Example: Planted a sapling"
                  required
                />
              </label>
              <label>
                Description
                <textarea
                  value={uploadForm.description}
                  onChange={(event) =>
                    setUploadForm({
                      ...uploadForm,
                      description: event.target.value,
                    })
                  }
                  placeholder="Write what you did for sustainability"
                  required
                />
              </label>
              <label>
                Add file
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                />
              </label>
              <button type="submit">Save proof</button>
            </form>
            <div className="panel">
              <h2>Proof wall</h2>
              {uploads.length === 0 ? (
                <p className="empty">No proof uploaded yet.</p>
              ) : (
                uploads.map((upload) => (
                  <article className="proof-card" key={upload.id}>
                    <span>{upload.date}</span>
                    <h3>{upload.title}</h3>
                    <p>{upload.description}</p>
                    {upload.fileData?.startsWith("data:image") && (
                      <img
                        className="proof-image"
                        src={upload.fileData}
                        alt={upload.title}
                      />
                    )}
                    {upload.fileName && (
                      <small className="file-chip">{upload.fileName}</small>
                    )}
                  </article>
                ))
              )}
            </div>
          </section>
        )}

        {activePage === "chatbot" && (
          <section className="two-column">
            <div className="panel chatbot-panel">
              <h2>EcoBot assistant</h2>
              <div className="chat-window">
                {chatMessages.map((message, index) => (
                  <div className={`chat-message ${message.sender}`} key={index}>
                    {message.text}
                  </div>
                ))}
              </div>
              <form
                className="chat-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  askEcoBot(chatInput);
                }}
              >
                <input
                  value={chatInput}
                  onChange={(event) => setChatInput(event.target.value)}
                  placeholder="Ask about carbon footprint, SDG 13, plastic..."
                />
                <button type="submit">Ask</button>
              </form>
            </div>

            <div className="panel quick-panel">
              <h2>Quick questions</h2>
              {quickQuestions.map((question) => (
                <button key={question} onClick={() => askEcoBot(question)}>
                  {question}
                </button>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default App;
