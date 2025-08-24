import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../../hooks/useLanguage";
import {
  type LanguageCodes,
  type LanguageNames,
  languages,
} from "../../../locales";
import { NavSelectArrow } from "./NavSelectArrow";

export const NavSelect = () => {
  const { language, setLanguage } = useLanguage();
  const display_language = language.toUpperCase();
  const [selectLang, setSelectLang] = useState<LanguageNames>(display_language);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: LanguageCodes, name: LanguageNames) => {
    setSelectLang(name);
    setLanguage(code);
    setIsOpen(false);
  };
  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-[17px] font-semibold text-black cursor-pointer bg-transparent outline-0 p-1 flex items-center gap-1"
      >
        {selectLang}
        <NavSelectArrow isOpen={isOpen} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-[-40%] mt-1 bg-white rounded-md shadow-lg border z-[60] min-w-[80px]">
          {languages.map(({ code, name }) => (
            <button
              key={code}
              onClick={() => handleSelect(code, name)}
              className="block w-full text-center px-3 py-2 text-[16  px] hover:bg-gray-100 first:rounded-t-md last:rounded-b-md"
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
