import type { Inputs } from "./ContactForm";

interface Props {
  label: string;
  input_name: keyof Inputs;
  register: (input_name: any, rules?: any) => any;
  error?: any;
}

export const ContactFormInput = ({
  label,
  input_name,
  register,
  error,
}: Props) => {
  const input_render = () => {
    const class_names =
      "text-[16px] h-[40px] md:h-[45px] border border-[#9e9e9e] rounded-[10px] px-[10px] py-[5px] focus:border-[#3BBAA8] transition-colors";

    if (input_name === "description") {
      return (
        <textarea
          {...register(input_name)}
          maxLength={300}
          className={`${class_names} min-h-[100px] max-h-[200px] md:min-h-[160px] md:max-h-[300px]`}
          required
        />
      );
    }

    return (
      <input {...register(input_name)} className={`${class_names}`} required />
    );
  };

  return (
    <div className="flex flex-col gap-[5px]">
      <label className="font-semibold text-[16px] leading-[19px] md:text-[18px] md:leading-[24px] ml-[5px]">
        {label}
      </label>
      {input_render()}
      {error && (
        <span className="text-red-500 text-sm ml-[5px]">{error.message}</span>
      )}
    </div>
  );
};
