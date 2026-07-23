import Hero from './components/Hero';
import Cards from './components/Cards';
import Social from './components/Social';

function App() {
  const scrollToCards = () => {
    const el = document.getElementById('cards');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="w-full min-h-screen">
      <Hero onScrollToCards={scrollToCards} />
      <Cards />
      <Social />
    </main>
  );
}

export default App;
