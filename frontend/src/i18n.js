import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import frJSON from "./locale/fr.json"
import enJSON from "./locale/en.json"

i18n.use(initReactI18next).init({
    resources: {
        fr: { ...frJSON },
        en: { ...enJSON },
    }, // Where we're gonna put translations' files
    lng: "fr",     // Set the initial language of the App
});