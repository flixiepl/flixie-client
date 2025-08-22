import { useState } from "react";
import { useLanguage } from "../../../hooks/useLanguage";
import { type LanguageNames, languages } from "../../../locales";

export const NavSelect = () => {
  const { setLanguage } = useLanguage();
  const [selectLang, setSelectLang] = useState<LanguageNames>("RU");

  return (
    <select
      value={selectLang}
      onChange={(e) => {
        setSelectLang(e.target.value as LanguageNames);
        setLanguage(e.target.value);
      }}
      className="text-[17px] font-semibold text-black cursor-pointer bg-transparent outline-0 p-1"
    >
      {languages.map(({ code, name }) => (
        <option key={code} value={code} className="bg-[rgba(255,255,255,0.45)]">
          {name}
        </option>
      ))}
    </select>
  );
};
