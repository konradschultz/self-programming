interface Props {
  message: string;
  onDismiss?: () => void;
}

const ErrorAlert = ({ message, onDismiss }: Props) => (
  <div role="alert" className="alert alert-error">
    <span>{message}</span>
    {onDismiss && (
      <button className="btn btn-sm btn-ghost" onClick={onDismiss}>✕</button>
    )}
  </div>
);

export default ErrorAlert;
