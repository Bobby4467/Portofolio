const FloatingActions = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
      <a
        href="mailto:tulabobyvenkatesh@gmail.com"
        className="px-3 py-1.5 rounded-md bg-primary/20 text-blue-200 hover:bg-primary/30 transition-colors text-sm shadow-md"
      >
        Email
      </a>
      <button
        onClick={scrollToTop}
        className="px-3 py-1.5 rounded-md bg-slate-800 text-blue-200 hover:bg-slate-700 transition-colors text-sm shadow-md"
      >
        Back to top
      </button>
    </div>
  );
};

export default FloatingActions;


