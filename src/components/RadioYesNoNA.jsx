export default function RadioYesNoNA({ label, value, onChange }) {
  return (
    <div className="mb-4">
      <p className="mb-2">{label}</p>
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => onChange("yes")}
          className={`px-4 py-2 rounded-xl border ${
            value === "yes" ? "bg-green-500 text-white" : "border-green-500 text-green-500"
          }`}
        >
          Yes
        </button>
        <button
          type="button"
          onClick={() => onChange("no")}
          className={`px-4 py-2 rounded-xl border ${
            value === "no" ? "bg-red-500 text-white" : "border-red-500 text-red-500"
          }`}
        >
          No
        </button>
        <button
          type="button"
          onClick={() => onChange("na")}
          className={`px-4 py-2 rounded-xl border ${
            value === "na" ? "bg-gray-500 text-white" : "border-gray-500 text-gray-500"
          }`}
        >
          N/A
        </button>
      </div>
    </div>
  );
}
