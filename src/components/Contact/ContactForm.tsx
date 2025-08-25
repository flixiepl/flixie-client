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

  const onSubmit = useCallback(async (data: Inputs) => {
    const server_url = import.meta.env.VITE_SERVER_URL;
    const res = await fetch(`${server_url}/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    console.log(res);
  }, []);

  const form_prefix = "contact.form";
  const form_fields: any[] = Object.entries(t(`${form_prefix}.fields`));

  return (
    <div className="shadow-header rounded-[15px] bg-white max-w-[420px] sm:max-w-[500px] px-[15px] pt-[25px] pb-[20px] sm:p-[20px] flex flex-col justify-center w-full relative z-20">
      <div className="font-semibold text-[20px] leading-[24px] mb-[25px] sm:text-[24px] sm:leading-[31px] sm:mb-[30px] text-center">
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
          className="px-[30px] sm:px-[45px] py-[8px] text-[16px] leading-[19px] sm:text-[18px] sm:leading-[22px] font-semibold text-white bg-accent rounded-[10px] mx-auto mt-[20px]"
          value={t(`${form_prefix}.btn`)}
        />
      </form>
    </div>
  );
};
