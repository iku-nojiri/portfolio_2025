interface InputProps {
  label: string;
  id: string;
  name: string;
  type?: 'text' | 'email' | 'tel' | 'textarea';
  placeholder?: string;
  rows?: number;
  ref?: any;
  onChange?: any;
  onBlur?: any;
}

export const Input = ({ label, id, name, type = 'text', placeholder, rows = 4, ref, onChange, onBlur }: InputProps) => {
  return (
    <div className="sm:col-span-full">
      <label htmlFor={id} className="font-jp tracking-[0.05em] text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)]">
        {label}
      </label>
      <div className="mt-2">
        {type === 'textarea' ? (
          <textarea id={id} name={name} rows={rows} placeholder={placeholder} ref={ref} onChange={onChange} onBlur={onBlur} className="block w-full bg-transparent rounded-md px-3 py-1.5 text-base text-gray-900 outline outline-1 outline-gray-300 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500 sm:text-sm resize-none dark:text-[var(--color-dark-primary)] dark:outline-white/12 dark:bg-white/5" />
        ) : (
          <input id={id} name={name} type={type} placeholder={placeholder} ref={ref} onChange={onChange} onBlur={onBlur} className="block w-full bg-transparent rounded-md px-3 py-1.5 text-base text-gray-900 outline outline-1 outline-gray-300 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500 sm:text-sm dark:text-[var(--color-dark-primary)] dark:outline-white/12 dark:bg-white/5" />
        )}
      </div>
    </div>
  );
};
