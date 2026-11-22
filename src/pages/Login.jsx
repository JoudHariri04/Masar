import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

const text = {
  en: {
    title: 'Log in',
    email: 'Email',
    password: 'Password',
    button: 'Log in',
    wait: 'Please wait...',
    empty: 'Please enter your email and password.',
    failed: 'Wrong email or password.',
    noAccount: "Don't have an account?",
    signup: 'Sign up'
  },
  ar: {
    title: 'تسجيل الدخول',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    button: 'دخول',
    wait: 'لحظة...',
    empty: 'أدخل البريد الإلكتروني وكلمة المرور.',
    failed: 'البريد أو كلمة المرور غير صحيحة.',
    noAccount: 'ليس لديك حساب؟',
    signup: 'أنشئ حساباً'
  }
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const t = text[lang];

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      setError(t.empty);
      return;
    }
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/profile');
    } catch (err) {
      console.log(err);
      setError(t.failed);
    }
    setLoading(false);
  }

  return (
    <div className="page form-page">
      <h1>{t.title}</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          {t.email}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          {t.password}
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit" className="btn btn-main" disabled={loading}>
          {loading ? t.wait : t.button}
        </button>
      </form>
      <p>
        {t.noAccount} <Link to="/signup">{t.signup}</Link>
      </p>
    </div>
  );
}
