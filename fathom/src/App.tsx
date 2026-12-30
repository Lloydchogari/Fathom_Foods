import { ReactLenis, useLenis } from "lenis/react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Story from "./pages/Story";

export default function App() {
  const location = useLocation();
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ smoothWheel: !reduced }}>
        <Navbar />
        <Pages key="pages" path={location.pathname} />
      </ReactLenis>
    </MotionConfig>
  );
}

function Pages({ path }: { path: string }) {
  const location = useLocation();
  const lenis = useLenis();
  const toTop = () => {
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
  };
  return (
    <AnimatePresence mode="wait" onExitComplete={toTop}>
      <motion.main key={path} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
        <Routes location={location}>
          <Route path="/menu" element={<Menu />} />
          <Route path="/story" element={<Story />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}
