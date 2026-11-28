import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  type TextFieldProps,
} from '@mui/material';
import type { ReactNode } from 'react';

export function LoadingState({ label = 'Loading the collection…' }: { label?: string }) {
  return (
    <div className="loading-state" role="status">
      <CircularProgress size={26} />
      <span>{label}</span>
    </div>
  );
}

export function FormField({
  fieldErrors,
  name,
  ...props
}: TextFieldProps & { name: string; fieldErrors?: Record<string, string[]> }) {
  const error = fieldErrors?.[name]?.[0];
  return (
    <TextField
      {...props}
      name={name}
      error={Boolean(error)}
      helperText={error || props.helperText}
      inputProps={{ maxLength: 4000, ...props.inputProps }}
    />
  );
}

export function FormFeedback({ error, message }: { error: string; message: string }) {
  return (
    <div className="form-feedback" aria-live="polite">
      {error && <Alert severity="error">{error}</Alert>}
      {message && <Alert severity="success">{message}</Alert>}
    </div>
  );
}

export function Honeypot() {
  return (
    <div className="honeypot" aria-hidden="true">
      <label>
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <div className="ornament" aria-hidden="true">
        <span>◇</span>
      </div>
    </div>
  );
}

export function Modal({
  title,
  open,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-title" className="workshop-dialog">
      <DialogTitle id="modal-title">
        {title}
        <IconButton aria-label="Close dialog" onClick={onClose} className="dialog-close">
          ×
        </IconButton>
      </DialogTitle>
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="error-state">
      <Alert severity="error">{message}</Alert>
      <Button onClick={onRetry}>Try again</Button>
    </div>
  );
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
}: {
  columns: { label: string; render: (row: T) => ReactNode }[];
  rows: T[];
  rowKey: (row: T) => string;
}) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Artwork management table">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label} scope="col">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={column.label}>{column.render(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p>No artworks yet. Add your first work to begin.</p>}
    </div>
  );
}
