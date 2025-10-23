import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <h1>My Simple Website</h1>
      </header>

      {/* Main content */}
      <main className={styles.main}>
        <h2>Welcome!</h2>
        <p>This is a simple webpage to learn HTML and CSS.</p>
        
        <div className={styles.box}>
          <h3>Box 1</h3>
          <p>This is a colored box with some text.</p>
        </div>

        <div className={styles.box}>
          <h3>Box 2</h3>
          <p>This is another box with different content.</p>
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with CSS Modules</p>
      </footer>
    </div>
  );
}
