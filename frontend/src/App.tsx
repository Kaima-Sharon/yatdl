import React from 'react';
import AddNote from './components/AddNote';
import NoteList from './components/NoteList';
import Instructions from './components/Instructions';

const App: React.FC = () => {
  return (
    <div className="App">
      <h1>TODO Notes Application</h1>
      <Instructions />     {/* used to show instructions on startup */}
      <AddNote />
      <NoteList />
    </div>
  );
};


// const App: React.FC = () => {
//   return (
//     <div className="App">
//       <h1>TODO Notes Application</h1>
//     </div>
//   );
// };

export default App;