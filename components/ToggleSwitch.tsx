import React from "react";

interface ToggleSwitchProps {
  isEnabled: boolean;
  onToggle: (isEnabled: boolean) => void;
  label: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  isEnabled,
  onToggle,
  label,
}) => {
  const handleToggle = () => {
    onToggle(!isEnabled);
  };

  return (
    <label
      htmlFor="toggle"
      className="flex items-center cursor-pointer select-none"
    >
      <div className="relative">
        <input
          id="toggle"
          type="checkbox"
          className="sr-only"
          checked={isEnabled}
          onChange={handleToggle}
        />
        <div
          className={`block w-14 h-8 rounded-full transition-colors duration-300 ease-in-out ${
            isEnabled ? "bg-blue-600" : "bg-gray-600"
          }`}
        />
        <div
          className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform duration-300 ease-in-out ${
            isEnabled ? "transform translate-x-6" : ""
          }`}
        />
      </div>
      <div className="ml-3 text-gray-300 font-medium">{label}</div>
    </label>
  );
};

export default ToggleSwitch;
