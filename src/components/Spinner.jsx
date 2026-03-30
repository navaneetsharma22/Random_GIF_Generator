const Spinner = ({ label = "Loading...", theme = "light" }) => {
  const isDark = theme === "dark";

  return (
    <div className="flex flex-col items-center gap-4 py-10">
      <div className={`custom-loader ${isDark ? "custom-loader-dark" : ""}`}></div>
      <p
        className={`text-sm font-medium uppercase tracking-[0.28em] ${
          isDark ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {label}
      </p>
    </div>
  );
};

export default Spinner;
