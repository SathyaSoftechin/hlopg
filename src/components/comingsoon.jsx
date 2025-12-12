export default function ComingSoon() {
  return (
    <div style={styles.container}>
      <video
        autoPlay
        loop
        muted
        playsInline
        style={styles.video}
      >
        <source src="/comingsoon.mp4" type="video/mp4" />
      </video>

      {/* <div style={styles.overlay}>
        <h1 style={styles.title}>COMING SOON</h1>
      </div> */}
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    width: "100%",
    height: "100vh",
    overflow: "hidden",
  },
  video: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(0,0,0,0.45)",
  },
  title: {
    color: "#fff",
    fontSize: "4rem",
    fontWeight: "700",
    letterSpacing: "6px",
  },
};
