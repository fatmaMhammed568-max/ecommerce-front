import { Outlet } from "react-router-dom";

export default function UserLayout() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <Outlet />
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #6366F1, #4F46E5)",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    background: "#fff",
    padding: 30,
    borderRadius: 18,
    boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
  },
};
