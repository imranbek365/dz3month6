import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { persist } from 'zustand/middleware';

const countStore = create(persist(devtools(immer((set) => {
    return {
        count: 0,
        incrementCount: () => {
            set(state => {
              if (state.count < 15)   state.count++
            })
        },
        decrementCount: () => {
            set(state => {
                if (state.count > 0) state.count--
            })
        },
        decrementCountFive: () => {
            set(state => {
                if (state.count - 5 >= 0) {
                    state.count - 5
                } else {
                    state.count = 0
                }
            })
        },
        incrementCountFive: () => {
               set(state => {
                if (state.count + 5 <= 15) {
                    state.count + 5
                } else {
                    state.count = 15
                }
            })
        },
        decrementCount: () => {
            set(state => {
                if (state.count > 0) state.count--
            })
        },
        reset: () => {
            set(state => {
                state.count = 0
            })
        }
    }
}))));

export default countStore;
