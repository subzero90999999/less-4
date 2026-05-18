import { use, useState } from 'react';
import {useAuthStore} from './store';

function App() {
  const authUser = useAuthStore(s => s.authUser);
  const token = useAuthStore(s => s.token);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  return (
    <div className="App">
      {token ? (
        <div>
          <h2>Вы вошли успешно!</h2>
          <p>Токен: {token}</p>
        </div>
      ) : (
        <>
          <h2>Форма входа</h2>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' type='email' /> 
          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder='Password' type='password' />
          <button onClick={()=>{
            if(email && password)
              authUser(email, password)
          }}>Login</button>
        </>
      )}
    </div>
  );
}

export default App;
