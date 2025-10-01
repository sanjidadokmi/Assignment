import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Touch from "./components/Touch";

function App() {
  return (
    <>
      <div className="flex gap-8 flex-col lg:gap-[120px] md:gap-10">
        <Faq />
        <Touch />
        <Footer />
      </div>
    </>
  );
}

export default App;
