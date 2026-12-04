import { LogIn } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '../../components/common/Button.jsx';
import FormField from '../../components/common/FormField.jsx';
import PasswordField from '../../components/common/PasswordField.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { useForm } from '../../hooks/useForm.js';
import { validateLogin } from '../../utils/validation.js';

export default function LoginPage() {
  const { login } = useAuth();
  const location = useLocation();
  const [initial] = useState(() => ({ email: location.state?.email ?? '', password: '' }));

  const { bind, handleSubmit, submitting } = useForm(initial, validateLogin, async (values) => {
    const response = await login({ ...values, email: values.email.trim() });
    toast.success(response.message);
  });

  return (
    <>
      <h1 className="font-display text-3xl font-semibold">Sign in</h1>
      <p className="mt-2 text-sm text-muted">Welcome back. Enter your details to continue.</p>
      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
        <FormField
          {...bind('email')}
          type="email"
          label="Email address"
          autoComplete="email"
          placeholder="you@example.com"
        />
        <PasswordField
          {...bind('password')}
          label="Password"
          autoComplete="current-password"
          placeholder="Your password"
        />
        <Button type="submit" icon={LogIn} loading={submitting} className="w-full">
          Sign in
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        New here?{' '}
        <Link
          to="/register"
          state={location.state}
          className="font-semibold text-accent hover:underline"
        >
          Create an account
        </Link>
      </p>
    </>
  );
}
