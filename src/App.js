import './App.css';
import UserList from './components/UserList';

function App() {
  return (
    <div className="app-container">  {/* Supprimez le double className= */}
      <h1>API Check</h1>
      <UserList/>
    </div>
  );
}

export default App;