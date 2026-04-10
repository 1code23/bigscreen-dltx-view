import { ref } from 'vue'
import type { RegisteredMethod } from './types'

class SimpleMethodBus {
  private methods: Map<string, RegisteredMethod> = new Map()
  private aliveComponents: Set<string> = new Set()
  private callTimes = ref<Map<string, number>>(new Map())

  private composeKey(componentId: string, methodKey: string): string {
    return `${componentId}::${methodKey}`
  }

  markComponentAlive(componentId: string): void {
    this.aliveComponents.add(componentId)
  }

  cleanupComponent(componentId: string): void {
    this.methods.forEach((item, key) => {
      if (item.componentId === componentId) this.methods.delete(key)
    })
    this.aliveComponents.delete(componentId)
  }

  registerMethod(
    componentId: string,
    methodKey: string,
    handler: (...args: unknown[]) => unknown | Promise<unknown>
  ): void {
    const uniqueKey = this.composeKey(componentId, methodKey)
    this.methods.set(uniqueKey, { componentId, methodKey, handler, registeredAt: Date.now() })
  }

  unregisterMethod(componentId: string, methodKey: string): void {
    const uniqueKey = this.composeKey(componentId, methodKey)
    this.methods.delete(uniqueKey)
  }

  async callMethod<T = unknown>(componentId: string, methodKey: string, ...args: unknown[]): Promise<T | null> {
    const uniqueKey = this.composeKey(componentId, methodKey)
    const item = this.methods.get(uniqueKey)
    if (!item) return null
    if (!this.aliveComponents.has(item.componentId)) {
      this.methods.delete(uniqueKey)
      return null
    }
    try {
      const result = await item.handler(...args)
      const map = new Map(this.callTimes.value)
      map.set(uniqueKey, (map.get(uniqueKey) || 0) + 1)
      this.callTimes.value = map
      return result as T
    } catch (e) {
      console.error(`[bus] callMethod failed: ${componentId}::${methodKey}`, e)
      return null
    }
  }
}

export const bus = new SimpleMethodBus()


