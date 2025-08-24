import { useTranslation } from 'react-i18next';

interface LanguageSelectorProps {
    onLanguageChange?: () => void;
}

const LANGUAGES = [
    { code: 'en', name: 'English' },
    { code: 'de', name: 'Deutsch' },
    { code: 'fr', name: 'Français' },
    { code: 'es', name: 'Español' },
] as const;

export const LanguageSelector = ({ onLanguageChange }: LanguageSelectorProps) => {
    const { t, i18n } = useTranslation();

    const handleLanguageChange = (languageCode: string) => {
        i18n.changeLanguage(languageCode);
        onLanguageChange?.();
    };

    return (
        <div className="language-selector">
            <span>{t('languageSelector')} </span>
            {LANGUAGES.map(({ code, name }) => (
                <button
                    key={code}
                    onClick={() => handleLanguageChange(code)}
                    className={i18n.language === code ? 'active' : ''}
                    aria-pressed={i18n.language === code}
                >
                    {name}
                </button>
            ))}
        </div>
    );
};
