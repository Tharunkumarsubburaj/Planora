import { UserPlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '../../components/common/Button.jsx';
import FormField from '../../components/common/FormField.jsx';
import PasswordField from '../../components/common/PasswordField.jsx';
import { useForm } from '../../hooks/useForm.js';
import { authService } from '../../services/authService.js';
import { validateRegistration } from '../../utils/validation.js';

const INITIAL = { fullName: '', email: '', password: '', confirmPassword: '' };

export default function RegisterPage() {
  const navigate = useNavigate();
  const { bind, handleSubmit, submitting } = useForm(
    INITIAL,
    validateRegistration,
    async (values) => {
      const response = await authService.register(values);
      toast.success(response.message);
      navigate('/login', { replace: true, state: { email: response.data.user.email } });
    },
  );

  return (
    <>
      <h1 className="font-display text-3xl font-semibold">Create account</h1>
      <p className="mt-2 text-sm text-muted">Start organising your tasks in under a minute.</p>
      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
        <FormField
          {...bind('fullName')}
          label="Full name"
          autoComplete="name"
          placeholder="Jane Doe"
          maxLength={150}
        />
        <FormField
          {...bind('email')}
          type="email"
          label="Email address"
          autoComplete="email"
          placeholder="you@example.com"
          maxLength={255}
        />
        <PasswordField
          {...bind('password')}
          label="Password"
          autoComplete="new-password"
          placeholder="8+ characters, with a letter and a number"
        />
        <PasswordField
          {...bind('confirmPassword')}
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Repeat your password"
        />
        <Button type="submit" icon={UserPlus} loading={submitting} className="w-full">
          Create account
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
