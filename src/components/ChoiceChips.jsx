import { useId } from 'react'
import './ChoiceChips.css'

// options = Liste der Auswahlmöglichkeiten, z. B. ['stationär', 'ambulant']
export default function ChoiceChips({ label, options, value, onChange }) {
    const name = useId() // alle Radio-Buttons einer Gruppe brauchen denselben Namen

    return (
        <fieldset className="chips">
            <legend className="field__label">{label}</legend>
            <div className="chips__list">
                {options.map((option) => (
                    <label key={option} className="chips__chip">
                        <input
                            type="radio"
                            name={name}
                            value={option}
                            checked={value === option}
                            onChange={() => onChange(option)}
                        />
                        <span>{option}</span>
                    </label>
                ))}
            </div>
        </fieldset>
    )
}