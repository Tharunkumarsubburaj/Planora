import { useState } from 'react';
import { toast } from 'react-toastify';
import { getErrorMessage, getFieldErrors } from '../services/api.js';

/** Shared state, validation and error handling for the authentication forms. */
export function useForm(initialValues, validate, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setErrors(getFieldErrors(error));
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const bind = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    error: errors[name],
  });

  return { bind, handleSubmit, submitting };
}
