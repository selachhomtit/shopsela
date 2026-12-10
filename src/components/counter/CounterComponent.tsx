

'use client'

import { decrement, increment } from "@/redux/features/counter/counterSlice"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"

export function CounterComponent() {
  // The 'state' arg is correctly typed as 'RootState' already

  const dispatch = useAppDispatch()
  // ចាំបញ្ជូន action and data ទៅកាន់ reducer

  return (
    <section>
      {/* button increment */}
      <button className='bg-blue-500 text-white p-3 border' onClick={() => dispatch(increment())}>
        Increment
      </button>

      {/* button increment */}
      <button className='bg-red-500 text-white p-3 border' onClick={() => dispatch(decrement())}>
        Decrement
      </button>
    </section>
  )
}