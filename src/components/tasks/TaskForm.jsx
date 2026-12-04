import { useState } from 'react';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../../utils/constants.js';
import { validateTask } from '../../utils/validation.js';
import Button from '../common/Button.jsx';
import FormField from '../common/FormField.jsx';

const toValues = (task) => ({
  title: task?.title ?? '',
  description: task?.description ?? '',
  priority: task?.priority ?? 'medium',
  dueDate: task?.dueDate ?? '',
  status: task?.status ?? 'pending',
});

const renderOptions = (options) =>
  options.map((option) => (
    <option key={option.value} value={option.value}>
      {option.label}
    </option>
  ));

export default function TaskForm({
  initialTask,
  serverErrors,
  saving,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(() => toValues(initialTask));
  const [errors, setErrors] = useState({});

  const handleChange = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validateTask(values);
    setErrors(found);
    if (Object.keys(found).length === 0) onSubmit(values);
  };

  const errorFor = (name) => errors[name] ?? serverErrors[name];
  const bind = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    error: errorFor(name),
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <FormField
        {...bind('title')}
        label="Task title *"
        placeholder="What needs to be done?"
        maxLength={255}
        required
        data-autofocus
        className="sm:col-span-2"
      />
      <FormField
        {...bind('description')}
        as="textarea"
        label="Description"
        rows={4}
        maxLength={5000}
        placeholder="Add helpful details (optional)"
        className="sm:col-span-2"
      />
      <FormField {...bind('priority')} as="select" label="Priority">
        {renderOptions(PRIORITY_OPTIONS)}
      </FormField>
      <FormField {...bind('dueDate')} type="date" label="Due date" max="9999-12-31" />
      <FormField {...bind('status')} as="select" label="Status" className="sm:col-span-2">
        {renderOptions(STATUS_OPTIONS)}
      </FormField>
      <div className="mt-2 flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" loading={saving}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
