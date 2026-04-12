type FormFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  type?: "text" | "email";
  as?: "input" | "textarea";
};

export default function FormField({
  id,
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  as = "input",
}: FormFieldProps) {
  // Share one visual baseline so input and textarea stay consistent.
  const baseClassName =
    "mt-2 w-full rounded-[1.35rem] border border-white/80 bg-[rgba(255,248,240,0.92)] px-4 py-3.5 text-sm text-[var(--ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none transition duration-200 placeholder:text-[rgba(95,111,116,0.7)] focus:border-[rgba(239,122,83,0.55)] focus:bg-white focus:ring-4 focus:ring-[rgba(239,122,83,0.14)]";

  return (
    <div>
      <label
        htmlFor={id}
        className="text-sm font-semibold tracking-[0.08em] text-[var(--ink)]"
      >
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={5}
          className={`${baseClassName} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={baseClassName}
        />
      )}
    </div>
  );
}
