import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import FormField from './FormField.jsx';

export default function PasswordField(props) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <FormField
      {...props}
      type={visible ? 'text' : 'password'}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-muted transition-colors hover:text-text"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          <Icon className="size-4" aria-hidden="true" />
        </button>
      }
    />
  );
}
