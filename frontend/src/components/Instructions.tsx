// Import the React library so we can use JSX and React types
import React from "react";

// Define the Instructions component as a React Functional Component (React.FC)
const Instructions: React.FC = () => {
  return (
    // A styled container box for the instructions
    <div style={{ padding: "1rem", border: "1px solid #ccc", marginBottom: "1rem" }}>
      <h2>How to use this app</h2>
      <ul>
        <li>Add a new note using the input form below.</li>
        <li>View all your notes in the list.</li>
        <li>Delete notes you no longer need.</li>
      </ul>
    </div>
  );
};

// Export the component so it can be imported and used in App.tsx
export default Instructions;