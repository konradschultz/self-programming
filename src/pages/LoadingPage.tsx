const LoadingPage = () => {
  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center">
      <div className="text-center">
        <span className="loading loading-spinner loading-lg text-primary" />
        <p className="mt-4 text-base-content/60" style={{ fontFamily: "Montserrat, sans-serif" }}>
          Loading...
        </p>
      </div>
    </div>
  );
};

export default LoadingPage;
