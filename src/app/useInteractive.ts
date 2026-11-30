import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}
const client = () => true
const server = () => false

export function useInteractive() {
  return useSyncExternalStore(subscribe, client, server)
}
