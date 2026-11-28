import { Button, Checkbox, FormControlLabel, FormHelperText } from '@mui/material';
import { contactSchema, newsletterSchema } from '@kzm/shared';
import { api } from '../api';
import { useSubmission } from '../hooks/useSubmission';
import { FormFeedback, FormField, Honeypot } from './common';

export function Newsletter() {
  const state = useSubmission(newsletterSchema, api.subscribe);
  return (
    <form className="newsletter-form" onSubmit={state.onSubmit} noValidate>
      <div className="newsletter-input">
        <FormField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          required
          fieldErrors={state.fields}
          inputProps={{ maxLength: 254 }}
        />
        <Button type="submit" color="secondary" variant="contained" disabled={state.pending}>
          {state.pending ? 'Subscribing…' : 'Subscribe'}
        </Button>
      </div>
      <FormControlLabel
        control={
          <Checkbox
            name="consent"
            required
            inputProps={{
              'aria-describedby': state.fields.consent ? 'newsletter-consent-error' : undefined,
            }}
          />
        }
        label="I agree to receive occasional workshop news by email."
      />
      {state.fields.consent && (
        <FormHelperText error id="newsletter-consent-error">
          Please agree to receive workshop emails before subscribing.
        </FormHelperText>
      )}
      <Honeypot />
      <FormFeedback {...state} />
    </form>
  );
}

export function ContactForm({ artworkId }: { artworkId?: string }) {
  const state = useSubmission(contactSchema, api.contact);
  return (
    <form className="stack-form" onSubmit={state.onSubmit} noValidate>
      <p>
        For artwork enquiries, exhibitions, or a conversation about art, leave a message for the
        workshop.
      </p>
      <FormField
        label="Your name"
        name="name"
        autoComplete="name"
        required
        fieldErrors={state.fields}
        inputProps={{ maxLength: 100 }}
      />
      <FormField
        label="Email address"
        name="email"
        type="email"
        autoComplete="email"
        required
        fieldErrors={state.fields}
        inputProps={{ maxLength: 254 }}
      />
      <FormField
        label="Your message"
        name="message"
        multiline
        minRows={4}
        required
        fieldErrors={state.fields}
      />
      <Honeypot />
      {artworkId && <input type="hidden" name="artworkId" value={artworkId} />}
      <Button variant="contained" type="submit" disabled={state.pending}>
        {state.pending ? 'Sending…' : 'Send message'}
      </Button>
      <FormFeedback {...state} />
    </form>
  );
}
