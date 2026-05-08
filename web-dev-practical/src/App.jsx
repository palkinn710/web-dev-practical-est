// question 3 like button

import React, { useState } from "react";

function App() {
  const [liked, setLiked] = useState(false);

  return (
  <div>
  <button onClick={() => setLiked(!liked)}>
  {liked ? "😊" : "🌸"}
  </button>
  </div>
  );
 }

 export default App; 


//  question 4 fetch api

import React, { useEffect, useState } from "react";

 function App() {
   const [users, setUsers] = useState([]);

  useEffect(() => {
     fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
   }, []);

   return (
     <div>
      <h2>User List</h2>
      {users.map(user => (
      <div key={user.id}>
      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>
      <hr />
      </div>
      ))}
     </div>
   );
 }

export default App;



