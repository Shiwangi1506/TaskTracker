const Spinner = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 animate-fadeIn">
      <div className="relative">
        <div className="w-10 h-10 rounded-full border-2 border-surface-200"></div>
        <div className="w-10 h-10 rounded-full border-2 border-transparent border-t-primary-800 animate-spin absolute inset-0"></div>
      </div>
      <p className="text-primary-700 text-sm font-medium tracking-tight">{text}</p>
    </div>
  );
};

export default Spinner;
