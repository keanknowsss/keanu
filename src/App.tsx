import "./styles/App.css";
import Introduction from "./components/Introduction";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Connect from "./components/Connect";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Introduction />
        <Skills />
        <Projects />
        <Connect />
      </main>
      <Footer />

      <Toaster
        position="top-right"
        containerStyle={{
          zIndex: 99999, // Higher than modal's z-50
        }}
        toastOptions={{
          duration: 4000,
          style: {
            zIndex: 99999,
          },
        }}
      />
    </>
  );
}

export default App;
