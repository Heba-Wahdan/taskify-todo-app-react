import { useRef } from 'react'
import './styles.css'

interface Props {
  onAdd: (todo: string) => void
}

const InputField = ({ onAdd }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleInputButton = () => {
    const value = inputRef.current?.value
    if (value && inputRef.current?.value) {
      onAdd(value)
      inputRef.current.value = ''
    }
  }
  return (
    <div>
      <form className="input" action="">
        <input
          className="input-field"
          ref={inputRef}
          type="text"
          placeholder="Enter a Task"
        />
        <button
          className="input-submit"
          type="button"
          onClick={handleInputButton}
        >
          {' '}
          Add
        </button>
      </form>
    </div>
  )
}

export default InputField
