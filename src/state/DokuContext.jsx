import { createContext, useContext, useState } from 'react'

/*
  Gemeinsamer Speicher für die ganze Dokumentation.
  Alle Schritte lesen und schreiben hier – dadurch bleiben Eingaben erhalten,
  wenn man zwischen den Schritten wechselt.
*/
const DokuContext = createContext(null)

// Umschließt die App (in main.jsx) und hält alle Daten
export function DokuProvider({ children }) {
    const [daten, setDaten] = useState({})
    return <DokuContext.Provider value={{ daten, setDaten }}>{children}</DokuContext.Provider>
}

/*
  Ein Feld aus dem gemeinsamen Speicher – funktioniert wie useState:
    const [vorname, setVorname] = useFeld('stammdaten.vorname')
  start = Startwert, solange noch nichts eingetragen ist ('' für Text, [] für Listen)
*/
export function useFeld(name, start = '') {
    const { daten, setDaten } = useContext(DokuContext)
    const wert = daten[name] ?? start
    const setWert = (neu) => setDaten((alt) => ({ ...alt, [name]: neu }))
    return [wert, setWert]
}