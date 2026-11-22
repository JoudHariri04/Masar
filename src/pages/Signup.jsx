import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

const text = {
  en: {
    title: 'Create an account',
    name: 'Name',
    email: 'Email',
    password: 'Password (at least 6 characters)',
    confirm: 'Confirm password',
    button: 'Sign up',
    wait: 'Please wait...',
    noName: 'Please enter your name.',
    badEmail: 'Please enter a valid email.',
    short: 'Password must be at least 6 characters.',
    noMatch: 'Passwords do not match.',
    used: 'This email already has an account.',
    failed: 'Could not create the account. Try again.',
    haveAccount: 'Already have an account?',
    login: 'Log in'
  },
  ar: {
    title: 'إنشاء حساب',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور (6 أحرف على الأقل)',
    confirm: 'تأكيد كلمة المرور',
    button: 'إنشاء الحساب',
    wait: 'لحظة...',
    noName: 'أدخل اسمك.',
    badEmail: 'أدخل بريداً إلكترونياً صحيحاً.',
    short: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.',
    noMatch: 'كلمتا المرور غير متطابقتين.',
    used: 'يوجد حساب بهذا البريد.',
    failed: 'تعذّر إنشاء الحساب. حاول مرة أخرى.',
    haveAccount: 'لديك حساب؟',
    login: 'سجّل الدخول'
  }
};

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const t = text[lang];

  async function handleSubmit(e) {
    e.preventDefault();

    // form validation before sending to firebase
    if (name.trim() === '') return setError(t.noName);
    if (!email.includes('@') || !email.includes('.')) return setError(t.badEmail);
    if (password.length < 6) return setError(t.short);
    if (password !== confirm) return setError(t.noMatch);

    try {
      setError('');
      setLoading(true);
      await signup(name, email, password);
      navigate('/profile');
    } catch (err) {
      console.log(err);
      if (err.code === 'auth/email-already-in-use') {
        setError(t.used);
      } else {
        setError(t.failed);
      }
    }
    setLoading(false);
  }

  return (
    <div className="page form-page">
      <h1>{t.title}</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          {t.name}
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          {t.email}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          {t.password}
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <label>
          {t.confirm}
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </label>
        <button type="submit" className="btn btn-main" disabled={loading}>
          {loading ? t.wait : t.button}
        </button>
      </form>
      <p>
        {t.haveAccount} <Link to="/login">{t.login}</Link>
      </p>
    </div>
  );
}
