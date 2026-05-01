const ErrorMessage = ({ message }) => {
  return (
    <div className="mt-6 text-red-500 font-semibold">
      {message}
    </div>
  );
};

export default ErrorMessage;