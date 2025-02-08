import React from "react";

const Teacherdashboard = () => {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.logo}>Beyond Virtual</div>
        <div style={styles.liveHelp}>Live help</div>
      </header>

      <div style={styles.sidebar}>
        <div style={styles.navItem}>🏠</div>
        <div style={styles.navItem}>📊</div>
      </div>

      <main style={styles.mainContent}>
        <section style={styles.virtualHumans}>
          <div style={styles.sectionHeader}>
            <h2>Virtual Humans</h2>
            <button style={styles.createButton}>Create New +</button>
          </div>
          <input type="text" placeholder="Search" style={styles.searchBox} />

          <div style={styles.profileCard}>
            <img
              src="https://via.placeholder.com/50"
              alt="Wayne"
              style={styles.avatar}
            />
            <div style={styles.profileDetails}>
              <h3>Wayne</h3>
              <p>🧠 Name: Seenivasan</p>
              <p>❄️ Age: 47</p>
              <p>
                📋 : <span style={styles.enterpriseBadge}>Enterprise</span>
              </p>
            </div>
          </div>

          <div style={styles.profileCard}>
            <img
              src="https://via.placeholder.com/50"
              alt="Lisa"
              style={styles.avatar}
            />
            <div style={styles.profileDetails}>
              <h3>Lisa</h3>
              <p>🧠 Brain: Brain</p>
              <p>❄️ Channels: N/A</p>
              <p>
                📋 Plan: <span style={styles.enterpriseBadge}>Enterprise</span>
              </p>
            </div>
          </div>
        </section>

        <section style={styles.stats}>
          <div style={styles.statBox}>
            <h3>My exercises</h3>
            <p>154</p>
          </div>
          <div style={styles.statBox}>
            <h3>My classes</h3>
            <p>2</p>
          </div>
          <div style={styles.statBox}>
            <h3>Total sessions</h3>
            <p>922</p>
          </div>
          <div style={styles.statBox}>
            <h3>Total minutes</h3>
            <p>3432</p>
          </div>
        </section>

        <section style={styles.usage}>
          <h3>Monthly usage</h3>
          <div style={styles.usageItem}>
            <span>Harriet</span>
            <span style={styles.enterpriseBadge}>Enterprise</span>
          </div>
          <div style={styles.usageItem}>
            <span>Neil</span>
            <span style={styles.enterpriseBadge}>Enterprise</span>
          </div>
          <div style={styles.usageItem}>
            <span>Hacker</span>
            <span style={styles.enterpriseBadge}>Enterprise</span>
          </div>
        </section>
      </main>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    backgroundColor: "#1c1c1c",
    color: "#fff",
  },
  logo: { fontSize: "20px", fontWeight: "bold" },
  liveHelp: { fontSize: "14px", cursor: "pointer" },
  sidebar: {
    position: "absolute",
    left: 0,
    top: "50px",
    width: "50px",
    background: "#2b2b2b",
    height: "100%",
    paddingTop: "20px",
  },
  navItem: {
    padding: "15px",
    fontSize: "20px",
    textAlign: "center",
    color: "#fff",
    cursor: "pointer",
  },
  mainContent: {
    marginLeft: "60px",
    padding: "20px",
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "20px",
  },
  virtualHumans: {
    background: "#f8f9fa",
    padding: "20px",
    borderRadius: "10px",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  createButton: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  searchBox: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  profileCard: {
    display: "flex",
    alignItems: "center",
    background: "#fff",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  avatar: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    marginRight: "10px",
  },
  profileDetails: { flexGrow: 1 },
  enterpriseBadge: {
    backgroundColor: "#6c63ff",
    color: "white",
    padding: "2px 8px",
    borderRadius: "5px",
    fontSize: "12px",
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "10px",
  },
  statBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "18px",
  },
  usage: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
  },
  usageItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "5px 0",
    fontSize: "16px",
  },
};

export default Teacherdashboard;
