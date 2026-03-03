type IDropdown = {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  className?: string;
};

const Dropdown = ({ value, onChange, options, className = "" }: IDropdown) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full px-4 py-2 border border-gray-300 rounded-xl 
      focus:outline-none focus:ring-2 focus:ring-blue-500 
      focus:border-blue-500 transition bg-white ${className} text-black`}
    >
      <option value="">All Categories</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Dropdown;
