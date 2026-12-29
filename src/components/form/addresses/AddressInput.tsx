'use client'

import classNames from 'classnames'
import type { Dispatch, InputHTMLAttributes, SetStateAction } from 'react'
import { useRef, useState } from 'react'
import type { ZodError } from 'zod'
import { useSuggestions } from 'hooks/useAddress'
import useDebounce from 'hooks/useDebounce'
import type { Point } from 'hooks/useItineraries'
import ErrorIcon from 'components/base/icons/error'
import LoadingIcon from 'components/base/icons/loading'
import Suggestions from 'components/form/addresses/Suggestions'
import useError from '../errors'
import inputStyles from '../Input.module.css'
import styles from './AddressInput.module.css'

const AddressInput = ({
  id,
  label,
  hint,
  errors,
  place,
  setPlace,
  large,
  ...inputProps
}: InputHTMLAttributes<HTMLInputElement> & {
  id: string
  label?: string
  hint?: string
  errors?: ZodError<Record<string, unknown>> | null
  place?: string
  setPlace: Dispatch<SetStateAction<Point | undefined>>
  large?: boolean
}) => {
  const [value, setValue] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const debouncedSearch: string = useDebounce(value, 500)
  const [open, setOpen] = useState(false)
  const { data, isFetching } = useSuggestions(debouncedSearch, place)
  const [current, setCurrent] = useState(0)

  const navigateToPlace = (nextPlace?: Point) => {
    setPlace(nextPlace)
    setValue(nextPlace?.address || '')
    setOpen(false)
  }

  const error = useError(id, errors)
  return (
    <div className={styles.container}>
      {label && (
        <label className={classNames(inputStyles.label, { [inputStyles.labelError]: !!error })} htmlFor={`input-${id}`}>
          {label}
          {hint && <span className={classNames(inputStyles.hint, 'text-sm')}>{hint}</span>}
        </label>
      )}
      <input
        role='combobox'
        aria-controls={`suggestions-${id}`}
        aria-expanded={!!data?.length && open}
        aria-haspopup='listbox'
        aria-activedescendant={data?.length && open ? `suggestion-${id}-${current}` : undefined}
        aria-autocomplete='list'
        className={classNames(inputStyles.input, {
          [inputStyles.withIcon]: isFetching,
          [inputStyles.inputError]: !!error,
        })}
        {...inputProps}
        autoComplete='off'
        ref={input}
        value={place || value}
        onChange={(event) => {
          setPlace(undefined)
          setOpen(true)
          setValue(event.target.value)
        }}
        onFocus={(e) => {
          setOpen(true)
          inputProps.onFocus?.(e)
        }}
        id={`input-${id}`}
      />
      {isFetching && (
        <div className={classNames(styles.loading, { [styles.largeLoading]: large })}>
          <p className='ico2-hidden' role='status'>
            Chargement en cours
          </p>
          <LoadingIcon />
        </div>
      )}
      {data && data.length > 0 && open && (
        <div
          id={`suggestions-${id}`}
          role='listbox'
          aria-label={isFetching ? 'chargement en cours' : `${data?.length} resultats`}>
          <Suggestions
            id={id}
            isFetching={isFetching}
            results={data}
            current={current}
            setCurrent={setCurrent}
            handleSuggestionClick={navigateToPlace}
          />
        </div>
      )}
      {error && (
        <div className={classNames(inputStyles.error, 'text-xs')}>
          <ErrorIcon />
          {error}
        </div>
      )}
    </div>
  )
}

export default AddressInput
