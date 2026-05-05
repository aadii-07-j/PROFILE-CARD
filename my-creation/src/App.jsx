import { useState, useEffect } from "react";

// Child Component (Props)
function ProfileCard({ name, role }) {
  return (
    <div style={{
      padding: "20px",
      borderRadius: "15px",
      background: "white",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      color: "Orange"
    }}>
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

function App() {
  // useState
  const [likes, setLikes] = useState(0);
  const [color, setColor] = useState("#282c34");

  // useEffect
  useEffect(() => {
    console.log("App Loaded 🚀");
  }, []);

  // Change background color
  const changeColor = () => {
    const colors = ["#282c34", "#1abc9c", "#3498db", "#9b59b6", "#e74c3c"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    setColor(random);
  };

  return (
    <div style={{
      backgroundColor: color,
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "white"
    }}>
      
      <h1>🔥 My React App</h1>

      {/* Props */}
      <ProfileCard name="Aadii" role="Future AI Engineer 🚀" />

      <h2>❤️ Likes: {likes}</h2>

      <button 
        onClick={() => setLikes(likes + 1)}
        style={{
          padding: "10px 20px",
          margin: "10px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer"
        }}>
        Like 👍
      </button>

      <button 
        onClick={changeColor}
        style={{
          padding: "10px 20px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer"
        }}>
        Change Background 🎨
      </button>

    </div>
  );
}

export default App;