import { ToastContainer } from 'react-toastify';
import RegistrationForm from './components/RegistrationForm';

function App() {
  return (
    <div className="app-container">
      <ToastContainer theme="colored" position="top-right"/>
      <RegistrationForm />
    </div>
  );
}

export default App;
