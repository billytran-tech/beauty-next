'use client'
import { atom, useAtom } from "jotai"

import { Booking, bookings } from "../bookings/components/data";

type Config = {
    selected: Booking["_id"] | null
}

const configAtom = atom<Config>({
    selected: null,
})

export function useBooking() {
    return useAtom(configAtom)
}
