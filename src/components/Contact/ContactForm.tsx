import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { useLanguage } from "../../hooks/useLanguage";
import { ContactFormInput } from "./ContactFormInput";

export type Inputs = {
  name: string;
  phone: string;
  description: string;
};

export const ContactForm = () => {
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const onSubmit = useCallback((data: Inputs) => {
    console.log(data);
  }, []);

  const form_prefix = "contact.form";
  const form_fields: any[] = Object.entries(t(`${form_prefix}.fields`));

  return (
    <div className="shadow-header rounded-[15px] bg-white max-w-[528px] p-[30px] flex flex-col justify-center w-full">
      <div className="text-[28px] font-semibold leading-[31px] mb-[30px] text-center">
        {t(`${form_prefix}.title`)}
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-[20px] justify-center"
      >
        {form_fields.map(([key, value]) => (
          <ContactFormInput
            key={key}
            label={value}
            input_name={key}
            register={register}
            error={errors[key as keyof Inputs]}
          />
        ))}

        <input
          type="submit"
          className="px-[45px] h-[38px] text-[18px] font-semibold leading-[22px] text-white bg-accent rounded-[10px] mx-auto mt-[20px]"
          value={t(`${form_prefix}.btn`)}
        />
      </form>
    </div>
  );
};
