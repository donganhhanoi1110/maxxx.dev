'use client'

import { useState } from 'react'

import styles from './landing.module.css'

const answers = [
  'It drops by about 1%',
  'It drops by about a tenth',
  'It halves',
  'It stays practically the same',
]
const correct = 2

export function CacheQuestion() {
  const [picked, setPicked] = useState<number | null>(null)
  const answered = picked !== null

  return (
    <div className={styles.question}>
      <h3>
        The hit ratio of a cache improves from 98% to 99%. What happens to the
        read load on the database behind it?
      </h3>
      <div className={styles.answers}>
        {answers.map((answer, i) => {
          const result = !answered
            ? undefined
            : i === correct
              ? 'right'
              : i === picked
                ? 'wrong'
                : undefined
          return (
            <button
              key={answer}
              type="button"
              aria-pressed={picked === i}
              data-result={result}
              onClick={() => setPicked(i)}
            >
              <span>{answer}</span>
              {result && (
                <strong>{result === 'right' ? 'Correct' : 'Not quite'}</strong>
              )}
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className={styles.note}>
        {answered
          ? 'The database only sees the misses. They go from 2% to 1%, so its load is cut in half. A small drop in hit ratio can double it, too.'
          : 'Pick an answer. This is one of the real questions.'}
      </p>
    </div>
  )
}
