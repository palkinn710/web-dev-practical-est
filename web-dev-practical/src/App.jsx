import React, { useState } from "react";
import Fetch from "./Components/Fetch";
function App() {
  const [liked, setLiked] = useState(false);

  return (
  <div>
  <button onClick={() => setLiked(!liked)}>
  {liked ? "😊" : "🌸"}
  </button>
  <Fetch/>
  </div>
  );

 }

 export default App; 






