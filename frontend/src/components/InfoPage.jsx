function InfoPage({ title, text }) {
  return (
    <main className="page">
      <div className="container panel">
        <span className="kicker">Screen</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </main>
  );
}

export default InfoPage;
