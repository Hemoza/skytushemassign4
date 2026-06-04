function Loading() {
  return (
    <div className="loading" role="status">
      <span className="spinner" aria-hidden="true"></span>
      <p>Fetching latest weather...</p>
    </div>
  );
}

export default Loading;
