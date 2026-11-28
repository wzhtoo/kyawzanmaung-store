import { useState, type FormEvent } from 'react';
import type { z } from 'zod';
import { ApiError } from '../api';

export function useSubmission<T>(
  schema: z.ZodType<T>,
  submit: (input: T) => Promise<{ message: string }>,
) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [fields, setFields] = useState<Record<string, string[]>>({});

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values: Record<string, unknown> = {};
    data.forEach((value, key) => {
      values[key] = value;
    });
    if (data.has('consent')) values.consent = data.get('consent') === 'on';
    const parsed = schema.safeParse(values);
    setMessage('');
    setError('');
    setFields({});
    if (!parsed.success) {
      const nextFields: Record<string, string[]> = {};
      parsed.error.issues.forEach((issue) => {
        nextFields[String(issue.path[0])] = [issue.message];
      });
      setFields(nextFields);
      setError('Please check the form fields.');
      return;
    }
    setPending(true);
    try {
      const result = await submit(parsed.data);
      setMessage(result.message);
      form.reset();
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : 'Your submission could not be completed.',
      );
      if (reason instanceof ApiError) setFields(reason.fields);
    } finally {
      setPending(false);
    }
  };
  return { pending, message, error, fields, onSubmit };
}
