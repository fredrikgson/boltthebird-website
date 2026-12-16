import logo from "./assets/btb-logo.png";

function App() {
  return (
    <main className="grid min-h-screen min-w-[320px] place-items-center bg-amber-600 px-8 py-8 text-center font-sans text-[#f5f0e8] antialiased">
      <section className="p-12" aria-labelledby="band-name">
        <img
          src={logo}
          alt="Bolt The Bird"
          className="mx-auto h-auto w-[min(50vw,24rem)] object-contain brightness-0 invert"
        />
        <p className="mt-6 font-semibold text-white uppercase">
          Website under construction
        </p>
      </section>
    </main>
  );
}

export default App;
