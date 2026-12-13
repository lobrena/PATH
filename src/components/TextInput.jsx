import { useId } from 'react'
import './TextArea.css' // gleiche Stile wie das mehrzeilige Feld

export default function TextInput({ label, value, onChange, placeholder, type = 'text' }) {
    const id = useId()

    return (
        <div className="field">
            <label htmlFor={id} className="field__label">
                {label}
            </label>
            <input
                id={id}
                className="field__input"
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    )
}