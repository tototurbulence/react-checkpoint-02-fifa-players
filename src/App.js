import "bootstrap/dist/css/bootstrap.min.css";
import PlayersList from "./PlayersList";

function App() {
  return (
    <div
      className="App"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1d4ed8)",
        padding: "50px 20px"
      }}
    >
      <header
        style={{
          textAlign: "center",
          color: "white",
          marginBottom: "45px"
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "900",
            marginBottom: "15px"
          }}
        >
          FIFA Players Cards
        </h1>

        <p
          style={{
            fontSize: "1.2rem",
            color: "#dbeafe"
          }}
        >
          Cartes de joueurs créées avec React JS et React-Bootstrap
        </p>
      </header>

      <PlayersList />
    </div>
  );
}

export default App;
