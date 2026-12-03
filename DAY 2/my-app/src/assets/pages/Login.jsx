import {useNavigate} from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  function handleLogin(){   
          void navigate('/attendance'); // Navigate to the attendance page after login
  }
  return (
    <div>
      <h1>student Login</h1>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
export default Login;