import { useState } from "react";
import PortfolioCard from "./components/Portfolio/PortfolioCard";
import MovieExplorer from "./components/MovieExplorer/MovieExplorer";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("portfolio");

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>React Essentials Mini Projects</h1>
        <nav className="tab-nav">
          <button
            className={`tab-btn ${activeTab === "portfolio" ? "active" : ""}`}
            onClick={() => setActiveTab("portfolio")}
          >
            Part A: Portfolio Card
          </button>
          <button
            className={`tab-btn ${activeTab === "movies" ? "active" : ""}`}
            onClick={() => setActiveTab("movies")}
          >
            Part B: Movie Explorer
          </button>
        </nav>
      </header>

      <main className="content-container">
        {activeTab === "portfolio" ? <PortfolioCard /> : <MovieExplorer />}
      </main>
    </div>
  );
}