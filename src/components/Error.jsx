function Error({ message }) {
  if (!message) return null;

  return (
    <div className="mt-4 p-3 bg-red-600/80 text-white rounded-md text-center w-full shadow-lg">
      <p className="text-sm font-medium">⚠️ {message}</p>
      <p className="text-xs mt-1 text-white/80">
        Unable to fetch data at the moment. Please try again later.</p>
    </div>
  );
}

export default Error;
