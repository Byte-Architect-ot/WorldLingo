import React from "react";
import { Palette, Check } from "lucide-react";
import { useThemeStore } from "../store/useThemeStore.js";
import { THEMES } from "../constants/index.js";

const ThemeSelector = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="dropdown dropdown-end">
      <button tabIndex={0} className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-slate-100 transition-colors">
        <Palette className="w-5 h-5 text-slate-600" />
      </button>

      <div
        tabIndex={0}
        className="dropdown-content mt-3 p-3 bg-white border border-slate-200 rounded-2xl shadow-xl w-56 max-h-80 overflow-y-auto"
      >
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 mb-3">
          Theme
        </p>
        <div className="space-y-1">
          {THEMES.map((themeOption) => (
            <button
              key={themeOption.name}
              onClick={() => setTheme(themeOption.name)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                theme === themeOption.name
                  ? "bg-blue-50 text-blue-600"
                  : "hover:bg-slate-50 text-slate-600"
              }`}
            >
              <div className="flex gap-1">
                {themeOption.colors.map((color, i) => (
                  <span
                    key={i}
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <span className="flex-1 text-left font-medium">{themeOption.label}</span>
              {theme === themeOption.name && (
                <Check className="w-4 h-4 text-blue-500" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;